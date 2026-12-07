import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { INITIAL_LEGENDS_SEED } from './legendsSeed.ts';
import { OFFICIAL_GEMINI_POST_SEED, OFFICIAL_PATENT_POST_SEED } from './officialPostSeed.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
fs.mkdirSync(DATA_DIR, { recursive: true });

export const UPLOADS_DIR = path.resolve(process.cwd(), 'uploads');
fs.mkdirSync(UPLOADS_DIR, { recursive: true });

const DB_PATH = path.join(DATA_DIR, 'gramvikas.db');
export const db = new DatabaseSync(DB_PATH);

db.exec(`
  PRAGMA journal_mode = WAL;
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    role TEXT NOT NULL DEFAULT 'farmer' CHECK (role IN ('farmer', 'admin')),
    name TEXT NOT NULL,
    mobile TEXT NOT NULL UNIQUE,
    email TEXT,
    village TEXT NOT NULL,
    district TEXT NOT NULL,
    state TEXT NOT NULL,
    preferred_language TEXT NOT NULL DEFAULT 'mr' CHECK (preferred_language IN ('mr', 'hi', 'en')),
    password_hash TEXT,
    auth_provider TEXT NOT NULL DEFAULT 'password',
    created_at TEXT NOT NULL
  );
`);

const existingUserColumns = new Set(
  (db.prepare('PRAGMA table_info(users)').all() as Array<{ name: string }>).map((c) => c.name)
);
if (!existingUserColumns.has('latitude')) {
  db.exec('ALTER TABLE users ADD COLUMN latitude REAL');
}
if (!existingUserColumns.has('longitude')) {
  db.exec('ALTER TABLE users ADD COLUMN longitude REAL');
}

db.exec(`

  CREATE TABLE IF NOT EXISTS admin_config (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS posts (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL,
    author_name TEXT NOT NULL,
    district TEXT NOT NULL,
    state TEXT NOT NULL,
    author_role TEXT NOT NULL DEFAULT 'farmer',
    crop_category TEXT NOT NULL DEFAULT 'general',
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS comments (
    id TEXT PRIMARY KEY,
    post_id TEXT NOT NULL,
    parent_comment_id TEXT,
    author_id TEXT NOT NULL,
    author_name TEXT NOT NULL,
    district TEXT NOT NULL,
    state TEXT NOT NULL,
    author_role TEXT NOT NULL DEFAULT 'farmer',
    body TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (post_id) REFERENCES posts(id) ON DELETE CASCADE,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS complaints (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL,
    author_name TEXT NOT NULL,
    village TEXT NOT NULL,
    district TEXT NOT NULL,
    state TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    photo_url TEXT,
    status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'In Progress', 'Resolved')),
    admin_note TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (author_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS announcements (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('announcement', 'education', 'scheme')),
    title TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS media (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video')),
    media_url TEXT NOT NULL,
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS farming_videos (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    crop_name TEXT NOT NULL,
    category TEXT NOT NULL CHECK (category IN ('Crop Care', 'Organic Farming', 'Irrigation', 'Fertilizers', 'Pest Control', 'Modern Farming')),
    video_url TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS plant_chats (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    role TEXT NOT NULL CHECK (role IN ('user', 'model')),
    language TEXT NOT NULL DEFAULT 'mr' CHECK (language IN ('mr', 'hi', 'en')),
    farmer_name TEXT NOT NULL,
    district TEXT NOT NULL,
    state TEXT NOT NULL,
    text TEXT NOT NULL,
    image_url TEXT,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );
`);

// Seed official initial agricultural announcements and visual guides only if tables are completely empty
const annCount = db.prepare('SELECT COUNT(*) as count FROM announcements').get() as { count: number };
if (annCount.count === 0) {
  const now = new Date().toISOString();
  const insertAnn = db.prepare(
    'INSERT INTO announcements (id, author_id, category, title, body, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  insertAnn.run(
    'ann-seed-1',
    'system-gramvikas',
    'scheme',
    'PM-KISAN & सेंद्रिय शेती अनुदान अद्यतन (PM-KISAN & Organic Farming Grant)',
    'सर्व नोंदणीकृत शेतकऱ्यांनी ग्रामपंचायत केंद्रावर ई-केवायसी व जमीन नोंदी अद्ययावत कराव्यात. सेंद्रिय खत व ठिबक सिंचनासाठी नवीन अनुदान अर्ज सुरू आहेत. / All registered farmers can update e-KYC at the Gram Panchayat Kendra for drip irrigation and organic fertilizer subsidies.',
    now,
    now
  );
  insertAnn.run(
    'ann-seed-2',
    'system-gramvikas',
    'education',
    'खरीप व रब्बी पीक संरक्षणासाठी एकात्मिक कीड व्यवस्थापन (Integrated Pest Management)',
    'पिवळ्या पानांची लक्षणे दिसताच त्वरित Plant Doctor AI वर पानाचा फोटो अपलोड करून अचूक निदान घ्या. रासायनिक फवारणीपूर्वी निंबोळी अर्काचा वापर फायदेशीर ठरतो. / Upload clear leaf photos to Plant Doctor AI at early signs of yellowing for rapid diagnosis and neem-based preventive care.',
    now,
    now
  );
}

