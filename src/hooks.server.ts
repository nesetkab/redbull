import type { Handle } from '@sveltejs/kit'
import { connect } from '$lib/server/db';

export const handle: Handle = async ({ event, resolve }) => {
  const id = event.cookies.get('uid') ?? crypto.randomUUID();
  event.cookies.set('uid', id, { path: '/', maxAge: 60 * 60 * 24 * 365 });
  event.locals.userId = id;

  let conn: ReturnType<typeof connect> | undefined;
  event.locals.db = () => (conn ??= connect()).db;

  try {
    return await resolve(event);
  } finally {
    if (conn) {
      const closing = conn.close().catch(() => {});
      event.platform?.ctx?.waitUntil(closing);
    }
  }
};
