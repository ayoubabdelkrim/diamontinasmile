import { fr } from "@/i18n/dictionaries/fr";
import { createClient } from "@/lib/supabase/server";

/**
 * Read-only appointment access for the admin dashboard.
 *
 * Uses the cookie-aware SSR client on purpose: the query runs as the signed-in
 * admin (`authenticated`), so the database decides what is visible. No
 * service-role key is involved, and nothing here writes.
 */

export type AppointmentStatus = "pending" | "confirmed" | "rejected";

export interface AdminAppointment {
  /** Primary key, used to target status updates. */
  id: string | number;
  fullName: string;
  phone: string;
  /** Language-neutral `category:item` id as stored by the booking form. */
  service: string;
  /** `YYYY-MM-DD`. */
  date: string;
  /** `HH:MM`. */
  time: string;
  status: AppointmentStatus;
}

export type AdminAppointmentsResult =
  | { ok: true; appointments: AdminAppointment[] }
  | { ok: false; reason: "permission" | "error" };

const STATUSES: AppointmentStatus[] = ["pending", "confirmed", "rejected"];

function toStatus(value: unknown): AppointmentStatus {
  return STATUSES.includes(value as AppointmentStatus)
    ? (value as AppointmentStatus)
    : "pending";
}

/** Maps the stored service id back to its French label for display. */
export function serviceLabel(serviceId: string): string {
  for (const category of fr.services.categories) {
    for (const item of category.items) {
      if (`${category.id}:${item.id}` === serviceId) {
        return `${item.name} — ${category.name}`;
      }
    }
  }
  return serviceId;
}

export async function listAppointments(): Promise<AdminAppointmentsResult> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("appointments")
      .select("id, full_name, phone, service, appointment_date, appointment_time, status")
      /* Chronological: earliest day first, then earliest time within it, so
         the list reads like a schedule rather than a feed of records. */
      .order("appointment_date", { ascending: true })
      .order("appointment_time", { ascending: true });

    if (error) {
      console.error("[admin] failed to load appointments:", error.message);
      /* 42501 is a missing grant for the `authenticated` role. */
      return { ok: false, reason: error.code === "42501" ? "permission" : "error" };
    }

    const appointments = (data ?? []).map((row) => ({
      id: row.id as string | number,
      fullName: String(row.full_name ?? ""),
      phone: String(row.phone ?? ""),
      service: String(row.service ?? ""),
      date: String(row.appointment_date ?? ""),
      time: String(row.appointment_time ?? "").slice(0, 5),
      status: toStatus(row.status),
    }));

    return { ok: true, appointments };
  } catch (caught) {
    console.error("[admin] unexpected failure loading appointments:", caught);
    return { ok: false, reason: "error" };
  }
}
