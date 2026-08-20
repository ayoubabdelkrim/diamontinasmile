import { AppointmentActions } from "@/components/admin/appointment-actions";
import {
  serviceLabel,
  type AdminAppointment,
  type AppointmentStatus,
} from "@/lib/admin-appointments";
import { cn } from "@/lib/utils";

const statusLabels: Record<AppointmentStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmé",
  rejected: "Refusé",
};

/* Built from the existing palette — gold for waiting, ivory for settled,
   blush for negative, matching how those tones are used elsewhere. */
const statusStyles: Record<AppointmentStatus, string> = {
  pending: "border-gold-400/45 bg-gold-500/12 text-gold-300",
  confirmed: "border-ivory-100/35 bg-ivory-100/12 text-ivory-100",
  rejected: "border-blush-500/45 bg-blush-500/12 text-blush-300",
};

function StatusBadge({ status }: { status: AppointmentStatus }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-pill border px-3 py-1 text-2xs font-medium uppercase",
        statusStyles[status],
      )}
    >
      <span aria-hidden className="h-1.5 w-1.5 rounded-pill bg-current" />
      {statusLabels[status]}
    </span>
  );
}

const dateFormat = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
  year: "numeric",
});

function formatDate(value: string) {
  const parsed = new Date(`${value}T00:00:00`);
  return Number.isNaN(parsed.getTime()) ? value : dateFormat.format(parsed);
}

export function AppointmentsTable({
  appointments,
}: {
  appointments: AdminAppointment[];
}) {
  if (appointments.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-line-dark p-8 text-center">
        <p className="text-sm text-on-dark-muted">
          Aucun rendez-vous pour le moment.
        </p>
      </div>
    );
  }

  return (
    <div className="flex min-w-0 flex-col gap-4">
      {/* ------------------------------------------------ mobile: stacked */}
      <ul className="flex flex-col gap-3 md:hidden">
        {appointments.map((item) => (
          <li
            key={item.id}
            className="rounded-md border border-line-dark bg-charcoal-800 p-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-display text-h4 text-on-dark">{item.fullName}</p>
                <a
                  href={`tel:${item.phone.replace(/\s/g, "")}`}
                  dir="ltr"
                  className="mt-1 inline-flex min-h-11 items-center text-sm text-gold-300"
                >
                  {item.phone}
                </a>
              </div>
              <StatusBadge status={item.status} />
            </div>

            <dl className="mt-4 flex flex-col gap-2 border-t border-line-dark pt-3">
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-2xs uppercase text-charcoal-400">
                  Service
                </dt>
                <dd className="text-sm text-on-dark-muted">
                  {serviceLabel(item.service)}
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-2xs uppercase text-charcoal-400">
                  Date
                </dt>
                <dd className="text-sm text-on-dark-muted">{formatDate(item.date)}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-20 shrink-0 text-2xs uppercase text-charcoal-400">
                  Heure
                </dt>
                <dd className="text-sm text-on-dark-muted">{item.time}</dd>
              </div>
            </dl>

            <div className="mt-4 border-t border-line-dark pt-3">
              <AppointmentActions id={item.id} status={item.status} />
            </div>
          </li>
        ))}
      </ul>

      {/* ----------------------------------------------- desktop: table */}
      <div className="hidden overflow-x-auto rounded-lg border border-line-dark md:block">
        <table className="w-full min-w-[52rem] border-collapse text-start">
          <thead>
            <tr className="bg-charcoal-800">
              {[
                "Patient",
                "Téléphone",
                "Service",
                "Date",
                "Heure",
                "Statut",
                "Actions",
              ].map(
                (heading) => (
                  <th
                    key={heading}
                    scope="col"
                    className="px-4 py-3 text-start text-2xs font-medium uppercase tracking-[0.12em] text-charcoal-400"
                  >
                    {heading}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {appointments.map((item) => (
              <tr
                key={item.id}
                className="border-t border-line-dark align-middle"
              >
                <td className="px-4 py-4 text-sm text-on-dark">{item.fullName}</td>
                <td className="px-4 py-4 text-sm">
                  <a
                    href={`tel:${item.phone.replace(/\s/g, "")}`}
                    dir="ltr"
                    className="text-gold-300"
                  >
                    {item.phone}
                  </a>
                </td>
                <td className="px-4 py-4 text-sm text-on-dark-muted">
                  {serviceLabel(item.service)}
                </td>
                <td className="px-4 py-4 text-sm text-on-dark-muted">
                  {formatDate(item.date)}
                </td>
                <td className="px-4 py-4 text-sm text-on-dark-muted">{item.time}</td>
                <td className="px-4 py-4">
                  <StatusBadge status={item.status} />
                </td>
                <td className="px-4 py-4">
                  <AppointmentActions id={item.id} status={item.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
