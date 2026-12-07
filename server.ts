import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import multer from 'multer';
import {
  adminAuth,
  type AuthenticatedRequest,
  getAdminClaimState,
  getFarmerByMobile,
  getUserById,
  hashPassword,
  listFarmerUsers,
  PRIMARY_ADMIN_EMAIL,
  requireAdmin,
  requireAuth,
  signSessionToken,
  toPublicUser,
  verifyAdminPasscode,
  verifyPassword,
} from './server/auth.ts';
import { db, DEFAULT_EXTERNAL_AI_URL, UPLOADS_DIR } from './server/db.ts';
import { computeCropProfitSummary, safeNum } from './src/lib/cropProfitMath.ts';
import type {
  AdminPostImage,
  AdminPostStatus,
  CropExpenseItem,
  CropProfitInput,
  CropSaleItem,
  ExpenseCategoryKey,
  LandUnit,
  Language,
  WeightUnit,
} from './src/types.ts';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(express.json({ limit: '15mb' }));

// Real-time SSE clients
const sseClients = new Set<Response>();

function broadcastEvent(event: string, payload: Record<string, unknown> = {}) {
  const data = `event: ${event}\ndata: ${JSON.stringify({ ...payload, ts: Date.now() })}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(data);
    } catch {
      sseClients.delete(client);
    }
  }
}

app.get('/api/events', (req: Request, res: Response) => {
  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache, no-transform');
  res.setHeader('Connection', 'keep-alive');
  res.flushHeaders?.();

  res.write(`event: connected\ndata: ${JSON.stringify({ ok: true })}\n\n`);
  sseClients.add(res);

  const heartbeat = setInterval(() => {
    try {
      res.write(': ping\n\n');
    } catch {
      clearInterval(heartbeat);
      sseClients.delete(res);
    }
  }, 25000);

  req.on('close', () => {
    clearInterval(heartbeat);
    sseClients.delete(res);
  });
});

// Safe upload configuration
const ALLOWED_MIME_EXT: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'video/mp4': '.mp4',
  'video/webm': '.webm',
  'video/quicktime': '.mov',
};

const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, UPLOADS_DIR),
  filename: (_req, file, cb) => {
    const ext = ALLOWED_MIME_EXT[file.mimetype] || '.bin';
    cb(null, `${crypto.randomUUID()}${ext}`);
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (Object.prototype.hasOwnProperty.call(ALLOWED_MIME_EXT, file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Unsupported file type. Allowed: JPG, PNG, WEBP, MP4, WEBM, MOV.'));
    }
  },
});

const mp4Upload = multer({
  storage,
  limits: { fileSize: 100 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname || '').toLowerCase();
    if (file.mimetype === 'video/mp4' || ext === '.mp4') {
      cb(null, true);
    } else {
      cb(new Error('Only MP4 video files (.mp4) are accepted.'));
    }
  },
});

app.get('/api/uploads/:filename', (req: Request, res: Response) => {
  const filename = String(req.params.filename || '');
  if (!/^[a-zA-Z0-9._\-]+$/.test(filename)) {
    return res.status(400).json({ error: 'Invalid filename' });
  }
  const resolved = path.resolve(UPLOADS_DIR, filename);
  if (!resolved.startsWith(UPLOADS_DIR + path.sep)) {
    return res.status(403).json({ error: 'Access denied' });
  }
  if (!fs.existsSync(resolved)) {
    return res.status(404).json({ error: 'File not found' });
  }
  res.sendFile(resolved);
});

app.post('/api/upload', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  upload.single('file')(req, res, (err: unknown) => {
    if (err) {
      return res.status(400).json({ error: err instanceof Error ? err.message : 'Upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No file provided' });
    }
    const isVideo = req.file.mimetype.startsWith('video/');
    if (isVideo && req.authUser?.role !== 'admin') {
      fs.unlink(req.file.path, () => {});
      return res.status(403).json({ error: 'Only admins can upload videos.' });
    }
    res.json({
      url: `/api/uploads/${req.file.filename}`,
      mediaType: isVideo ? 'video' : 'image',
      mimeType: req.file.mimetype,
    });
  });
});

app.post('/api/upload-video', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  mp4Upload.single('video')(req, res, (err: unknown) => {
    if (err) {
      return res.status(400).json({ error: err instanceof Error ? err.message : 'MP4 upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ error: 'No MP4 video file provided.' });
    }
    res.json({
      url: `/api/uploads/${req.file.filename}`,
      mimeType: req.file.mimetype,
    });
  });
});

// ================= AUTHENTICATION =================

function sanitizeStr(val: unknown, maxLen: number): string {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

function normalizeLanguage(val: unknown): 'mr' | 'hi' | 'en' {
  return val === 'hi' || val === 'en' ? val : 'mr';
}

function parseCoordinate(val: unknown, min: number, max: number): number | null {
  if (typeof val === 'number' && Number.isFinite(val) && val >= min && val <= max) {
    return val;
  }
  if (typeof val === 'string' && val.trim() !== '') {
    const parsed = Number(val);
    if (Number.isFinite(parsed) && parsed >= min && parsed <= max) {
      return parsed;
    }
  }
  return null;
}

app.post('/api/auth/register', (req: Request, res: Response) => {
  const name = sanitizeStr(req.body?.name, 100);
  const mobileRaw = sanitizeStr(req.body?.mobile, 20).replace(/\D/g, '');
  const village = sanitizeStr(req.body?.village, 100);
  const district = sanitizeStr(req.body?.district, 100);
  const state = sanitizeStr(req.body?.state, 100);
  const latitude = parseCoordinate(req.body?.latitude, -90, 90);
  const longitude = parseCoordinate(req.body?.longitude, -180, 180);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';
  const preferredLanguage = normalizeLanguage(req.body?.preferredLanguage);

  if (name.length < 2) {
    return res.status(400).json({ error: 'Please enter your full name.' });
  }
  if (mobileRaw.length < 10 || mobileRaw.length > 15) {
    return res.status(400).json({ error: 'Please enter a valid 10-digit mobile number.' });
  }
  if (latitude === null || longitude === null) {
    return res.status(400).json({ error: 'Please select and confirm your location on Google Maps.' });
  }
  if (village.length < 2 || district.length < 2 || state.length < 2) {
    return res.status(400).json({ error: 'Please enter village, district, and state.' });
  }
  if (password.length < 6 || password.length > 128) {
    return res.status(400).json({ error: 'Password must be at least 6 characters.' });
  }

  const existing = db.prepare('SELECT id FROM users WHERE mobile = ?').get(mobileRaw) as { id: string } | undefined;
  if (existing) {
    return res.status(409).json({ error: 'This mobile number is already registered. Please log in.' });
  }

  const id = `farmer_${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  const passwordHash = hashPassword(password);

  db.prepare(
    `INSERT INTO users (id, role, name, mobile, email, village, district, state, latitude, longitude, preferred_language, password_hash, auth_provider, created_at)
     VALUES (?, 'farmer', ?, ?, NULL, ?, ?, ?, ?, ?, ?, ?, 'password', ?)`
  ).run(id, name, mobileRaw, village, district, state, latitude, longitude, preferredLanguage, passwordHash, now);

  const user = getUserById(id)!;
  const token = signSessionToken(user.id, user.role);
  res.status(201).json({ token, user: toPublicUser(user) });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const mobileRaw = sanitizeStr(req.body?.mobile, 20).replace(/\D/g, '');
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!mobileRaw || !password) {
    return res.status(400).json({ error: 'Mobile number and password are required.' });
  }

  const user = getFarmerByMobile(mobileRaw);

  if (!user || !user.password_hash || !verifyPassword(password, user.password_hash)) {
    return res.status(401).json({ error: 'Invalid mobile number or password.' });
  }

  const token = signSessionToken(user.id, user.role);
  res.json({ token, user: toPublicUser(user) });
});

