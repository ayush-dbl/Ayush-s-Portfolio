import * as schema from "@shared/schema";

if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL must be set. Did you forget to provision a database?",
  );
}

let db: any;
let pool: any = undefined;

if (process.env.DATABASE_URL.startsWith("sqlite:")) {
  const DatabaseMod = await import("better-sqlite3");
  const Database = (DatabaseMod && ((DatabaseMod as any).default ?? DatabaseMod)) as any;
  const drizzleSqliteMod = await import("drizzle-orm/better-sqlite3");
  const drizzleSqlite = (drizzleSqliteMod && (((drizzleSqliteMod as any).drizzle as any) ?? (drizzleSqliteMod as any).default ?? drizzleSqliteMod)) as any;

  const dbFile = process.env.DATABASE_URL.replace(/^sqlite:/, "") || ":memory:";
  const sqlite = new Database(dbFile);
  db = drizzleSqlite(sqlite, { schema });
} else {
  const pg = await import("pg");
  const drizzlePgMod = await import("drizzle-orm/node-postgres");
  const drizzlePg = (drizzlePgMod && (((drizzlePgMod as any).drizzle as any) ?? (drizzlePgMod as any).default ?? drizzlePgMod)) as any;
  const { Pool } = pg as any;
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
  db = drizzlePg(pool, { schema });
}

export { pool, db };
