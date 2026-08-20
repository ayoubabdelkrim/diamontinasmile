import { redirect } from "next/navigation";
import { AdminDashboardShell } from "@/components/admin/admin-dashboard-shell";
import { AppointmentsTable } from "@/components/admin/appointments-table";
import { AppointmentsTabs } from "@/components/admin/appointments-tabs";
import { ADMIN_LOGIN_PATH } from "@/lib/admin-routes";
import { listAppointments } from "@/lib/admin-appointments";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { createClient } from "@/lib/supabase/server";

/* Never prerender the dashboard: it is decided per request, from the cookie. */
export const dynamic = "force-dynamic";

/**
 * The middleware already blocks unauthenticated requests; the `getUser()`
 * check below is defence in depth, so the page cannot render protected data
 * even if the matcher is ever changed.
 */
export default async function AdminDashboardPage() {
  if (!isSupabaseConfigured) redirect(ADMIN_LOGIN_PATH);

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect(ADMIN_LOGIN_PATH);

  const result = await listAppointments();

  /* One query, split three ways — no extra Supabase requests. */
  const byStatus = result.ok
    ? {
        pending: result.appointments.filter((item) => item.status === "pending"),
        confirmed: result.appointments.filter((item) => item.status === "confirmed"),
        rejected: result.appointments.filter((item) => item.status === "rejected"),
      }
    : { pending: [], confirmed: [], rejected: [] };

  return (
    <AdminDashboardShell email={user.email ?? ""}>
      <section>
        <h1 className="text-h2 text-on-dark">Rendez-vous</h1>

        <div className="mt-8">
          {result.ok ? (
            <AppointmentsTabs
              counts={{
                pending: byStatus.pending.length,
                confirmed: byStatus.confirmed.length,
                rejected: byStatus.rejected.length,
              }}
              panels={{
                pending: <AppointmentsTable appointments={byStatus.pending} />,
                confirmed: <AppointmentsTable appointments={byStatus.confirmed} />,
                rejected: <AppointmentsTable appointments={byStatus.rejected} />,
              }}
            />
          ) : (
            <div className="rounded-lg border border-blush-500/40 bg-blush-500/8 p-6">
              <p className="font-display text-h4 text-on-dark">
                Impossible de charger les rendez-vous.
              </p>
              <p className="mt-2 max-w-[60ch] text-sm text-on-dark-muted">
                {result.reason === "permission"
                  ? "La base de données a refusé la lecture de la table des rendez-vous pour ce compte."
                  : "Une erreur est survenue lors de la communication avec la base de données. Veuillez réessayer."}
              </p>
            </div>
          )}
        </div>
      </section>

    </AdminDashboardShell>
  );
}
