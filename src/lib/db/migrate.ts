import { readFile } from "node:fs/promises";
import { Pool } from "@neondatabase/serverless";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("DATABASE_URL is required to migrate.");
const pool = new Pool({ connectionString: url });
try {
  const migration = await readFile(new URL("../../../drizzle/0000_initial.sql", import.meta.url), "utf8");
  await pool.query("BEGIN");
  try { await pool.query(migration); await pool.query("COMMIT"); }
  catch (error) { await pool.query("ROLLBACK"); throw error; }
} finally { await pool.end(); }
