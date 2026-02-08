// Seed local sqlite database (dev.db) without starting the HTTP server
process.env.DATABASE_URL = process.env.DATABASE_URL ?? "sqlite:./dev.db";

import { storage } from "../server/storage";
import { pool } from "../server/db";

(async () => {
  try {
    console.log("Seeding database:", process.env.DATABASE_URL);
    await storage.seedData();
    console.log("Seeding complete.");
  } catch (err) {
    console.error("Seeding failed:", err);
    process.exitCode = 1;
  } finally {
    try {
      if (pool && typeof pool.end === "function") await pool.end();
    } catch (_) {}
  }
})();
