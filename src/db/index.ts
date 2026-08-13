import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool } from 'pg';
import * as schema from './schema';

let pool: Pool;

const dbUrl = process.env.DATABASE_URL;

if (dbUrl) {
  const isExternalDb = dbUrl.includes('supabase') || dbUrl.includes('neon.tech') || dbUrl.includes('render.com') || dbUrl.includes('supabase.co');
  pool = new Pool({
    connectionString: dbUrl,
    ssl: isExternalDb ? { rejectUnauthorized: false } : undefined,
  });
} else {
  pool = new Pool({
    user: process.env.SQL_USER,
    password: process.env.SQL_PASSWORD,
    host: process.env.SQL_HOST,
    database: process.env.SQL_DB_NAME,
  });
}

export const db = drizzle(pool, { schema });