app.post('/api/auth/google', async (req: Request, res: Response) => {
  const idToken = typeof req.body?.idToken === 'string' ? req.body.idToken.trim() : '';
  const preferredLanguage = normalizeLanguage(req.body?.preferredLanguage);
  if (!idToken) {
    return res.status(400).json({ error: 'Missing Google ID token.' });
  }

  try {
    const decoded = await adminAuth.verifyIdToken(idToken);
    const email = (decoded.email || '').toLowerCase();
    const isPrimaryAdmin = Boolean(email && email === PRIMARY_ADMIN_EMAIL && decoded.email_verified);
    const role: 'farmer' | 'admin' = isPrimaryAdmin ? 'admin' : 'farmer';
    const userId = `g_${decoded.uid}`;

    const existing = getUserById(userId);
    if (existing) {
      if (isPrimaryAdmin && existing.role !== 'admin') {
        db.prepare("UPDATE users SET role = 'admin', email = ? WHERE id = ?").run(email, userId);
      }
      const updated = getUserById(userId)!;
      const token = signSessionToken(updated.id, updated.role);
      return res.json({ token, user: toPublicUser(updated) });
    }

    const now = new Date().toISOString();
    const displayName = sanitizeStr(decoded.name || email.split('@')[0] || 'Farmer', 100);
    const placeholderMobile = `g_${decoded.uid.slice(0, 12)}`;

    db.prepare(
      `INSERT INTO users (id, role, name, mobile, email, village, district, state, preferred_language, password_hash, auth_provider, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, 'google', ?)`
    ).run(
      userId,
      role,
      displayName,
      placeholderMobile,
      email || null,
      isPrimaryAdmin ? 'Gram Panchayat HQ' : '',
      isPrimaryAdmin ? 'Pune' : '',
      isPrimaryAdmin ? 'Maharashtra' : '',
      preferredLanguage,
      now
    );

    const created = getUserById(userId)!;
    const token = signSessionToken(created.id, created.role);
    res.json({ token, user: toPublicUser(created) });
  } catch (error) {
    console.error('Google token verification failed:', error);
    res.status(401).json({ error: 'Could not verify Google account.' });
  }
});

app.get('/api/auth/admin-status', (_req: Request, res: Response) => {
  res.json(getAdminClaimState());
});

app.post('/api/auth/admin-claim', (req: Request, res: Response) => {
  const state = getAdminClaimState();
  if (state.envConfigured || state.claimed) {
    return res.status(409).json({ error: 'Admin password is already configured.' });
  }

  const name = sanitizeStr(req.body?.name, 100) || 'Gramvikas Admin';
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
  const preferredLanguage = normalizeLanguage(req.body?.preferredLanguage);

  if (passcode.length < 8 || passcode.length > 128) {
    return res.status(400).json({ error: 'Admin password must be at least 8 characters.' });
  }

  const now = new Date().toISOString();
  const hash = hashPassword(passcode);

  const insertResult = db
    .prepare(
      "INSERT OR IGNORE INTO admin_config (key, value, updated_at) VALUES ('admin_passcode_hash', ?, ?)"
    )
    .run(hash, now);

  if (insertResult.changes === 0) {
    return res.status(409).json({ error: 'Admin password was already claimed.' });
  }

  const adminId = 'admin_primary';
  db.prepare(
    `INSERT OR IGNORE INTO users (id, role, name, mobile, email, village, district, state, preferred_language, password_hash, auth_provider, created_at)
     VALUES (?, 'admin', ?, 'admin-portal', ?, 'Gramvikas Kendra', 'Pune', 'Maharashtra', ?, NULL, 'admin', ?)`
  ).run(adminId, name, PRIMARY_ADMIN_EMAIL, preferredLanguage, now);

  const adminUser = getUserById(adminId)!;
  const token = signSessionToken(adminUser.id, 'admin');
  res.status(201).json({ token, user: toPublicUser(adminUser) });
});

app.post('/api/auth/admin-login', (req: Request, res: Response) => {
  const identifier = sanitizeStr(req.body?.identifier, 120).toLowerCase();
  const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode : '';
  const preferredLanguage = normalizeLanguage(req.body?.preferredLanguage);

  const allowedIdentifiers = new Set(['admin', 'gramvikas-admin', PRIMARY_ADMIN_EMAIL]);
  if (!allowedIdentifiers.has(identifier)) {
    return res.status(401).json({ error: 'Unauthorized admin credentials.' });
  }

  if (!verifyAdminPasscode(passcode)) {
    return res.status(401).json({ error: 'Invalid admin password.' });
  }

  const now = new Date().toISOString();
  const adminId = 'admin_primary';
  let adminUser = getUserById(adminId);
  if (!adminUser) {
    db.prepare(
      `INSERT INTO users (id, role, name, mobile, email, village, district, state, preferred_language, password_hash, auth_provider, created_at)
       VALUES (?, 'admin', 'Gramvikas Admin', 'admin-portal', ?, 'Gramvikas Kendra', 'Pune', 'Maharashtra', ?, NULL, 'admin', ?)`
    ).run(adminId, PRIMARY_ADMIN_EMAIL, preferredLanguage, now);
    adminUser = getUserById(adminId)!;
  }

  const token = signSessionToken(adminUser.id, 'admin');
  res.json({ token, user: toPublicUser(adminUser) });
});

app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  res.json({ user: toPublicUser(req.authUser!) });
});

app.patch('/api/auth/profile', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const user = req.authUser!;
  const name = sanitizeStr(req.body?.name, 100) || user.name;
  const village = sanitizeStr(req.body?.village, 100) || user.village;
  const district = sanitizeStr(req.body?.district, 100) || user.district;
  const state = sanitizeStr(req.body?.state, 100) || user.state;
  const parsedLat = parseCoordinate(req.body?.latitude, -90, 90);
  const parsedLng = parseCoordinate(req.body?.longitude, -180, 180);
  const latitude = parsedLat !== null ? parsedLat : user.latitude;
  const longitude = parsedLng !== null ? parsedLng : user.longitude;
  const preferredLanguage = req.body?.preferredLanguage
    ? normalizeLanguage(req.body.preferredLanguage)
    : user.preferred_language;

  if (name.length < 2 || village.length < 2 || district.length < 2 || state.length < 2) {
    return res.status(400).json({ error: 'Name, village, district, and state are required.' });
  }

  db.prepare(
    'UPDATE users SET name = ?, village = ?, district = ?, state = ?, latitude = ?, longitude = ?, preferred_language = ? WHERE id = ?'
  ).run(name, village, district, state, latitude, longitude, preferredLanguage, user.id);

  const updated = getUserById(user.id)!;
  res.json({ user: toPublicUser(updated) });
});

// ================= PUBLIC DISCUSSIONS =================

app.get('/api/posts', (_req: Request, res: Response) => {
  const postRows = db
    .prepare('SELECT * FROM posts ORDER BY created_at DESC')
    .all() as Array<Record<string, unknown>>;
  const commentRows = db
    .prepare('SELECT * FROM comments ORDER BY created_at ASC')
    .all() as Array<Record<string, unknown>>;

  const commentsByPost = new Map<string, unknown[]>();
  let totalComments = 0;
  let totalReplies = 0;

  for (const c of commentRows) {
    const postId = String(c.post_id);
    const parentId = c.parent_comment_id ? String(c.parent_comment_id) : null;
    if (parentId) totalReplies++;
    else totalComments++;

    const list = commentsByPost.get(postId) || [];
    list.push({
      id: c.id,
      postId,
      parentCommentId: parentId,
      authorId: c.author_id,
      authorName: c.author_name,
      district: c.district,
      state: c.state,
      authorRole: c.author_role,
      body: c.body,
      createdAt: c.created_at,
    });
    commentsByPost.set(postId, list);
  }

  const posts = postRows.map((p) => ({
    id: p.id,
    authorId: p.author_id,
    authorName: p.author_name,
    district: p.district,
    state: p.state,
    authorRole: p.author_role,
    cropCategory: p.crop_category,
    title: p.title,
    body: p.body,
    createdAt: p.created_at,
    comments: commentsByPost.get(String(p.id)) || [],
  }));

  res.json({
    posts,
    totals: {
      totalPosts: posts.length,
      totalComments,
      totalReplies,
    },
  });
});

