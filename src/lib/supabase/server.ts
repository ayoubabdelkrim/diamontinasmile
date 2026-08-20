import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { requireSupabaseEnv } from "./env";

/**
 * Server Supabase client for server components, route handlers and server
 * actions. Reading cookies here opts the route into dynamic rendering, which
 * is what makes a real server-side auth check possible.
 */
export async function createClient() {
  const { url, key } = requireSupabaseEnv();
  const cookieStore = await cookies();

  return createServerClient(url, key, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          /* Called from a server component, where cookies are read-only.
             The middleware refreshes the session instead, so this is safe
             to ignore. */
        }
      },
    },
  });
}
