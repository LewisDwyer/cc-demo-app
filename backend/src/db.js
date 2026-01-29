import pg from "pg";

const { Pool } = pg;

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is required");
}

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

export async function initDb() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS shouts (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query("CREATE INDEX IF NOT EXISTS shouts_created_at_idx ON shouts (created_at DESC)");
}

export async function createShout({ name, message }) {
  const result = await pool.query(
    "INSERT INTO shouts (name, message) VALUES ($1, $2) RETURNING id, name, message, created_at",
    [name, message]
  );
  return result.rows[0];
}

export async function listShouts() {
  const result = await pool.query(
    "SELECT id, name, message, created_at FROM shouts ORDER BY created_at DESC LIMIT 20"
  );
  return result.rows;
}
