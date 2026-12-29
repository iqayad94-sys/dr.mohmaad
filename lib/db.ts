import { Pool } from "pg";

const globalForDb = globalThis as unknown as { drMohmaadPool?: Pool };

export const db =
  globalForDb.drMohmaadPool ??
  new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 20,
    idleTimeoutMillis: 30000,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.drMohmaadPool = db;
}
