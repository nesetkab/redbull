import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import { env } from '$env/dynamic/private'
import * as schema from './schema'

// workers can't share a connection between requests, so make one per request
export function connect() {
  if (!env.DATABASE_URL) throw new Error('DATABASE_URL is not set');
  const client = postgres(env.DATABASE_URL, { max: 1 });
  return { db: drizzle(client, { schema }), close: () => client.end({ timeout: 5 }) };
}

export type Db = ReturnType<typeof connect>['db'];