app.post('/api/posts', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const user = req.authUser!;
  if (!user.district || !user.state) {
    return res.status(400).json({ error: 'Please complete your village, district, and state in your profile first.' });
  }
  const title = sanitizeStr(req.body?.title, 200);
  const body = sanitizeStr(req.body?.body, 4000);
  const cropCategory = sanitizeStr(req.body?.cropCategory, 60) || 'general';

  if (title.length < 3 || body.length < 3) {
    return res.status(400).json({ error: 'Please enter a valid question title and description.' });
  }

  const id = `post_${crypto.randomUUID()}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO posts (id, author_id, author_name, district, state, author_role, crop_category, title, body, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(id, user.id, user.name, user.district, user.state, user.role, cropCategory, title, body, now);

  broadcastEvent('posts_updated', { postId: id });
  res.status(201).json({ id });
});

app.post('/api/posts/:postId/comments', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const user = req.authUser!;
  if (!user.district || !user.state) {
    return res.status(400).json({ error: 'Please complete your village, district, and state in your profile first.' });
  }
  const postId = sanitizeStr(req.params.postId, 128);
  const body = sanitizeStr(req.body?.body, 2000);
  const parentCommentId = sanitizeStr(req.body?.parentCommentId, 128) || null;

  const post = db.prepare('SELECT id FROM posts WHERE id = ?').get(postId) as { id: string } | undefined;
  if (!post) {
    return res.status(404).json({ error: 'Discussion post not found.' });
  }
  if (body.length < 1) {
    return res.status(400).json({ error: 'Please enter a comment.' });
  }
  if (parentCommentId) {
    const parent = db
      .prepare('SELECT id FROM comments WHERE id = ? AND post_id = ?')
      .get(parentCommentId, postId) as { id: string } | undefined;
    if (!parent) {
      return res.status(404).json({ error: 'Parent comment not found.' });
    }
  }

  const id = `cmt_${crypto.randomUUID()}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO comments (id, post_id, parent_comment_id, author_id, author_name, district, state, author_role, body, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(id, postId, parentCommentId, user.id, user.name, user.district, user.state, user.role, body, now);

  broadcastEvent('posts_updated', { postId });
  res.status(201).json({ id });
});

app.delete('/api/posts/:postId', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const postId = sanitizeStr(req.params.postId, 128);
  const post = db.prepare('SELECT author_id FROM posts WHERE id = ?').get(postId) as { author_id: string } | undefined;
  if (!post) return res.status(404).json({ error: 'Post not found.' });

  if (req.authUser!.role !== 'admin' && post.author_id !== req.authUser!.id) {
    return res.status(403).json({ error: 'Not authorized to delete this post.' });
  }

  db.prepare('DELETE FROM posts WHERE id = ?').run(postId);
  broadcastEvent('posts_updated', { postId });
  res.json({ ok: true });
});

app.delete('/api/comments/:commentId', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const commentId = sanitizeStr(req.params.commentId, 128);
  const comment = db
    .prepare('SELECT author_id, post_id FROM comments WHERE id = ?')
    .get(commentId) as { author_id: string; post_id: string } | undefined;
  if (!comment) return res.status(404).json({ error: 'Comment not found.' });

  if (req.authUser!.role !== 'admin' && comment.author_id !== req.authUser!.id) {
    return res.status(403).json({ error: 'Not authorized to delete this comment.' });
  }

  db.prepare('DELETE FROM comments WHERE id = ? OR parent_comment_id = ?').run(commentId, commentId);
  broadcastEvent('posts_updated', { postId: comment.post_id });
  res.json({ ok: true });
});

// ================= FARMER COMPLAINTS =================

app.get('/api/complaints', (_req: Request, res: Response) => {
  const rows = db
    .prepare('SELECT * FROM complaints ORDER BY created_at DESC')
    .all() as Array<Record<string, unknown>>;

  const complaints = rows.map((r) => ({
    id: r.id,
    authorId: r.author_id,
    authorName: r.author_name,
    village: r.village,
    district: r.district,
    state: r.state,
    title: r.title,
    description: r.description,
    photoUrl: r.photo_url || null,
    status: r.status,
    adminNote: r.admin_note || null,
    createdAt: r.created_at,
    updatedAt: r.updated_at,
  }));

  res.json({ complaints });
});

app.post('/api/complaints', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const user = req.authUser!;
  const title = sanitizeStr(req.body?.title, 200);
  const description = sanitizeStr(req.body?.description, 4000);
  const village = sanitizeStr(req.body?.village, 100) || user.village;
  const photoUrl = sanitizeStr(req.body?.photoUrl, 1000) || null;

  if (title.length < 3 || description.length < 5 || village.length < 2) {
    return res.status(400).json({ error: 'Please fill title, village, and complaint details.' });
  }
  if (photoUrl && !photoUrl.startsWith('/api/uploads/')) {
    return res.status(400).json({ error: 'Invalid photo URL.' });
  }

  const id = `cmp_${crypto.randomUUID()}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO complaints (id, author_id, author_name, village, district, state, title, description, photo_url, status, admin_note, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Pending', NULL, ?, ?)`
  ).run(
    id,
    user.id,
    user.name,
    village,
    user.district || 'District',
    user.state || 'India',
    title,
    description,
    photoUrl,
    now,
    now
  );

  broadcastEvent('complaints_updated', { id });
  res.status(201).json({ id });
});

app.patch('/api/complaints/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const status = req.body?.status;
  const adminNote = sanitizeStr(req.body?.adminNote, 1000) || null;

  if (status !== 'Pending' && status !== 'In Progress' && status !== 'Resolved') {
    return res.status(400).json({ error: 'Status must be Pending, In Progress, or Resolved.' });
  }

  const now = new Date().toISOString();
  const result = db
    .prepare('UPDATE complaints SET status = ?, admin_note = ?, updated_at = ? WHERE id = ?')
    .run(status, adminNote, now, id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Complaint not found.' });
  }

  broadcastEvent('complaints_updated', { id });
  res.json({ ok: true });
});

app.delete('/api/complaints/:id', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const row = db.prepare('SELECT author_id FROM complaints WHERE id = ?').get(id) as { author_id: string } | undefined;
  if (!row) return res.status(404).json({ error: 'Complaint not found.' });

  if (req.authUser!.role !== 'admin' && row.author_id !== req.authUser!.id) {
    return res.status(403).json({ error: 'Not authorized to delete this complaint.' });
  }

  db.prepare('DELETE FROM complaints WHERE id = ?').run(id);
  broadcastEvent('complaints_updated', { id });
  res.json({ ok: true });
});

// ================= ANNOUNCEMENTS & MEDIA =================

app.get('/api/announcements', (_req: Request, res: Response) => {
  const rows = db
    .prepare('SELECT * FROM announcements ORDER BY created_at DESC')
    .all() as Array<Record<string, unknown>>;

  res.json({
    announcements: rows.map((r) => ({
      id: r.id,
      authorId: r.author_id,
      category: r.category,
      title: r.title,
      body: r.body,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    })),
  });
});

