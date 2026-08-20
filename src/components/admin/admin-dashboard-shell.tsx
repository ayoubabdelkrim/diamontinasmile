"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ADMIN_DASHBOARD_PATH,
  ADMIN_LOGIN_PATH,
  ADMIN_SETTINGS_PATH,
} from "@/lib/admin-routes";
import { createClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: ADMIN_DASHBOARD_PATH, label: "Rendez-vous" },
  { href: ADMIN_SETTINGS_PATH, label: "Paramètres de la clinique" },
];

/** Chrome for the admin area: header, navigation, identity and sign-out. */
export function AdminDashboardShell({
  email,
  children,
}: {
  email: string;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [signingOut, setSigningOut] = useState(false);

  async function handleSignOut() {
    setSigningOut(true);
    try {
      const supabase = createClient();
      await supabase.auth.signOut();
      router.replace(ADMIN_LOGIN_PATH);
      router.refresh();
    } finally {
      setSigningOut(false);
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <header className="border-b border-line-dark bg-charcoal-800">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="flex items-center justify-between gap-4 py-4">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-lg text-on-dark">Diamontina</span>
              <span className="text-2xs font-medium uppercase tracking-[0.24em] text-gold-400">
                Admin
              </span>
            </div>

            <div className="flex items-center gap-4">
              {email ? (
                <span className="hidden text-xs tracking-normal text-on-dark-muted sm:inline">
                  {email}
                </span>
              ) : null}
              <button
                type="button"
                onClick={handleSignOut}
                disabled={signingOut}
                className="btn btn-secondary btn-sm min-h-11 border-on-dark-muted/50 text-on-dark hover:bg-ivory-100 hover:text-charcoal-900"
              >
                {signingOut ? "…" : "Déconnexion"}
              </button>
            </div>
          </div>

          {/* Scrolls rather than wrapping, so the header height is stable. */}
          <nav
            aria-label="Navigation administrateur"
            className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-3"
          >
            {NAV_ITEMS.map((item) => {
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-11 shrink-0 items-center rounded-pill border px-4 py-2.5 text-xs font-medium tracking-[0.06em] transition-colors duration-300",
                    active
                      ? "border-gold-400 bg-charcoal-900 text-on-dark"
                      : "border-transparent text-on-dark-muted hover:text-on-dark",
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-10 sm:px-8 sm:py-14">
        {children}
      </main>
    </div>
  );
}
