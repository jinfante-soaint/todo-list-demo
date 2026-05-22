import 'dotenv/config';
import { Pool, type PoolConfig } from 'pg';

let pool: Pool | undefined;

export function getDatabaseConfig(): PoolConfig {
  if (process.env.DATABASE_URL) {
    return { connectionString: process.env.DATABASE_URL };
  }

  const host = process.env.DATABASE_HOST;
  const user = process.env.DATABASE_USERNAME;
  const password = process.env.DATABASE_PASSWORD;

  if (!host || !user || !password) {
    throw new Error('DATABASE_URL or DATABASE_HOST, DATABASE_USERNAME, and DATABASE_PASSWORD are required');
  }

  return {
    host,
    port: Number(process.env.DATABASE_PORT ?? 5432),
    user,
    password,
    database: process.env.DATABASE_NAME ?? 'postgres',
  };
}

export function getPool(): Pool {
  if (!pool) {
    pool = new Pool(getDatabaseConfig());
  }

  return pool;
}

export function setPool(nextPool: Pool | undefined): void {
  pool = nextPool;
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = undefined;
  }
}