app.post('/api/announcements', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const category = req.body?.category;
  const title = sanitizeStr(req.body?.title, 200);
  const body = sanitizeStr(req.body?.body, 6000);

  if (category !== 'announcement' && category !== 'education' && category !== 'scheme') {
    return res.status(400).json({ error: 'Invalid announcement category.' });
  }
  if (title.length < 3 || body.length < 5) {
    return res.status(400).json({ error: 'Title and description are required.' });
  }

  const id = `ann_${crypto.randomUUID()}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO announcements (id, author_id, category, title, body, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(id, req.authUser!.id, category, title, body, now, now);

  broadcastEvent('announcements_updated', { id });
  res.status(201).json({ id });
});

app.patch('/api/announcements/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const category = req.body?.category;
  const title = sanitizeStr(req.body?.title, 200);
  const body = sanitizeStr(req.body?.body, 6000);

  if (category !== 'announcement' && category !== 'education' && category !== 'scheme') {
    return res.status(400).json({ error: 'Invalid category.' });
  }
  if (title.length < 3 || body.length < 5) {
    return res.status(400).json({ error: 'Title and description are required.' });
  }

  const now = new Date().toISOString();
  const result = db
    .prepare('UPDATE announcements SET category = ?, title = ?, body = ?, updated_at = ? WHERE id = ?')
    .run(category, title, body, now, id);

  if (result.changes === 0) return res.status(404).json({ error: 'Announcement not found.' });

  broadcastEvent('announcements_updated', { id });
  res.json({ ok: true });
});

app.delete('/api/announcements/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  db.prepare('DELETE FROM announcements WHERE id = ?').run(id);
  broadcastEvent('announcements_updated', { id });
  res.json({ ok: true });
});

app.get('/api/media', (_req: Request, res: Response) => {
  const rows = db.prepare('SELECT * FROM media ORDER BY created_at DESC').all() as Array<Record<string, unknown>>;
  res.json({
    media: rows.map((r) => ({
      id: r.id,
      authorId: r.author_id,
      title: r.title,
      description: r.description,
      mediaType: r.media_type,
      mediaUrl: r.media_url,
      createdAt: r.created_at,
    })),
  });
});

app.post('/api/media', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const title = sanitizeStr(req.body?.title, 200);
  const description = sanitizeStr(req.body?.description, 2000);
  const mediaType = req.body?.mediaType;
  const mediaUrl = sanitizeStr(req.body?.mediaUrl, 1000);

  if (title.length < 2 || (mediaType !== 'image' && mediaType !== 'video')) {
    return res.status(400).json({ error: 'Title and valid media type are required.' });
  }
  if (!mediaUrl.startsWith('/api/uploads/') && !mediaUrl.startsWith('/src/assets/')) {
    return res.status(400).json({ error: 'Invalid media URL.' });
  }

  const id = `med_${crypto.randomUUID()}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO media (id, author_id, title, description, media_type, media_url, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(id, req.authUser!.id, title, description, mediaType, mediaUrl, now);

  broadcastEvent('media_updated', { id });
  res.status(201).json({ id });
});

app.delete('/api/media/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  db.prepare('DELETE FROM media WHERE id = ?').run(id);
  broadcastEvent('media_updated', { id });
  res.json({ ok: true });
});

// ================= FARMING VIDEOS (MP4) =================

const VALID_VIDEO_CATEGORIES = new Set([
  'Crop Care',
  'Organic Farming',
  'Irrigation',
  'Fertilizers',
  'Pest Control',
  'Modern Farming',
]);

app.get('/api/videos', (_req: Request, res: Response) => {
  const rows = db
    .prepare('SELECT * FROM farming_videos ORDER BY created_at DESC')
    .all() as Array<Record<string, unknown>>;

  res.json({
    videos: rows.map((r) => ({
      id: r.id,
      authorId: r.author_id,
      title: r.title,
      description: r.description,
      cropName: r.crop_name,
      category: r.category,
      videoUrl: r.video_url,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    })),
  });
});

