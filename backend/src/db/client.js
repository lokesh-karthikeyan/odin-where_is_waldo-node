import 'dotenv/config';
import pkg from 'pg';
const { Pool } = pkg;
import { drizzle } from "drizzle-orm/node-postgres";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

const db = drizzle(pool);

const closeConnection = () => pool.end();

export {
  db,
  closeConnection,
}
