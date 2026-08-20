"use server";

import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { scheduleForDay } from "@/lib/booking";
import { getClinicSettings } from "@/lib/clinic-settings";
import { isSupabaseConfigured, requireSupabaseEnv } from "@/lib/supabase/env";

/**
 * Booking writes run on the server, never from the browser: the visitor never
 * receives a query client for the appointments table, and the availability
 * check happens where it cannot be skipped.
 *
 * The table and its columns are owned by the database — this module does not
 * create or alter anything. Columns used: full_name, phone, service,
 * appointment_date, appointment_time, status.
 */

const TABLE = "appointments";

/**
 * A booking is a public operation and must always run as the `anon` role.
 *
 * The cookie-aware server client would forward whatever session the browser
 * happens to hold — so an admin signed into /admin and then using the public
 * form would query as `authenticated`, which has no grant on this table, and
 * the availability check would fail with `42501 permission denied`.
 *
 * This client is built from the URL and publishable key alone: no cookies are
 * read or forwarded, and no session is persisted or refreshed.
 */
function createPublicClient() {
  const { url, key } = requireSupabaseEnv();

  return createSupabaseClient(url, key, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
      detectSessionInUrl: false,
    },
  });
}

export type AppointmentSubmitResult =
  | { status: "created" }
  /** The slot has since been confirmed for someone else. */
  | { status: "slot-taken" }
  | { status: "invalid" }
  | { status: "error" };

export interface AppointmentInput {
  name: string;
  phone: string;
  /** Language-neutral `category:item` id from the services dictionary. */
  serviceId: string;
  /** `YYYY-MM-DD`. */
  date: string;
  /** `HH:MM`. */
  time: string;
}

const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIME_PATTERN = /^\d{2}:\d{2}$/;

function countDigits(value: string) {
  return (value.match(/\d/g) ?? []).length;
}

/**
 * Server-side revalidation — never trust what the client posted. Slots are
 * derived from the same clinic configuration and the same pure generator the
 * booking grid uses, so the two cannot disagree.
 */
async function validate(input: AppointmentInput): Promise<boolean> {
  if (!input.name.trim() || input.name.trim().length > 120) return false;
  if (!input.phone.trim() || countDigits(input.phone) < 6) return false;
  if (!input.serviceId.trim() || input.serviceId.length > 120) return false;
  if (!DATE_PATTERN.test(input.date) || !TIME_PATTERN.test(input.time)) return false;

  /* The requested time must be a real slot on that weekday, so an arbitrary
     value cannot be written into the table. */
  const parsed = new Date(`${input.date}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;

  const settings = await getClinicSettings();
  const schedule = scheduleForDay(settings, parsed.getDay());
  if (schedule.closed || !schedule.slots.includes(input.time)) return false;

  /* No bookings in the past. */
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  if (parsed < today) return false;

  return true;
}

/**
 * The times already held by a *confirmed* appointment on the given day, so the
 * slot grid can show them as unavailable before the visitor fills in the form.
 *
 * Only `appointment_time` and `status` are read — never a patient's name,
 * phone or service. That is also all the public RLS policy exposes.
 *
 * Pending and rejected appointments deliberately do not block a slot: only a
 * confirmed one does.
 *
 * On failure this returns an empty list rather than throwing. The grid then
 * shows every slot, and `createAppointmentRequest` still refuses a taken slot
 * at submit time — that check remains the authoritative one.
 */
export async function getConfirmedTimes(date: string): Promise<string[]> {
  if (!isSupabaseConfigured || !DATE_PATTERN.test(date)) return [];

  try {
    const supabase = createPublicClient();

    const { data, error } = await supabase
      .from(TABLE)
      .select("appointment_time, status")
      .eq("appointment_date", date)
      .eq("status", "confirmed");

    if (error) {
      console.error("[booking] failed to read confirmed times:", error.message);
      return [];
    }

    /* Postgres returns `time` as `HH:MM:SS`; the schedule uses `HH:MM`. */
    return (data ?? []).map((row) => String(row.appointment_time ?? "").slice(0, 5));
  } catch (caught) {
    console.error("[booking] unexpected failure reading confirmed times:", caught);
    return [];
  }
}

export async function createAppointmentRequest(
  input: AppointmentInput,
): Promise<AppointmentSubmitResult> {
  if (!isSupabaseConfigured) {
    console.error("[booking] Supabase is not configured.");
    return { status: "error" };
  }

  if (!(await validate(input))) return { status: "invalid" };

  try {
    const supabase = createPublicClient();

    /* 1. A confirmed appointment on this slot blocks the request. Only the
       date, time and status are read — never another patient's details. */
    const { data: clash, error: checkError } = await supabase
      .from(TABLE)
      .select("appointment_date")
      .eq("appointment_date", input.date)
      .eq("appointment_time", input.time)
      .eq("status", "confirmed")
      .limit(1);

    if (checkError) {
      /* Fail closed. Double-booking a confirmed clinical appointment is worse
         than asking the visitor to try again. */
      console.error("[booking] availability check failed:", checkError.message);
      return { status: "error" };
    }

    if (clash && clash.length > 0) return { status: "slot-taken" };

    /* 2. Record the request. Status is always `pending`; the clinic confirms
       or rejects it later from the admin area. */
    const { error: insertError } = await supabase.from(TABLE).insert({
      full_name: input.name.trim(),
      phone: input.phone.trim(),
      service: input.serviceId,
      appointment_date: input.date,
      appointment_time: input.time,
      status: "pending",
    });

    if (insertError) {
      /* A unique constraint on (date, time) losing a race means the slot went
         while this request was in flight. */
      if (insertError.code === "23505") return { status: "slot-taken" };

      console.error("[booking] insert failed:", insertError.message);
      return { status: "error" };
    }

    return { status: "created" };
  } catch (caught) {
    console.error("[booking] unexpected failure:", caught);
    return { status: "error" };
  }
}
