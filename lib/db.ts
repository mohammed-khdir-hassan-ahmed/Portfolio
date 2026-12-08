import { neon } from "@neondatabase/serverless";

export const BASE_VIEWS = 0;

export function getSql() {
  const url =
    process.env.DATABASE_URL ||
    process.env.POSTGRES_URL ||
    process.env.NEON_DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured in Environment Variables");
  }
  return neon(url);
}

let tableReady = false;

export async function ensureVisitsTable() {
  const sql = getSql();
  if (tableReady) return sql;

  await sql`
    CREATE TABLE IF NOT EXISTS portfolio_visits (
      id SERIAL PRIMARY KEY,
      ip TEXT NOT NULL DEFAULT 'Unknown',
      country TEXT NOT NULL DEFAULT 'Unknown',
      city TEXT NOT NULL DEFAULT 'Unknown',
      device_type TEXT NOT NULL DEFAULT 'Desktop',
      device_model TEXT NOT NULL DEFAULT 'Unknown',
      os TEXT NOT NULL DEFAULT 'Unknown',
      browser TEXT NOT NULL DEFAULT 'Unknown',
      user_agent TEXT NOT NULL DEFAULT '',
      referrer TEXT NOT NULL DEFAULT 'Direct',
      screen TEXT NOT NULL DEFAULT 'Unknown',
      language TEXT NOT NULL DEFAULT 'Unknown',
      path TEXT NOT NULL DEFAULT '/',
      visited_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    )
  `;

  await sql`
    ALTER TABLE portfolio_visits
    ADD COLUMN IF NOT EXISTS device_model TEXT NOT NULL DEFAULT 'Unknown'
  `;

  await sql`
    ALTER TABLE portfolio_visits
    ADD COLUMN IF NOT EXISTS latitude TEXT NOT NULL DEFAULT ''
  `;

  await sql`
    ALTER TABLE portfolio_visits
    ADD COLUMN IF NOT EXISTS longitude TEXT NOT NULL DEFAULT ''
  `;

  tableReady = true;
  return sql;
}

export interface VisitRecord {
  id: number;
  ip: string;
  country: string;
  city: string;
  latitude: string;
  longitude: string;
  device_type: string;
  device_model: string;
  os: string;
  browser: string;
  user_agent: string;
  referrer: string;
  screen: string;
  language: string;
  path: string;
  visited_at: string;
}
