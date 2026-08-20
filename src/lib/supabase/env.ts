/**
 * Supabase environment configuration.
 *
 * Both values are public by design: the URL and the publishable (anon) key are
 * meant to reach the browser and are protected by row-level security. The
 * service-role / secret key must NEVER appear here or in any `NEXT_PUBLIC_*`
 * variable — anything with that prefix is inlined into the client bundle.
 *
 * `process.env.NEXT_PUBLIC_*` must be referenced as full literals so Next can
 * statically replace them at build time; do not rewrite these as dynamic
 * lookups.
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

/* Newer Supabase projects label this the "publishable key"; older ones call it
   the "anon key". Accept either name so the project works with both. */
const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** False until `.env.local` is filled in. Everything fails closed when false. */
export const isSupabaseConfigured = Boolean(url && key);

export interface SupabaseEnv {
  url: string;
  key: string;
}

export function getSupabaseEnv(): SupabaseEnv | null {
  if (!url || !key) return null;
  return { url, key };
}

/** For call sites that cannot proceed without configuration. */
export function requireSupabaseEnv(): SupabaseEnv {
  const env = getSupabaseEnv();
  if (!env) {
    throw new Error(
      "Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and " +
        "NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY in .env.local, then restart the dev server.",
    );
  }
  return env;
}
