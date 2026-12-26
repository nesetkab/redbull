// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
  namespace App {
    // interface Error {}
    interface Locals { userId: string; db: () => import('$lib/server/db').Db }
    // interface PageData {}
    // interface PageState {}
    interface Platform { ctx: { waitUntil(promise: Promise<unknown>): void } }
  }
}

export { };
