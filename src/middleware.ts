import type { NextRequest } from "next/server";
import { updateAdminSession } from "@/lib/supabase/middleware";

export async function middleware(request: NextRequest) {
  return updateAdminSession(request);
}

export const config = {
  /* Scoped to the admin area only — the public site never touches middleware. */
  matcher: ["/admin/:path*"],
};