const mediaCount = db.prepare('SELECT COUNT(*) as count FROM media').get() as { count: number };
if (mediaCount.count === 0) {
  const now = new Date().toISOString();
  const insertMedia = db.prepare(
    'INSERT INTO media (id, author_id, title, description, media_type, media_url, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  insertMedia.run(
    'media-seed-1',
    'system-gramvikas',
    'आदर्श सेंद्रिय भाजीपाला व गहू लागवड पद्धती (Model Organic Crop Rows)',
    'मातीची सुपीकता वाढवून पाण्याची बचत करणाऱ्या सरी-वरंबा लागवड पद्धतीचे प्रात्यक्षिक.',
    'image',
    '/src/assets/images/healthy_crops_field_1795254335849.jpg',
    now
  );
  insertMedia.run(
    'media-seed-2',
    'system-gramvikas',
    'पानांची तपासणी आणि रोग ओळख मार्गदर्शन (Field Leaf Inspection Guide)',
    'शेतात दर आठवड्याला पानांच्या खालच्या बाजूची तपासणी कशी करावी याचे मार्गदर्शन.',
    'image',
    '/src/assets/images/plant_leaf_inspection_1795254335766.jpg',
    now
  );
}

export const DEFAULT_EXTERNAL_AI_URL = 'https://gemini.google.com/';

const aiInitNow = new Date().toISOString();
db.prepare(
  "INSERT OR IGNORE INTO admin_config (key, value, updated_at) VALUES ('external_ai_url', ?, ?)"
).run(DEFAULT_EXTERNAL_AI_URL, aiInitNow);

db.prepare(
  "UPDATE admin_config SET value = ?, updated_at = ? WHERE key = 'external_ai_url' AND value IN ('https://d7387ddd1dc71d9858.gradio.live', 'https://d7387ddd1dc71d9858.gradio.live/')"
).run(DEFAULT_EXTERNAL_AI_URL, aiInitNow);

db.exec(`
  CREATE TABLE IF NOT EXISTS legends (
    id TEXT PRIMARY KEY,
    slug TEXT NOT NULL UNIQUE,
    photo_url TEXT NOT NULL,
    is_featured INTEGER NOT NULL DEFAULT 0,
    is_published INTEGER NOT NULL DEFAULT 1,
    sort_order INTEGER NOT NULL DEFAULT 0,
    mr_json TEXT NOT NULL,
    hi_json TEXT NOT NULL,
    en_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

const legendsCount = db.prepare('SELECT COUNT(*) as count FROM legends').get() as { count: number };
if (legendsCount.count === 0) {
  const now = new Date().toISOString();
  const insertLegend = db.prepare(
    `INSERT INTO legends (id, slug, photo_url, is_featured, is_published, sort_order, mr_json, hi_json, en_json, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const item of INITIAL_LEGENDS_SEED) {
    insertLegend.run(
      item.id,
      item.slug,
      item.photoUrl,
      item.isFeatured ? 1 : 0,
      item.isPublished ? 1 : 0,
      item.sortOrder,
      JSON.stringify(item.translations.mr),
      JSON.stringify(item.translations.hi),
      JSON.stringify(item.translations.en),
      now,
      now
    );
  }
}

db.exec(`
  CREATE TABLE IF NOT EXISTS soil_reports (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    district TEXT NOT NULL,
    village TEXT NOT NULL,
    season TEXT NOT NULL,
    irrigation TEXT NOT NULL,
    soil_type_key TEXT NOT NULL,
    typical_ph_range TEXT NOT NULL,
    moisture_key TEXT NOT NULL,
    photo_url TEXT,
    report_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS crop_profit_reports (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    farmer_name TEXT NOT NULL,
    village TEXT NOT NULL,
    district TEXT NOT NULL,
    crop_name TEXT NOT NULL,
    season TEXT NOT NULL,
    land_area_acres REAL NOT NULL,
    start_date TEXT NOT NULL DEFAULT '',
    harvest_date TEXT NOT NULL DEFAULT '',
    total_expenses REAL NOT NULL,
    total_income REAL NOT NULL,
    net_profit REAL NOT NULL,
    record_json TEXT NOT NULL,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
  );

  CREATE TABLE IF NOT EXISTS admin_posts (
    id TEXT PRIMARY KEY,
    author_id TEXT NOT NULL,
    author_name TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT NOT NULL DEFAULT '',
    images_json TEXT NOT NULL DEFAULT '[]',
    video_url TEXT,
    video_title TEXT NOT NULL DEFAULT '',
    video_description TEXT NOT NULL DEFAULT '',
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'draft')),
    published_at TEXT,
    created_at TEXT NOT NULL,
    updated_at TEXT NOT NULL
  );
`);