app.post('/api/videos', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const title = sanitizeStr(req.body?.title, 200);
  const description = sanitizeStr(req.body?.description, 2000);
  const cropName = sanitizeStr(req.body?.cropName, 100);
  const category = sanitizeStr(req.body?.category, 60);
  const videoUrl = sanitizeStr(req.body?.videoUrl, 1000);

  if (title.length < 2 || cropName.length < 2) {
    return res.status(400).json({ error: 'Video title and crop name are required.' });
  }
  if (!VALID_VIDEO_CATEGORIES.has(category)) {
    return res.status(400).json({ error: 'Invalid video category.' });
  }
  if (!videoUrl.startsWith('/api/uploads/')) {
    return res.status(400).json({ error: 'Invalid uploaded MP4 video URL.' });
  }

  const id = `vid_${crypto.randomUUID()}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO farming_videos (id, author_id, title, description, crop_name, category, video_url, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(id, req.authUser!.id, title, description, cropName, category, videoUrl, now, now);

  broadcastEvent('videos_updated', { id });
  res.status(201).json({ id });
});

app.patch('/api/videos/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const title = sanitizeStr(req.body?.title, 200);
  const description = sanitizeStr(req.body?.description, 2000);
  const cropName = sanitizeStr(req.body?.cropName, 100);
  const category = sanitizeStr(req.body?.category, 60);

  if (title.length < 2 || cropName.length < 2) {
    return res.status(400).json({ error: 'Video title and crop name are required.' });
  }
  if (!VALID_VIDEO_CATEGORIES.has(category)) {
    return res.status(400).json({ error: 'Invalid video category.' });
  }

  const now = new Date().toISOString();
  const result = db
    .prepare(
      'UPDATE farming_videos SET title = ?, description = ?, crop_name = ?, category = ?, updated_at = ? WHERE id = ?'
    )
    .run(title, description, cropName, category, now, id);

  if (result.changes === 0) {
    return res.status(404).json({ error: 'Video not found.' });
  }

  broadcastEvent('videos_updated', { id });
  res.json({ ok: true });
});

app.delete('/api/videos/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const existing = db
    .prepare('SELECT video_url FROM farming_videos WHERE id = ?')
    .get(id) as { video_url: string } | undefined;
  if (!existing) {
    return res.status(404).json({ error: 'Video not found.' });
  }

  db.prepare('DELETE FROM farming_videos WHERE id = ?').run(id);
  if (existing.video_url.startsWith('/api/uploads/')) {
    const filename = existing.video_url.replace('/api/uploads/', '');
    if (/^[a-zA-Z0-9._\-]+$/.test(filename)) {
      const target = path.resolve(UPLOADS_DIR, filename);
      if (target.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(target)) {
        fs.unlink(target, () => {});
      }
    }
  }

  broadcastEvent('videos_updated', { id });
  res.json({ ok: true });
});

// ================= ADMIN OVERVIEW =================

app.get('/api/admin/overview', requireAdmin, (_req: Request, res: Response) => {
  const users = listFarmerUsers();
  const totalPosts = (db.prepare('SELECT COUNT(*) as c FROM posts').get() as { c: number }).c;
  const totalComments = (
    db.prepare('SELECT COUNT(*) as c FROM comments WHERE parent_comment_id IS NULL').get() as { c: number }
  ).c;
  const totalReplies = (
    db.prepare('SELECT COUNT(*) as c FROM comments WHERE parent_comment_id IS NOT NULL').get() as { c: number }
  ).c;
  const pendingComplaints = (
    db.prepare("SELECT COUNT(*) as c FROM complaints WHERE status = 'Pending'").get() as { c: number }
  ).c;
  const inProgressComplaints = (
    db.prepare("SELECT COUNT(*) as c FROM complaints WHERE status = 'In Progress'").get() as { c: number }
  ).c;
  const resolvedComplaints = (
    db.prepare("SELECT COUNT(*) as c FROM complaints WHERE status = 'Resolved'").get() as { c: number }
  ).c;
  const totalAnnouncements = (db.prepare('SELECT COUNT(*) as c FROM announcements').get() as { c: number }).c;
  const totalMedia = (db.prepare('SELECT COUNT(*) as c FROM media').get() as { c: number }).c;

  res.json({
    stats: {
      totalUsers: users.length,
      totalPosts,
      totalComments,
      totalReplies,
      totalComplaints: pendingComplaints + inProgressComplaints + resolvedComplaints,
      pendingComplaints,
      inProgressComplaints,
      resolvedComplaints,
      totalAnnouncements,
      totalMedia,
    },
    users: users.map(toPublicUser),
  });
});

// ================= EXTERNAL PLANT DOCTOR AI LINK =================

function validateExternalAiUrl(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.length > 1000) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

app.get('/api/ai-link', (_req: Request, res: Response) => {
  const row = db
    .prepare("SELECT value, updated_at FROM admin_config WHERE key = 'external_ai_url'")
    .get() as { value: string; updated_at: string } | undefined;

  const valid = validateExternalAiUrl(row?.value) || DEFAULT_EXTERNAL_AI_URL;
  res.json({
    url: valid,
    updatedAt: row?.updated_at || null,
  });
});

function handleUpdateAiLink(req: AuthenticatedRequest, res: Response) {
  const validUrl = validateExternalAiUrl(req.body?.url);
  if (!validUrl) {
    return res.status(400).json({
      error: 'Please enter a valid external AI website URL starting with https:// or http://',
    });
  }

  const now = new Date().toISOString();
  db.prepare(
    `INSERT INTO admin_config (key, value, updated_at)
     VALUES ('external_ai_url', ?, ?)
     ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`
  ).run(validUrl, now);

  broadcastEvent('ai_link_updated', { url: validUrl, updatedAt: now });
  res.json({ url: validUrl, updatedAt: now });
}

app.put('/api/ai-link', requireAdmin, handleUpdateAiLink);
app.post('/api/ai-link', requireAdmin, handleUpdateAiLink);

// ================= GOOGLE MAPS REVERSE GEOCODING PROXY =================

function extractAddressPartsFromComponents(
  components: Array<{ longText?: string; long_name?: string; types?: string[] }>
) {
  let village = '';
  let district = '';
  let state = '';

  const pick = (candidateTypes: string[]) => {
    for (const type of candidateTypes) {
      const match = components.find((c) => Array.isArray(c.types) && c.types.includes(type));
      const val = (match?.longText || match?.long_name || '').trim();
      if (val) return val;
    }
    return '';
  };

  village = pick([
    'sublocality_level_2',
    'sublocality_level_1',
    'sublocality',
    'locality',
    'administrative_area_level_3',
    'neighborhood',
  ]);
  district = pick(['administrative_area_level_2', 'locality', 'administrative_area_level_3']);
  state = pick(['administrative_area_level_1']);

  return { village, district, state };
}

app.get('/api/maps/reverse-geocode', async (req: Request, res: Response) => {
  const lat = parseCoordinate(req.query.lat, -90, 90);
  const lng = parseCoordinate(req.query.lng, -180, 180);
  const lang = normalizeLanguage(req.query.lang);

  if (lat === null || lng === null) {
    return res.status(400).json({ error: 'Valid latitude and longitude are required.' });
  }

  const mapsKey = (process.env.VITE_GOOGLE_MAPS_API_KEY || process.env.GOOGLE_MAPS_API_KEY || '').trim();
  if (!mapsKey) {
    return res.json({ formattedAddress: '', village: '', district: '', state: '', unavailable: true });
  }

  try {
    // Geocoding v4 endpoint (server-side to avoid CORS and keep REST credentials off browser)
    const v4Url = new URL('https://geocode.googleapis.com/v4/geocode/location');
    v4Url.searchParams.set('location.latitude', String(lat));
    v4Url.searchParams.set('location.longitude', String(lng));
    v4Url.searchParams.set('languageCode', lang);

    const v4Res = await fetch(v4Url.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': mapsKey,
        'X-Goog-FieldMask': 'results.placeId,results.formattedAddress,results.addressComponents',
        'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
      },
    });

    if (v4Res.status === 429) {
      return res.status(429).json({ error: 'Google Maps Platform quota reached', quotaExceeded: true });
    }

    if (v4Res.ok) {
      const v4Data = (await v4Res.json()) as {
        results?: Array<{
          formattedAddress?: string;
          addressComponents?: Array<{ longText?: string; types?: string[] }>;
        }>;
        error?: { status?: string };
      };
      if (v4Data.error?.status === 'RESOURCE_EXHAUSTED') {
        return res.status(429).json({ error: 'Google Maps Platform quota reached', quotaExceeded: true });
      }
      const first = v4Data.results?.[0];
      if (first) {
        const parts = extractAddressPartsFromComponents(first.addressComponents || []);
        return res.json({
          formattedAddress: first.formattedAddress || '',
          ...parts,
        });
      }
    }

    // Fallback to standard Geocoding REST API if v4 returns non-OK or empty
    const restUrl = new URL('https://maps.googleapis.com/maps/api/geocode/json');
    restUrl.searchParams.set('latlng', `${lat},${lng}`);
    restUrl.searchParams.set('language', lang);
    restUrl.searchParams.set('key', mapsKey);

    const restRes = await fetch(restUrl.toString(), {
      headers: {
        'X-Goog-Maps-Solution-ID': 'gmp_mcp_codeassist_v1_aistudio',
      },
    });
    if (restRes.status === 429) {
      return res.status(429).json({ error: 'Google Maps Platform quota reached', quotaExceeded: true });
    }
    const restData = (await restRes.json()) as {
      status?: string;
      results?: Array<{
        formatted_address?: string;
        address_components?: Array<{ long_name?: string; types?: string[] }>;
      }>;
    };
    if (restData.status === 'OVER_QUERY_LIMIT') {
      return res.status(429).json({ error: 'Google Maps Platform quota reached', quotaExceeded: true });
    }
    const best = restData.results?.[0];
    if (best) {
      const parts = extractAddressPartsFromComponents(best.address_components || []);
      return res.json({
        formattedAddress: best.formatted_address || '',
        ...parts,
      });
    }

    return res.json({ formattedAddress: '', village: '', district: '', state: '' });
  } catch (err) {
    console.error('Reverse geocode proxy error:', err);
    return res.json({ formattedAddress: '', village: '', district: '', state: '', unavailable: true });
  }
});

// ================= LEGENDS OF AGRICULTURE & RURAL DEVELOPMENT =================

interface RawLegendRow {
  id: string;
  slug: string;
  photo_url: string;
  is_featured: number;
  is_published: number;
  sort_order: number;
  mr_json: string;
  hi_json: string;
  en_json: string;
  created_at: string;
  updated_at: string;
}

function sanitizeStringArray(arr: unknown, maxItemLen: number, maxItems = 30): string[] {
  if (!Array.isArray(arr)) return [];
  const out: string[] = [];
  for (const item of arr) {
    if (typeof item === 'string') {
      const cleaned = item.trim().slice(0, maxItemLen);
      if (cleaned) out.push(cleaned);
    }
    if (out.length >= maxItems) break;
  }
  return out;
}

function sanitizeTimeline(arr: unknown): Array<{ year: string; title: string; description: string }> {
  if (!Array.isArray(arr)) return [];
  const out: Array<{ year: string; title: string; description: string }> = [];
  for (const item of arr) {
    if (item && typeof item === 'object') {
      const rec = item as Record<string, unknown>;
      const year = sanitizeStr(rec.year, 40);
      const title = sanitizeStr(rec.title, 200);
      const description = sanitizeStr(rec.description, 1000);
      if (year && title) {
        out.push({ year, title, description });
      }
    }
    if (out.length >= 25) break;
  }
  return out;
}

function sanitizeLegendLocale(raw: unknown) {
  const obj = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  return {
    name: sanitizeStr(obj.name, 200),
    title: sanitizeStr(obj.title, 240),
    eraOrLifespan: sanitizeStr(obj.eraOrLifespan, 160),
    shortIntro: sanitizeStr(obj.shortIntro, 1000),
    fullBackground: sanitizeStr(obj.fullBackground, 5000),
    educationAndCareer: sanitizeStr(obj.educationAndCareer, 5000),
    majorAchievements: sanitizeStringArray(obj.majorAchievements, 600),
    agricultureContributions: sanitizeStringArray(obj.agricultureContributions, 600),
    ruralDevelopmentContributions: sanitizeStringArray(obj.ruralDevelopmentContributions, 600),
    schemesAndInitiatives: sanitizeStringArray(obj.schemesAndInitiatives, 1200),
    timeline: sanitizeTimeline(obj.timeline),
    legacyAndLessons: sanitizeStr(obj.legacyAndLessons, 3000),
    sources: sanitizeStringArray(obj.sources, 500),
  };
}

function isAllowedLegendPhotoUrl(url: string): boolean {
  return (
    url.startsWith('/api/uploads/') ||
    url.startsWith('/assets/') ||
    url.startsWith('/src/assets/')
  );
}

function formatLegendRow(row: RawLegendRow) {
  return {
    id: row.id,
    slug: row.slug,
    photoUrl: row.photo_url,
    isFeatured: Boolean(row.is_featured),
    isPublished: Boolean(row.is_published),
    sortOrder: row.sort_order,
    translations: {
      mr: JSON.parse(row.mr_json),
      hi: JSON.parse(row.hi_json),
      en: JSON.parse(row.en_json),
    },
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

app.get('/api/legends', (_req: Request, res: Response) => {
  const rows = db
    .prepare(
      'SELECT * FROM legends WHERE is_published = 1 ORDER BY is_featured DESC, sort_order ASC, created_at ASC'
    )
    .all() as unknown as RawLegendRow[];
  res.json({ legends: rows.map(formatLegendRow) });
});

app.get('/api/admin/legends', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
  const rows = db
    .prepare('SELECT * FROM legends ORDER BY is_featured DESC, sort_order ASC, created_at ASC')
    .all() as unknown as RawLegendRow[];
  res.json({ legends: rows.map(formatLegendRow) });
});

app.post('/api/legends', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const photoUrl = sanitizeStr(req.body?.photoUrl, 1000);
  const isFeatured = Boolean(req.body?.isFeatured);
  const isPublished = req.body?.isPublished !== false;
  const sortOrderRaw = Number(req.body?.sortOrder);
  const sortOrder = Number.isFinite(sortOrderRaw) ? Math.max(0, Math.min(999, Math.round(sortOrderRaw))) : 10;

  const mr = sanitizeLegendLocale(req.body?.translations?.mr);
  const hi = sanitizeLegendLocale(req.body?.translations?.hi);
  const en = sanitizeLegendLocale(req.body?.translations?.en);

  if (!isAllowedLegendPhotoUrl(photoUrl)) {
    return res.status(400).json({ error: 'Please upload or provide a valid authentic photograph.' });
  }
  if (mr.name.length < 2 || hi.name.length < 2 || en.name.length < 2) {
    return res.status(400).json({ error: 'Name is required in Marathi, Hindi, and English.' });
  }
  if (mr.title.length < 2 || hi.title.length < 2 || en.title.length < 2) {
    return res.status(400).json({ error: 'Title/Designation is required in all three languages.' });
  }

  const baseSlug =
    en.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '')
      .slice(0, 60) || 'legend';
  const id = `legend_${crypto.randomUUID()}`;
  const slug = `${baseSlug}-${id.slice(-6)}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO legends (id, slug, photo_url, is_featured, is_published, sort_order, mr_json, hi_json, en_json, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    slug,
    photoUrl,
    isFeatured ? 1 : 0,
    isPublished ? 1 : 0,
    sortOrder,
    JSON.stringify(mr),
    JSON.stringify(hi),
    JSON.stringify(en),
    now,
    now
  );

  broadcastEvent('legends_updated', { id });
  res.status(201).json({ id });
});

