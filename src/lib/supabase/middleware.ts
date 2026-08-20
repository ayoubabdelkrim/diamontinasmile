import { NextResponse, type NextRequest } from "next/server";
import { createServerClient } from "@supabase/ssr";
import { getSupabaseEnv } from "./env";
import { ADMIN_DASHBOARD_PATH, ADMIN_LOGIN_PATH } from "@/lib/admin-routes";

/**
 * Refreshes the Supabase auth cookie and gates the admin area.
 *
 * This is the real protection: it runs before the page does, so an
 * unauthenticated visitor never receives dashboard markup. The dashboard also
 * re-checks on the server as defence in depth.
 */
export async function updateAdminSession(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isDashboard = pathname.startsWith(ADMIN_DASHBOARD_PATH);
  const isLogin = pathname === ADMIN_LOGIN_PATH;

  const env = getSupabaseEnv();

  /* Fail closed: with no Supabase configuration there is no way to establish
     a session, so the dashboard stays shut and the login page explains why. */
  if (!env) {
    if (isDashboard) {
      return NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url));
    }
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(env.url, env.key, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        for (const { name, value } of cookiesToSet) {
          request.cookies.set(name, value);
        }
        response = NextResponse.next({ request });
        for (const { name, value, options } of cookiesToSet) {
          response.cookies.set(name, value, options);
        }
      },
    },
  });

  /* getUser revalidates the token with Supabase. Do not swap this for
     getSession, which trusts whatever is in the cookie. */
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (isDashboard && !user) {
    return NextResponse.redirect(new URL(ADMIN_LOGIN_PATH, request.url));
  }

  if (isLogin && user) {
    return NextResponse.redirect(new URL(ADMIN_DASHBOARD_PATH, request.url));
  }

  return response;
}