const existingAdminPostColumns = new Set(
  (db.prepare('PRAGMA table_info(admin_posts)').all() as Array<{ name: string }>).map((c) => c.name)
);
if (!existingAdminPostColumns.has('translations_json')) {
  db.exec('ALTER TABLE admin_posts ADD COLUMN translations_json TEXT');
}
if (!existingAdminPostColumns.has('label')) {
  db.exec("ALTER TABLE admin_posts ADD COLUMN label TEXT NOT NULL DEFAULT ''");
}
if (!existingAdminPostColumns.has('theme')) {
  db.exec("ALTER TABLE admin_posts ADD COLUMN theme TEXT NOT NULL DEFAULT 'default'");
}

const seededOfficialPostFlag = db
  .prepare("SELECT value FROM admin_config WHERE key = 'seeded_official_gemini_post'")
  .get() as { value: string } | undefined;

if (!seededOfficialPostFlag) {
  const now = new Date().toISOString();
  db.prepare(
    `INSERT OR IGNORE INTO admin_posts (
      id, author_id, author_name, title, description, translations_json,
      images_json, video_url, video_title, video_description,
      status, published_at, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, NULL, '', '', 'published', ?, ?, ?)`
  ).run(
    OFFICIAL_GEMINI_POST_SEED.id,
    OFFICIAL_GEMINI_POST_SEED.authorId,
    OFFICIAL_GEMINI_POST_SEED.authorName,
    OFFICIAL_GEMINI_POST_SEED.title,
    OFFICIAL_GEMINI_POST_SEED.translations.mr,
    JSON.stringify(OFFICIAL_GEMINI_POST_SEED.translations),
    JSON.stringify(OFFICIAL_GEMINI_POST_SEED.images),
    now,
    now,
    now
  );
  db.prepare(
    "INSERT OR REPLACE INTO admin_config (key, value, updated_at) VALUES ('seeded_official_gemini_post', '1', ?)"
  ).run(now);
}

const seededPatentPostFlag = db
  .prepare("SELECT value FROM admin_config WHERE key = 'seeded_official_patent_post'")
  .get() as { value: string } | undefined;

if (!seededPatentPostFlag) {
  const topPosts = db
    .prepare(
      `SELECT COALESCE(published_at, created_at) as ts
       FROM admin_posts
       WHERE status = 'published'
       ORDER BY COALESCE(published_at, created_at) DESC
       LIMIT 2`
    )
    .all() as Array<{ ts: string }>;

  let patentTimestampMs = Date.now() - 60_000;
  if (topPosts.length >= 1) {
    const firstMs = Date.parse(topPosts[0].ts);
    if (Number.isFinite(firstMs)) {
      if (topPosts.length >= 2) {
        const secondMs = Date.parse(topPosts[1].ts);
        patentTimestampMs = Number.isFinite(secondMs)
          ? Math.floor((firstMs + secondMs) / 2)
          : firstMs - 1000;
      } else {
        patentTimestampMs = firstMs - 60_000;
      }
    }
  }
  const patentTs = new Date(patentTimestampMs).toISOString();

  db.prepare(
    `INSERT OR IGNORE INTO admin_posts (
      id, author_id, author_name, title, description, translations_json,
      label, theme, images_json, video_url, video_title, video_description,
      status, published_at, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, NULL, '', '', 'published', ?, ?, ?)`
  ).run(
    OFFICIAL_PATENT_POST_SEED.id,
    OFFICIAL_PATENT_POST_SEED.authorId,
    OFFICIAL_PATENT_POST_SEED.authorName,
    OFFICIAL_PATENT_POST_SEED.title,
    OFFICIAL_PATENT_POST_SEED.translations.mr,
    JSON.stringify(OFFICIAL_PATENT_POST_SEED.translations),
    OFFICIAL_PATENT_POST_SEED.label,
    OFFICIAL_PATENT_POST_SEED.theme,
    JSON.stringify(OFFICIAL_PATENT_POST_SEED.images),
    patentTs,
    patentTs,
    patentTs
  );
  db.prepare(
    "INSERT OR REPLACE INTO admin_config (key, value, updated_at) VALUES ('seeded_official_patent_post', '1', ?)"
  ).run(new Date().toISOString());
}

const updatedPatentPhotoV2 = db
  .prepare("SELECT value FROM admin_config WHERE key = 'updated_patent_post_photo_v2'")
  .get() as { value: string } | undefined;

if (!updatedPatentPhotoV2) {
  db.prepare('UPDATE admin_posts SET images_json = ? WHERE id = ?').run(
    JSON.stringify(OFFICIAL_PATENT_POST_SEED.images),
    OFFICIAL_PATENT_POST_SEED.id
  );
  db.prepare(
    "INSERT OR REPLACE INTO admin_config (key, value, updated_at) VALUES ('updated_patent_post_photo_v2', '1', ?)"
  ).run(new Date().toISOString());
}

