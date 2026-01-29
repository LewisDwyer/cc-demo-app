import pg from "pg";
import Database from "better-sqlite3";

const { Pool } = pg;

const usePostgres = Boolean(process.env.DATABASE_URL);
const sqlitePath = process.env.SQLITE_PATH || "./shoutboard.db";

let pool = null;
let sqlite = null;

if (usePostgres) {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
} else {
  sqlite = new Database(sqlitePath);
  sqlite.pragma("journal_mode = WAL");
}

export async function initDb() {
  if (usePostgres) {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS shouts (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);
    await pool.query("CREATE INDEX IF NOT EXISTS shouts_created_at_idx ON shouts (created_at DESC)");
  } else {
    sqlite.exec(`
      CREATE TABLE IF NOT EXISTS shouts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT NOT NULL,
        message TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT (datetime('now'))
      )
    `);
    sqlite.exec("CREATE INDEX IF NOT EXISTS shouts_created_at_idx ON shouts (created_at DESC)");
  }
}

export async function createShout({ name, message }) {
  if (usePostgres) {
    const result = await pool.query(
      "INSERT INTO shouts (name, message) VALUES ($1, $2) RETURNING id, name, message, created_at",
      [name, message]
    );
    return result.rows[0];
  } else {
    const stmt = sqlite.prepare(
      "INSERT INTO shouts (name, message) VALUES (?, ?) RETURNING id, name, message, created_at"
    );
    return stmt.get(name, message);
  }
}

export async function listShouts() {
  if (usePostgres) {
    const result = await pool.query(
      "SELECT id, name, message, created_at FROM shouts ORDER BY created_at DESC LIMIT 20"
    );
    return result.rows;
  } else {
    const stmt = sqlite.prepare(
      "SELECT id, name, message, created_at FROM shouts ORDER BY created_at DESC LIMIT 20"
    );
    return stmt.all();
  }
}
