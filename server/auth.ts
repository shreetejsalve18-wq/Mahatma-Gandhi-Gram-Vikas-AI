import crypto from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';
import { getApps, initializeApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import firebaseConfig from '../firebase-applet-config.json' with { type: 'json' };
import { db } from './db.ts';

if (!getApps().length) {
  initializeApp({
    projectId: firebaseConfig.projectId,
  });
}

export const adminAuth = getAuth();

export const PRIMARY_ADMIN_EMAIL = 'shreetejsalve18@gmail.com';

const TOKEN_SECRET = process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

export interface TokenPayload {
  uid: string;
  role: 'farmer' | 'admin';
  exp: number;
}

export interface DbUserRow {
  id: string;
  role: 'farmer' | 'admin';
  name: string;
  mobile: string;
  email: string | null;
  village: string;
  district: string;
  state: string;
  latitude: number | null;
  longitude: number | null;
  preferred_language: 'mr' | 'hi' | 'en';
  password_hash: string | null;
  auth_provider: 'password' | 'google' | 'admin';
  created_at: string;
}

export interface AuthenticatedRequest extends Request {
  authUser?: DbUserRow;
}

export function hashPassword(password: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function signSessionToken(uid: string, role: 'farmer' | 'admin'): string {
  const payload: TokenPayload = {
    uid,
    role,
    exp: Date.now() + 1000 * 60 * 60 * 24 * 7, // 7 days
  };
  const encoded = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token: string): TokenPayload | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  if (!encoded || !sig) return null;
  const expectedSig = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(sigBuf, expectedBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as TokenPayload;
    if (!parsed.uid || !parsed.role || typeof parsed.exp !== 'number') return null;
    if (Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function toPublicUser(row: DbUserRow) {
  return {
    id: row.id,
    role: row.role,
    name: row.name,
    mobile: row.mobile,
    email: row.email ?? undefined,
    village: row.village,
    district: row.district,
    state: row.state,
    latitude: row.latitude ?? null,
    longitude: row.longitude ?? null,
    preferredLanguage: row.preferred_language,
    authProvider: row.auth_provider,
    createdAt: row.created_at,
  };
}

export function getAdminClaimState(): { envConfigured: boolean; claimed: boolean } {
  const envPass = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPass.length > 0) {
    return { envConfigured: true, claimed: true };
  }
  const row = db
    .prepare("SELECT value FROM admin_config WHERE key = 'admin_passcode_hash'")
    .get() as { value: string } | undefined;
  return { envConfigured: false, claimed: Boolean(row?.value) };
}

export function verifyAdminPasscode(passcode: string): boolean {
  const envPass = (process.env.ADMIN_PASSCODE || '').trim();
  if (envPass.length > 0) {
    const a = Buffer.from(passcode);
    const b = Buffer.from(envPass);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const row = db
    .prepare("SELECT value FROM admin_config WHERE key = 'admin_passcode_hash'")
    .get() as { value: string } | undefined;
  if (!row?.value) return false;
  return verifyPassword(passcode, row.value);
}

export function getUserById(id: string): DbUserRow | undefined {
  return db.prepare('SELECT * FROM users WHERE id = ?').get(id) as unknown as DbUserRow | undefined;
}

export function getFarmerByMobile(mobile: string): DbUserRow | undefined {
  return db
    .prepare("SELECT * FROM users WHERE mobile = ? AND role = 'farmer'")
    .get(mobile) as unknown as DbUserRow | undefined;
}

export function listFarmerUsers(): DbUserRow[] {
  return db
    .prepare("SELECT * FROM users WHERE role = 'farmer' ORDER BY created_at DESC")
    .all() as unknown as DbUserRow[];
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  const token = header.slice('Bearer '.length).trim();
  const payload = verifySessionToken(token);
  if (!payload) {
    return res.status(401).json({ error: 'Invalid or expired session' });
  }
  const user = getUserById(payload.uid);
  if (!user) {
    return res.status(401).json({ error: 'Account not found' });
  }
  req.authUser = user;
  next();
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  requireAuth(req, res, () => {
    if (!req.authUser || req.authUser.role !== 'admin') {
      return res.status(403).json({ error: 'Admin permissions required' });
    }
    next();
  });
}
