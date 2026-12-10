import { neon } from "@neondatabase/serverless";

// Kredensial HANYA dibaca dari environment variable (diisi oleh Vercel).
export function getSql() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) {
    throw new Error("DATABASE_URL belum diatur di environment variable.");
  }
  return neon(url);
}

// Membuat tabel otomatis bila belum ada, jadi tidak perlu menjalankan SQL manual.
export async function ensureTable(sql) {
  await sql`
    CREATE TABLE IF NOT EXISTS products (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      price INTEGER NOT NULL CHECK (price >= 0),
      description TEXT NOT NULL DEFAULT '',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;
}
