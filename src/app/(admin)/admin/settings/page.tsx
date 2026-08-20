import { redirect } from "next/navigation";
import { AdminDashboardShell } from "@/components/admin/admin-dashboard-shell";
import { ClinicSettingsForm } from "@/components/admin/clinic-settings-form";
import { ADMIN_LOGIN_PATH } from "@/lib/admin-routes";
import { getClinicSettings } from "@/lib/clinic-settings";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

/* Decided per request, from the cookie — never prerendered. */
export const dynamic = "force-dynamic";

/**
 * Clinic configuration. The middleware already blocks unauthenticated
 * requests; the `getUser()` check below is defence in depth, and
 * `saveClinicSettings` re-checks again before writing.
 *
 * Nothing on this page reads or writes appointments.
 */
export default async function AdminSettingsPage() {
  if (!isSupabaseConfigured) redirect(ADMIN_LOGIN_PATH);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect(ADMIN_LOGIN_PATH);

  /* The existing read layer — no second clinic_settings reader. */
  const settings = await getClinicSettings();

  return (
    <AdminDashboardShell email={user.email ?? ""}>
      <section>
        <h1 className="text-h2 text-on-dark">Paramètres de la clinique</h1>
        <p className="mt-3 max-w-[60ch] text-sm text-on-dark-muted">
          Ces réglages définissent les créneaux proposés sur le site public. Les
          rendez-vous déjà enregistrés ne sont jamais modifiés.
        </p>

        {settings.source === "fallback" ? (
          <p className="mt-4 rounded-md border border-blush-500/45 bg-blush-500/12 p-4 text-sm text-blush-300">
            La configuration n’a pas pu être lue depuis la base de données. Les
            valeurs affichées sont celles de secours.
          </p>
        ) : null}

        <div className="mt-8">
          <ClinicSettingsForm settings={settings} />
        </div>
      </section>
    </AdminDashboardShell>
  );
}
