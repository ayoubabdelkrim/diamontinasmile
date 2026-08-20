import { redirect } from "next/navigation";
import { AdminLoginForm } from "@/components/admin/admin-login-form";
import { AdminMark } from "@/components/admin/admin-mark";
import { ADMIN_DASHBOARD_PATH } from "@/lib/admin-routes";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

/* Reading the auth cookie makes this route dynamic, which is required for the
   already-signed-in redirect to be decided on the server. */
export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (isSupabaseConfigured) {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (user) redirect(ADMIN_DASHBOARD_PATH);
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-[26rem]">
        <div className="flex flex-col items-center gap-6">
          <AdminMark />
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="text-2xs font-medium uppercase tracking-[0.28em] text-gold-400">
              Espace administrateur
            </span>
            <p className="text-sm text-on-dark-muted">
              Connectez-vous pour accéder à votre tableau de bord.
            </p>
          </div>
        </div>

        <div className="mt-9 rounded-lg border border-line-dark bg-charcoal-800 p-6 sm:p-8">
          {isSupabaseConfigured ? (
            <AdminLoginForm />
          ) : (
            <div className="flex flex-col gap-3 text-center">
              <p className="font-display text-h4 text-on-dark">
                Configuration requise
              </p>
              <p className="text-sm leading-relaxed text-on-dark-muted">
                L’authentification n’est pas encore configurée. Renseignez
                <code className="mx-1 rounded-xs bg-charcoal-900 px-1.5 py-0.5 text-xs tracking-normal text-gold-300">
                  NEXT_PUBLIC_SUPABASE_URL
                </code>
                et
                <code className="mx-1 rounded-xs bg-charcoal-900 px-1.5 py-0.5 text-xs tracking-normal text-gold-300">
                  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
                </code>
                dans <span className="text-on-dark">.env.local</span>, puis
                redémarrez le serveur.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
