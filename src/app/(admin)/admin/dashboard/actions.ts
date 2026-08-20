"use server";

import { revalidatePath } from "next/cache";
import { ADMIN_DASHBOARD_PATH } from "@/lib/admin-routes";
import { createClient } from "@/lib/supabase/server";

/**
 * Admin status transitions. Confirm and reject are the only writes the admin
 * area performs, and they touch the `status` column and nothing else — the
 * grant is column-scoped, so a patient's name, phone, service, date or time
 * cannot be altered from here even by mistake.
 *
 * Runs on the authenticated SSR client; no service-role key is involved.
 */

export type StatusActionResult =
  | { ok: true }
  /** Another appointment already holds this confirmed slot (unique index). */
  | { ok: false; reason: "slot-taken" }
  /** The row was already confirmed or rejected by someone else. */
  | { ok: false; reason: "not-pending" }
  | { ok: false; reason: "unauthorized" }
  | { ok: false; reason: "error" };

async function setStatus(
  id: string | number,
  next: "confirmed" | "rejected",
): Promise<StatusActionResult> {
  if (id === null || id === undefined || id === "") {
    return { ok: false, reason: "error" };
  }

  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { ok: false, reason: "unauthorized" };

    const { data, error } = await supabase
      .from("appointments")
      .update({ status: next })
      .eq("id", id)
      /* Only a pending appointment may transition. A row that is already
         confirmed or rejected simply will not match, so it cannot be
         overwritten — this is the guard, not a UI-only restriction. */
      .eq("status", "pending")
      .select("appointment_date");

    if (error) {
      /* The partial unique index on confirmed (date, time) is the final
         protection against double-booking. Respect it rather than working
         around it. */
      if (error.code === "23505") return { ok: false, reason: "slot-taken" };

      console.error(`[admin] failed to set status to ${next}:`, error.message);
      return { ok: false, reason: "error" };
    }

    if (!data || data.length === 0) return { ok: false, reason: "not-pending" };

    revalidatePath(ADMIN_DASHBOARD_PATH);
    return { ok: true };
  } catch (caught) {
    console.error(`[admin] unexpected failure setting status to ${next}:`, caught);
    return { ok: false, reason: "error" };
  }
}

export async function confirmAppointment(
  id: string | number,
): Promise<StatusActionResult> {
  return setStatus(id, "confirmed");
}

export async function rejectAppointment(
  id: string | number,
): Promise<StatusActionResult> {
  return setStatus(id, "rejected");
}

export type DeleteActionResult =
  | { ok: true }
  /** Already gone — someone else removed it, or the id is stale. */
  | { ok: false; reason: "not-found" }
  | { ok: false; reason: "unauthorized" }
  | { ok: false; reason: "error" };

/**
 * Permanently removes a single appointment. Targeted by primary key, so
 * exactly one row can ever be affected, and no other row or field is touched.
 *
 * Runs on the authenticated SSR client; no service-role key is involved.
 */
export async function deleteAppointment(
  id: string | number,
): Promise<DeleteActionResult> {
  if (id === null || id === undefined || id === "") {
    return { ok: false, reason: "error" };
  }

  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { ok: false, reason: "unauthorized" };

    const { data, error } = await supabase
      .from("appointments")
      .delete()
      .eq("id", id)
      /* Returning the row tells us whether anything was actually removed. */
      .select("id");

    if (error) {
      console.error("[admin] failed to delete appointment:", error.message);
      return { ok: false, reason: "error" };
    }

    if (!data || data.length === 0) return { ok: false, reason: "not-found" };

    revalidatePath(ADMIN_DASHBOARD_PATH);
    return { ok: true };
  } catch (caught) {
    console.error("[admin] unexpected failure deleting appointment:", caught);
    return { ok: false, reason: "error" };
  }
}