app.patch('/api/legends/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const existing = db.prepare('SELECT * FROM legends WHERE id = ?').get(id) as
    | RawLegendRow
    | undefined;
  if (!existing) {
    return res.status(404).json({ error: 'Legend profile not found.' });
  }

  const photoUrl =
    req.body?.photoUrl !== undefined ? sanitizeStr(req.body.photoUrl, 1000) : existing.photo_url;
  if (!isAllowedLegendPhotoUrl(photoUrl)) {
    return res.status(400).json({ error: 'Invalid photograph URL.' });
  }

  const isFeatured =
    req.body?.isFeatured !== undefined ? (req.body.isFeatured ? 1 : 0) : existing.is_featured;
  const isPublished =
    req.body?.isPublished !== undefined ? (req.body.isPublished ? 1 : 0) : existing.is_published;
  const sortOrderRaw =
    req.body?.sortOrder !== undefined ? Number(req.body.sortOrder) : existing.sort_order;
  const sortOrder = Number.isFinite(sortOrderRaw)
    ? Math.max(0, Math.min(999, Math.round(sortOrderRaw)))
    : existing.sort_order;

  const mr =
    req.body?.translations?.mr !== undefined
      ? sanitizeLegendLocale(req.body.translations.mr)
      : JSON.parse(existing.mr_json);
  const hi =
    req.body?.translations?.hi !== undefined
      ? sanitizeLegendLocale(req.body.translations.hi)
      : JSON.parse(existing.hi_json);
  const en =
    req.body?.translations?.en !== undefined
      ? sanitizeLegendLocale(req.body.translations.en)
      : JSON.parse(existing.en_json);

  if (mr.name.length < 2 || hi.name.length < 2 || en.name.length < 2) {
    return res.status(400).json({ error: 'Name is required in Marathi, Hindi, and English.' });
  }
  if (mr.title.length < 2 || hi.title.length < 2 || en.title.length < 2) {
    return res.status(400).json({ error: 'Title/Designation is required in all three languages.' });
  }

  const now = new Date().toISOString();
  db.prepare(
    `UPDATE legends
     SET photo_url = ?, is_featured = ?, is_published = ?, sort_order = ?, mr_json = ?, hi_json = ?, en_json = ?, updated_at = ?
     WHERE id = ?`
  ).run(
    photoUrl,
    isFeatured,
    isPublished,
    sortOrder,
    JSON.stringify(mr),
    JSON.stringify(hi),
    JSON.stringify(en),
    now,
    id
  );

  broadcastEvent('legends_updated', { id });
  res.json({ ok: true });
});

app.delete('/api/legends/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const existing = db.prepare('SELECT photo_url FROM legends WHERE id = ?').get(id) as
    | { photo_url: string }
    | undefined;
  if (!existing) {
    return res.status(404).json({ error: 'Legend profile not found.' });
  }

  db.prepare('DELETE FROM legends WHERE id = ?').run(id);
  if (existing.photo_url.startsWith('/api/uploads/')) {
    const filename = existing.photo_url.replace('/api/uploads/', '');
    if (/^[a-zA-Z0-9._\-]+$/.test(filename)) {
      const target = path.resolve(UPLOADS_DIR, filename);
      if (target.startsWith(UPLOADS_DIR + path.sep) && fs.existsSync(target)) {
        fs.unlink(target, () => {});
      }
    }
  }

  broadcastEvent('legends_updated', { id });
  res.json({ ok: true });
});

// ================= PRIVATE CROP PROFIT CALCULATOR =================

const VALID_EXPENSE_CATEGORIES = new Set<ExpenseCategoryKey>([
  'seeds',
  'fertilizers',
  'pesticides',
  'labour',
  'tractor',
  'diesel',
  'electricity',
  'irrigation',
  'land_prep',
  'transport',
  'packaging',
  'storage',
  'land_rent',
  'loan_interest',
  'other',
  'custom',
]);
const VALID_WEIGHT_UNITS = new Set<WeightUnit>(['kg', 'quintal', 'tonne']);
const VALID_LAND_UNITS = new Set<LandUnit>(['acre', 'hectare', 'guntha']);

function sanitizeCropProfitPayload(raw: unknown): CropProfitInput | null {
  if (!raw || typeof raw !== 'object') return null;
  const body = raw as Record<string, unknown>;

  const farmerName = sanitizeStr(body.farmerName, 120);
  const village = sanitizeStr(body.village, 120);
  const district = sanitizeStr(body.district, 120);
  const cropName = sanitizeStr(body.cropName, 120);
  const season = sanitizeStr(body.season, 80);
  if (!farmerName || !cropName) return null;

  const landArea = safeNum(body.landArea);
  const landUnit: LandUnit = VALID_LAND_UNITS.has(body.landUnit as LandUnit)
    ? (body.landUnit as LandUnit)
    : 'acre';
  const startDate = sanitizeStr(body.startDate, 32);
  const harvestDate = sanitizeStr(body.harvestDate, 32);

  const rawExpenses = Array.isArray(body.expenses) ? body.expenses.slice(0, 500) : [];
  const expenses: CropExpenseItem[] = rawExpenses
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => {
      const cat = VALID_EXPENSE_CATEGORIES.has(item.category as ExpenseCategoryKey)
        ? (item.category as ExpenseCategoryKey)
        : 'other';
      return {
        id: sanitizeStr(item.id, 80) || crypto.randomUUID(),
        category: cat,
        customName: sanitizeStr(item.customName, 120),
        date: sanitizeStr(item.date, 32),
        amount: safeNum(item.amount),
        note: sanitizeStr(item.note, 200),
      };
    });

  const harvestedQty = safeNum(body.harvestedQty);
  const harvestUnit: WeightUnit = VALID_WEIGHT_UNITS.has(body.harvestUnit as WeightUnit)
    ? (body.harvestUnit as WeightUnit)
    : 'quintal';

  const rawSales = Array.isArray(body.sales) ? body.sales.slice(0, 200) : [];
  const sales: CropSaleItem[] = rawSales
    .filter((item): item is Record<string, unknown> => Boolean(item && typeof item === 'object'))
    .map((item) => ({
      id: sanitizeStr(item.id, 80) || crypto.randomUUID(),
      date: sanitizeStr(item.date, 32),
      quantity: safeNum(item.quantity),
      unit: VALID_WEIGHT_UNITS.has(item.unit as WeightUnit)
        ? (item.unit as WeightUnit)
        : harvestUnit,
      pricePerUnit: safeNum(item.pricePerUnit),
      note: sanitizeStr(item.note, 200),
    }));

  const additionalIncome = safeNum(body.additionalIncome);
  const additionalIncomeNote = sanitizeStr(body.additionalIncomeNote, 200);

  return {
    farmerName,
    village,
    district,
    cropName,
    season,
    landArea,
    landUnit,
    startDate,
    harvestDate,
    expenses,
    harvestedQty,
    harvestUnit,
    sales,
    additionalIncome,
    additionalIncomeNote,
  };
}

