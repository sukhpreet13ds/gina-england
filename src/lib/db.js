import fs from "fs";
import os from "os";
import path from "path";
import mysql from "mysql2/promise";
import bcrypt from "bcryptjs";
import { DEFAULT_SITE_CONTENT } from "./defaultContent";

let pool = null;
let initialized = false;
let useLocalFallback = false;

const LOCAL_DB_PATH = process.env.VERCEL
  ? path.join(os.tmpdir(), "gina-england-db.json")
  : path.join(process.cwd(), ".data", "db.json");

function readLocalDb() {
  try {
    if (fs.existsSync(LOCAL_DB_PATH)) {
      return JSON.parse(fs.readFileSync(LOCAL_DB_PATH, "utf8"));
    }
  } catch {
    // ignore
  }
  const initial = {
    admin: {
      id: 1,
      email: "gina@ginaengland.com",
      password_hash: bcrypt.hashSync("ginaengland@123$az*098", 12),
    },
    submissions: [],
    content: DEFAULT_SITE_CONTENT,
    nextSubmissionId: 1,
  };
  writeLocalDb(initial);
  return initial;
}

function writeLocalDb(data) {
  const dir = path.dirname(LOCAL_DB_PATH);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(data, null, 2), "utf8");
}

export function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || "127.0.0.1",
      port: Number(process.env.DB_PORT || 3306),
      database: process.env.DB_NAME || "ginaengland",
      user: process.env.DB_USER || "ginaengland",
      password: process.env.DB_PASSWORD || "",
      waitForConnections: true,
      connectionLimit: 10,
      queueLimit: 0,
      connectTimeout: 3000,
    });
  }
  return pool;
}

export async function ensureInitialized() {
  if (useLocalFallback) return false;
  if (initialized) return true;

  try {
    const db = getPool();

    await db.execute(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) NOT NULL UNIQUE,
        password_hash VARCHAR(255) NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS contact_submissions (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        subject VARCHAR(255) NOT NULL,
        message TEXT NOT NULL,
        is_read TINYINT(1) DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    await db.execute(`
      CREATE TABLE IF NOT EXISTS site_content (
        id INT AUTO_INCREMENT PRIMARY KEY,
        content_key VARCHAR(100) NOT NULL UNIQUE,
        content_value LONGTEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      )
    `);

    const [adminRows] = await db.execute("SELECT id FROM admin_users LIMIT 1");
    if (adminRows.length === 0) {
      const hash = await bcrypt.hash("ginaengland@123$az*098", 12);
      await db.execute(
        "INSERT INTO admin_users (email, password_hash) VALUES (?, ?)",
        ["gina@ginaengland.com", hash]
      );
    }

    const [contentRows] = await db.execute(
      "SELECT id FROM site_content WHERE content_key = ?",
      ["home"]
    );
    if (contentRows.length === 0) {
      await db.execute(
        "INSERT INTO site_content (content_key, content_value) VALUES (?, ?)",
        ["home", JSON.stringify(DEFAULT_SITE_CONTENT)]
      );
    }

    initialized = true;
    return true;
  } catch (err) {
    if (err.code === "ECONNREFUSED" || err.code === "ETIMEDOUT" || err.code === "ENOTFOUND") {
      useLocalFallback = true;
      readLocalDb();
      return false;
    }
    throw err;
  }
}

export async function findAdminByEmail(email) {
  const isMysql = await ensureInitialized();
  if (!isMysql) {
    const local = readLocalDb();
    return local.admin.email === email ? local.admin : null;
  }
  const db = getPool();
  const [rows] = await db.execute(
    "SELECT id, email, password_hash FROM admin_users WHERE email = ? LIMIT 1",
    [email]
  );
  return rows[0] || null;
}

export async function findAdminById(id) {
  const isMysql = await ensureInitialized();
  if (!isMysql) {
    const local = readLocalDb();
    return local.admin.id === id ? local.admin : null;
  }
  const db = getPool();
  const [rows] = await db.execute(
    "SELECT id, email, password_hash FROM admin_users WHERE id = ? LIMIT 1",
    [id]
  );
  return rows[0] || null;
}

export async function updateAdminCredentials(id, email, passwordHash) {
  const isMysql = await ensureInitialized();
  if (!isMysql) {
    const local = readLocalDb();
    local.admin.email = email;
    local.admin.password_hash = passwordHash;
    writeLocalDb(local);
    return;
  }
  const db = getPool();
  await db.execute(
    "UPDATE admin_users SET email = ?, password_hash = ? WHERE id = ?",
    [email, passwordHash, id]
  );
}

export async function createSubmission({ name, email, subject, message }) {
  const isMysql = await ensureInitialized();
  if (!isMysql) {
    const local = readLocalDb();
    local.submissions.unshift({
      id: local.nextSubmissionId++,
      name,
      email,
      subject,
      message,
      is_read: 0,
      created_at: new Date().toISOString(),
    });
    writeLocalDb(local);
    return;
  }
  const db = getPool();
  await db.execute(
    "INSERT INTO contact_submissions (name, email, subject, message) VALUES (?, ?, ?, ?)",
    [name, email, subject, message]
  );
}

export async function listSubmissions() {
  const isMysql = await ensureInitialized();
  if (!isMysql) {
    return readLocalDb().submissions;
  }
  const db = getPool();
  const [rows] = await db.execute(
    "SELECT id, name, email, subject, message, is_read, created_at FROM contact_submissions ORDER BY created_at DESC"
  );
  return rows;
}

export async function setSubmissionRead(id, isRead) {
  const isMysql = await ensureInitialized();
  if (!isMysql) {
    const local = readLocalDb();
    local.submissions = local.submissions.map((s) =>
      s.id === Number(id) ? { ...s, is_read: isRead ? 1 : 0 } : s
    );
    writeLocalDb(local);
    return;
  }
  const db = getPool();
  await db.execute("UPDATE contact_submissions SET is_read = ? WHERE id = ?", [
    isRead ? 1 : 0,
    id,
  ]);
}

export async function deleteSubmissionById(id) {
  const isMysql = await ensureInitialized();
  if (!isMysql) {
    const local = readLocalDb();
    local.submissions = local.submissions.filter((s) => s.id !== Number(id));
    writeLocalDb(local);
    return;
  }
  const db = getPool();
  await db.execute("DELETE FROM contact_submissions WHERE id = ?", [id]);
}

export async function getSiteContent() {
  try {
    const isMysql = await ensureInitialized();
    if (!isMysql) {
      return { ...DEFAULT_SITE_CONTENT, ...readLocalDb().content };
    }
    const db = getPool();
    const [rows] = await db.execute(
      "SELECT content_value FROM site_content WHERE content_key = ? LIMIT 1",
      ["home"]
    );
    if (rows.length > 0 && rows[0].content_value) {
      return { ...DEFAULT_SITE_CONTENT, ...JSON.parse(rows[0].content_value) };
    }
  } catch {
    // Fallback to default content
  }
  return DEFAULT_SITE_CONTENT;
}

export async function saveSiteContent(content) {
  const isMysql = await ensureInitialized();
  if (!isMysql) {
    const local = readLocalDb();
    local.content = content;
    writeLocalDb(local);
    return;
  }
  const db = getPool();
  await db.execute(
    `INSERT INTO site_content (content_key, content_value)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE content_value = VALUES(content_value)`,
    ["home", JSON.stringify(content)]
  );
}
