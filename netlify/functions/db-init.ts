// netlify/functions/db-init.ts
// Shared database initialization for Netlify Functions
import * as schema from "@shared/schema";

let db: any;
let pool: any;

async function initializeDb() {
  if (db) return db;

  const DATABASE_URL = process.env.DATABASE_URL;
  if (!DATABASE_URL) {
    throw new Error("DATABASE_URL environment variable is required");
  }

  if (DATABASE_URL.startsWith("sqlite:")) {
    const DatabaseMod = await import("better-sqlite3");
    const Database = (DatabaseMod && ((DatabaseMod as any).default ?? DatabaseMod)) as any;
    const drizzleSqliteMod = await import("drizzle-orm/better-sqlite3");
    const drizzleSqlite = (drizzleSqliteMod && (((drizzleSqliteMod as any).drizzle as any) ?? (drizzleSqliteMod as any).default ?? drizzleSqliteMod)) as any;

    const dbFile = DATABASE_URL.replace(/^sqlite:/, "") || ":memory:";
    const sqlite = new Database(dbFile);
    db = drizzleSqlite(sqlite, { schema });
  } else {
    const pgMod = await import("pg");
    const drizzlePgMod = await import("drizzle-orm/node-postgres");
    const drizzlePg = (drizzlePgMod && (((drizzlePgMod as any).drizzle as any) ?? (drizzlePgMod as any).default ?? drizzlePgMod)) as any;
    const { Pool } = pgMod as any;
    pool = new Pool({ connectionString: DATABASE_URL });
    db = drizzlePg(pool, { schema });
  }

  return db;
}

export { initializeDb };