function mapCropProfitRow(row: Record<string, unknown>) {
  const parsed = JSON.parse(String(row.record_json)) as CropProfitInput;
  const summary = computeCropProfitSummary(parsed);
  return {
    id: String(row.id),
    userId: String(row.user_id),
    input: parsed,
    summary,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

app.get('/api/crop-profit/reports', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const rows = db
    .prepare(
      'SELECT * FROM crop_profit_reports WHERE user_id = ? ORDER BY updated_at DESC LIMIT 200'
    )
    .all(req.authUser!.id) as Array<Record<string, unknown>>;

  res.json({ reports: rows.map(mapCropProfitRow) });
});

app.post('/api/crop-profit/reports', requireAuth, (req: AuthenticatedRequest, res: Response) => {
  const input = sanitizeCropProfitPayload(req.body?.input);
  if (!input) {
    return res.status(400).json({ error: 'Farmer name and crop name are required.' });
  }

  const summary = computeCropProfitSummary(input);
  const id = `cpr_${crypto.randomUUID()}`;
  const now = new Date().toISOString();

  db.prepare(
    `INSERT INTO crop_profit_reports (
      id, user_id, farmer_name, village, district, crop_name, season,
      land_area_acres, start_date, harvest_date, total_expenses, total_income,
      net_profit, record_json, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    req.authUser!.id,
    input.farmerName,
    input.village,
    input.district,
    input.cropName,
    input.season,
    summary.landAreaAcres,
    input.startDate,
    input.harvestDate,
    summary.totalExpenses,
    summary.totalIncome,
    summary.netProfitLoss,
    JSON.stringify(input),
    now,
    now
  );

  const created = db
    .prepare('SELECT * FROM crop_profit_reports WHERE id = ?')
    .get(id) as Record<string, unknown>;
  res.status(201).json({ report: mapCropProfitRow(created) });
});

app.put(
  '/api/crop-profit/reports/:id',
  requireAuth,
  (req: AuthenticatedRequest, res: Response) => {
    const id = sanitizeStr(req.params.id, 128);
    const existing = db
      .prepare('SELECT user_id FROM crop_profit_reports WHERE id = ?')
      .get(id) as { user_id: string } | undefined;

    if (!existing) {
      return res.status(404).json({ error: 'Crop profit record not found.' });
    }
    if (existing.user_id !== req.authUser!.id) {
      return res.status(403).json({ error: 'Not authorized to update this private record.' });
    }

    const input = sanitizeCropProfitPayload(req.body?.input);
    if (!input) {
      return res.status(400).json({ error: 'Farmer name and crop name are required.' });
    }

    const summary = computeCropProfitSummary(input);
    const now = new Date().toISOString();

    db.prepare(
      `UPDATE crop_profit_reports SET
        farmer_name = ?, village = ?, district = ?, crop_name = ?, season = ?,
        land_area_acres = ?, start_date = ?, harvest_date = ?, total_expenses = ?,
        total_income = ?, net_profit = ?, record_json = ?, updated_at = ?
       WHERE id = ? AND user_id = ?`
    ).run(
      input.farmerName,
      input.village,
      input.district,
      input.cropName,
      input.season,
      summary.landAreaAcres,
      input.startDate,
      input.harvestDate,
      summary.totalExpenses,
      summary.totalIncome,
      summary.netProfitLoss,
      JSON.stringify(input),
      now,
      id,
      req.authUser!.id
    );

    const updated = db
      .prepare('SELECT * FROM crop_profit_reports WHERE id = ?')
      .get(id) as Record<string, unknown>;
    res.json({ report: mapCropProfitRow(updated) });
  }
);

app.delete(
  '/api/crop-profit/reports/:id',
  requireAuth,
  (req: AuthenticatedRequest, res: Response) => {
    const id = sanitizeStr(req.params.id, 128);
    const existing = db
      .prepare('SELECT user_id FROM crop_profit_reports WHERE id = ?')
      .get(id) as { user_id: string } | undefined;

    if (!existing) {
      return res.status(404).json({ error: 'Crop profit record not found.' });
    }
    if (existing.user_id !== req.authUser!.id) {
      return res.status(403).json({ error: 'Not authorized to delete this private record.' });
    }

    db.prepare('DELETE FROM crop_profit_reports WHERE id = ? AND user_id = ?').run(
      id,
      req.authUser!.id
    );
    res.json({ ok: true });
  }
);

// ================= ADMIN POSTS / UPDATES =================

function isSafeUploadedAssetUrl(url: string): boolean {
  if (url.startsWith('/api/uploads/')) {
    const filename = url.slice('/api/uploads/'.length);
    return /^[a-zA-Z0-9._\-]+$/.test(filename);
  }
  if (url.startsWith('/assets/aistudio/')) {
    const filename = url.slice('/assets/aistudio/'.length);
    return /^[a-zA-Z0-9._\-]+$/.test(filename);
  }
  return false;
}

function deleteUploadedAssetIfUnused(url: string) {
  if (!url.startsWith('/api/uploads/') || !isSafeUploadedAssetUrl(url)) return;
  const filename = url.slice('/api/uploads/'.length);
  const target = path.resolve(UPLOADS_DIR, filename);
  if (!target.startsWith(UPLOADS_DIR + path.sep) || !fs.existsSync(target)) return;

  const stillReferenced = db
    .prepare(
      'SELECT COUNT(*) as c FROM admin_posts WHERE video_url = ? OR images_json LIKE ?'
    )
    .get(url, `%${url}%`) as { c: number };
  if (stillReferenced.c === 0) {
    fs.unlink(target, () => {});
  }
}

function sanitizeAdminPostPayload(raw: unknown): {
  authorName: string;
  title: string;
  description: string;
  translations: Partial<Record<Language, string>> | null;
  label: string;
  theme: 'default' | 'innovation';
  images: AdminPostImage[];
  videoUrl: string | null;
  videoTitle: string;
  videoDescription: string;
  status: AdminPostStatus;
} | null {
  if (!raw || typeof raw !== 'object') return null;
  const body = raw as Record<string, unknown>;

  const authorName = sanitizeStr(body.authorName, 120);
  const title = sanitizeStr(body.title, 240);
  let description = sanitizeStr(body.description, 10000);
  const label = sanitizeStr(body.label, 80);
  const theme: 'default' | 'innovation' = body.theme === 'innovation' ? 'innovation' : 'default';
  const videoTitle = sanitizeStr(body.videoTitle, 240);
  const videoDescription = sanitizeStr(body.videoDescription, 4000);
  const status: AdminPostStatus = body.status === 'draft' ? 'draft' : 'published';

  let translations: Partial<Record<Language, string>> | null = null;
  if (body.translations && typeof body.translations === 'object') {
    const tObj = body.translations as Record<string, unknown>;
    const mr = sanitizeStr(tObj.mr, 10000);
    const hi = sanitizeStr(tObj.hi, 10000);
    const en = sanitizeStr(tObj.en, 10000);
    const cleaned: Partial<Record<Language, string>> = {};
    if (mr) cleaned.mr = mr;
    if (hi) cleaned.hi = hi;
    if (en) cleaned.en = en;
    if (Object.keys(cleaned).length > 0) {
      translations = cleaned;
      if (!description) {
        description = mr || hi || en;
      }
    }
  }

  const rawImages = Array.isArray(body.images) ? body.images.slice(0, 20) : [];
  const images: AdminPostImage[] = [];
  for (const img of rawImages) {
    if (!img || typeof img !== 'object') continue;
    const url = sanitizeStr((img as Record<string, unknown>).url, 1000);
    if (!isSafeUploadedAssetUrl(url)) continue;
    const caption = sanitizeStr((img as Record<string, unknown>).caption, 500);
    images.push({ url, caption });
  }

  const rawVideoUrl = sanitizeStr(body.videoUrl, 1000);
  const videoUrl =
    rawVideoUrl && rawVideoUrl.startsWith('/api/uploads/') && isSafeUploadedAssetUrl(rawVideoUrl)
      ? rawVideoUrl
      : null;

  if (title.length < 2) return null;

  return {
    authorName,
    title,
    description,
    translations,
    label,
    theme,
    images,
    videoUrl,
    videoTitle,
    videoDescription,
    status,
  };
}

function mapAdminPostRow(row: Record<string, unknown>) {
  let images: AdminPostImage[] = [];
  try {
    const parsed = JSON.parse(String(row.images_json || '[]'));
    if (Array.isArray(parsed)) images = parsed;
  } catch {
    images = [];
  }

  let translations: Partial<Record<Language, string>> | undefined;
  if (row.translations_json) {
    try {
      const parsedT = JSON.parse(String(row.translations_json));
      if (parsedT && typeof parsedT === 'object') {
        const cleaned: Partial<Record<Language, string>> = {};
        if (typeof parsedT.mr === 'string' && parsedT.mr.trim()) cleaned.mr = parsedT.mr;
        if (typeof parsedT.hi === 'string' && parsedT.hi.trim()) cleaned.hi = parsedT.hi;
        if (typeof parsedT.en === 'string' && parsedT.en.trim()) cleaned.en = parsedT.en;
        if (Object.keys(cleaned).length > 0) translations = cleaned;
      }
    } catch {
      translations = undefined;
    }
  }

  const label = row.label ? String(row.label) : '';
  const theme: 'default' | 'innovation' = row.theme === 'innovation' ? 'innovation' : 'default';

  return {
    id: String(row.id),
    authorId: String(row.author_id),
    authorName: String(row.author_name),
    title: String(row.title),
    description: String(row.description || ''),
    ...(translations ? { translations } : {}),
    ...(label ? { label } : {}),
    theme,
    images,
    videoUrl: row.video_url ? String(row.video_url) : null,
    videoTitle: String(row.video_title || ''),
    videoDescription: String(row.video_description || ''),
    status: (row.status === 'draft' ? 'draft' : 'published') as AdminPostStatus,
    publishedAt: row.published_at ? String(row.published_at) : null,
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

// Public feed: published posts only (latest first), no login required
app.get('/api/admin-posts', (_req: Request, res: Response) => {
  const rows = db
    .prepare(
      `SELECT * FROM admin_posts
       WHERE status = 'published'
       ORDER BY COALESCE(published_at, created_at) DESC
       LIMIT 100`
    )
    .all() as Array<Record<string, unknown>>;

  res.json({ posts: rows.map(mapAdminPostRow) });
});

// Admin-only full list (published + drafts)
app.get('/api/admin-posts/manage', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
  const rows = db
    .prepare('SELECT * FROM admin_posts ORDER BY updated_at DESC LIMIT 200')
    .all() as Array<Record<string, unknown>>;

  res.json({ posts: rows.map(mapAdminPostRow) });
});

app.post('/api/admin-posts', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const payload = sanitizeAdminPostPayload(req.body);
  if (!payload) {
    return res.status(400).json({ error: 'Post title is required (at least 2 characters).' });
  }

  const id = `apost_${crypto.randomUUID()}`;
  const now = new Date().toISOString();
  const publishedAt = payload.status === 'published' ? now : null;
  const authorName = payload.authorName || req.authUser!.name || 'Admin';

  db.prepare(
    `INSERT INTO admin_posts (
      id, author_id, author_name, title, description, translations_json, label, theme, images_json,
      video_url, video_title, video_description, status, published_at, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(
    id,
    req.authUser!.id,
    authorName,
    payload.title,
    payload.description,
    payload.translations ? JSON.stringify(payload.translations) : null,
    payload.label,
    payload.theme,
    JSON.stringify(payload.images),
    payload.videoUrl,
    payload.videoTitle,
    payload.videoDescription,
    payload.status,
    publishedAt,
    now,
    now
  );

  const created = db.prepare('SELECT * FROM admin_posts WHERE id = ?').get(id) as Record<
    string,
    unknown
  >;
  broadcastEvent('admin_posts_updated', { id });
  res.status(201).json({ post: mapAdminPostRow(created) });
});

app.patch('/api/admin-posts/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const existingRow = db.prepare('SELECT * FROM admin_posts WHERE id = ?').get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existingRow) {
    return res.status(404).json({ error: 'Post not found.' });
  }

  const existing = mapAdminPostRow(existingRow);

  // Support quick status toggle when only status is sent, or full edit payload
  const isStatusOnly =
    req.body &&
    typeof req.body === 'object' &&
    Object.keys(req.body).length === 1 &&
    (req.body.status === 'published' || req.body.status === 'draft');

  const now = new Date().toISOString();

  if (isStatusOnly) {
    const nextStatus = req.body.status as AdminPostStatus;
    const nextPublishedAt =
      nextStatus === 'published' ? existing.publishedAt || now : existing.publishedAt;
    db.prepare('UPDATE admin_posts SET status = ?, published_at = ?, updated_at = ? WHERE id = ?').run(
      nextStatus,
      nextPublishedAt,
      now,
      id
    );
  } else {
    const payload = sanitizeAdminPostPayload(req.body);
    if (!payload) {
      return res.status(400).json({ error: 'Post title is required (at least 2 characters).' });
    }
    const nextPublishedAt =
      payload.status === 'published' ? existing.publishedAt || now : existing.publishedAt;
    const nextAuthorName = payload.authorName || existing.authorName;

    db.prepare(
      `UPDATE admin_posts SET
        author_name = ?, title = ?, description = ?, translations_json = ?, label = ?, theme = ?, images_json = ?,
        video_url = ?, video_title = ?, video_description = ?, status = ?, published_at = ?, updated_at = ?
       WHERE id = ?`
    ).run(
      nextAuthorName,
      payload.title,
      payload.description,
      payload.translations ? JSON.stringify(payload.translations) : null,
      payload.label,
      payload.theme,
      JSON.stringify(payload.images),
      payload.videoUrl,
      payload.videoTitle,
      payload.videoDescription,
      payload.status,
      nextPublishedAt,
      now,
      id
    );

    const newImgUrls = new Set(payload.images.map((i) => i.url));
    for (const oldImg of existing.images) {
      if (!newImgUrls.has(oldImg.url)) {
        deleteUploadedAssetIfUnused(oldImg.url);
      }
    }
    if (existing.videoUrl && existing.videoUrl !== payload.videoUrl) {
      deleteUploadedAssetIfUnused(existing.videoUrl);
    }
  }

  const updated = db.prepare('SELECT * FROM admin_posts WHERE id = ?').get(id) as Record<
    string,
    unknown
  >;
  broadcastEvent('admin_posts_updated', { id });
  res.json({ post: mapAdminPostRow(updated) });
});

app.delete('/api/admin-posts/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
  const id = sanitizeStr(req.params.id, 128);
  const existingRow = db.prepare('SELECT * FROM admin_posts WHERE id = ?').get(id) as
    | Record<string, unknown>
    | undefined;
  if (!existingRow) {
    return res.status(404).json({ error: 'Post not found.' });
  }

  const existing = mapAdminPostRow(existingRow);
  db.prepare('DELETE FROM admin_posts WHERE id = ?').run(id);

  for (const img of existing.images) {
    deleteUploadedAssetIfUnused(img.url);
  }
  if (existing.videoUrl) {
    deleteUploadedAssetIfUnused(existing.videoUrl);
  }

  broadcastEvent('admin_posts_updated', { id });
  res.json({ ok: true });
});

// ================= VITE / STATIC SERVER =================

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Mahatma Gandhi Gramvikas AI server running on http://0.0.0.0:${PORT}`);
  });
}

void startServer();
