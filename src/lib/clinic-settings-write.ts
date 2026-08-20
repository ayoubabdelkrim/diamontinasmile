"use server";

import { WEEKDAY_NAMES } from "@/lib/booking";
import { createClient } from "@/lib/supabase/server";

/**
 * Admin write path for the singleton clinic configuration.
 *
 * Runs on the cookie-aware SSR client as the signed-in admin — no service-role
 * key, no secret key, no database password, no hardcoded credentials. The
 * database still has the final say through RLS; this action is the first gate,
 * not the only one.
 *
 * Validation here is deliberately strict and rejects. That differs from the
 * read path in `clinic-settings.ts`, which is lenient and repairs, because a
 * bad stored row must never break the public site whereas a bad submission
 * must never be stored in the first place.
 */

const TABLE = "clinic_settings";
const SINGLETON_ID = 1;

const ALLOWED_SLOT_MINUTES = [30, 60, 90, 120];
const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

export type SaveClinicSettingsResult =
  | { status: "success" }
  | { status: "unauthorized" }
  | { status: "validation_error"; issues: string[] }
  | { status: "database_error" };

export interface ClinicSettingsInput {
  week: unknown;
  slotMinutes: number;
  capacity: number;
  horizonDays: number;
}

/* ------------------------------------------------------------- validation */

interface ValidPeriod {
  start: string;
  end: string;
}

interface ValidDay {
  enabled: boolean;
  periods: ValidPeriod[];
}

type ValidWeek = Record<string, ValidDay>;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":");
  return Number(hours) * 60 + Number(minutes);
}

function validateDay(
  name: string,
  value: unknown,
  slotMinutes: number,
  issues: string[],
): ValidDay | null {
  if (!isRecord(value)) {
    issues.push(`${name} : configuration invalide.`);
    return null;
  }

  if (typeof value.enabled !== "boolean") {
    issues.push(`${name} : « enabled » doit être un booléen.`);
    return null;
  }

  if (!Array.isArray(value.periods)) {
    issues.push(`${name} : « periods » doit être une liste.`);
    return null;
  }

  const periods: ValidPeriod[] = [];
  let previousEnd = -1;

  for (const [index, raw] of value.periods.entries()) {
    const position = `${name}, période ${index + 1}`;

    if (!isRecord(raw)) {
      issues.push(`${position} : format invalide.`);
      return null;
    }

    const { start, end } = raw;

    if (typeof start !== "string" || typeof end !== "string") {
      issues.push(`${position} : « start » et « end » sont obligatoires.`);
      return null;
    }

    if (!TIME_PATTERN.test(start) || !TIME_PATTERN.test(end)) {
      issues.push(`${position} : les heures doivent être au format HH:MM.`);
      return null;
    }

    const startMinutes = toMinutes(start);
    const endMinutes = toMinutes(end);

    if (startMinutes >= endMinutes) {
      issues.push(`${position} : l’heure de fin doit suivre l’heure de début.`);
      return null;
    }

    if (endMinutes - startMinutes < slotMinutes) {
      issues.push(
        `${position} : la période doit durer au moins ${slotMinutes} minutes.`,
      );
      return null;
    }

    /* Ascending order and non-overlap are the same check: each period must
       start at or after the previous one ended. */
    if (startMinutes < previousEnd) {
      issues.push(`${position} : les périodes se chevauchent ou sont mal ordonnées.`);
      return null;
    }

    previousEnd = endMinutes;
    periods.push({ start, end });
  }

  return { enabled: value.enabled, periods };
}

function validateWeek(
  value: unknown,
  slotMinutes: number,
  issues: string[],
): ValidWeek | null {
  if (!isRecord(value)) {
    issues.push("La configuration hebdomadaire est invalide.");
    return null;
  }

  const keys = Object.keys(value);
  const missing = WEEKDAY_NAMES.filter((name) => !keys.includes(name));
  const unexpected = keys.filter(
    (key) => !(WEEKDAY_NAMES as readonly string[]).includes(key),
  );

  if (missing.length > 0) {
    issues.push(`Jours manquants : ${missing.join(", ")}.`);
  }
  if (unexpected.length > 0) {
    issues.push(`Clés inattendues : ${unexpected.join(", ")}.`);
  }
  if (missing.length > 0 || unexpected.length > 0) return null;

  const week: ValidWeek = {};
  for (const name of WEEKDAY_NAMES) {
    const day = validateDay(name, value[name], slotMinutes, issues);
    if (!day) return null;
    week[name] = day;
  }

  return week;
}

/* ------------------------------------------------------------------ write */

/**
 * Validates then writes the singleton row. Updates only the four configuration
 * columns plus `updated_at`; `id` is a filter, never a value, so the singleton
 * cannot be renumbered or duplicated.
 */
export async function saveClinicSettings(
  input: ClinicSettingsInput,
): Promise<SaveClinicSettingsResult> {
  const issues: string[] = [];

  const slotMinutes = input?.slotMinutes;
  const capacity = input?.capacity;
  const horizonDays = input?.horizonDays;

  if (typeof slotMinutes !== "number" || !ALLOWED_SLOT_MINUTES.includes(slotMinutes)) {
    issues.push("La durée doit être 30, 60, 90 ou 120 minutes.");
  }

  if (typeof capacity !== "number" || !Number.isInteger(capacity) || capacity < 1) {
    issues.push("La capacité doit être un entier supérieur ou égal à 1.");
  }

  if (
    typeof horizonDays !== "number" ||
    !Number.isInteger(horizonDays) ||
    horizonDays < 1 ||
    horizonDays > 90
  ) {
    issues.push("L’horizon de réservation doit être un entier entre 1 et 90.");
  }

  /* The week is validated against the duration, so bail out first if the
     duration itself is unusable. */
  if (issues.length > 0) return { status: "validation_error", issues };

  const week = validateWeek(input?.week, slotMinutes, issues);
  if (!week) return { status: "validation_error", issues };

  try {
    const supabase = await createClient();

    /* getUser revalidates the token with Supabase. Do not swap this for
       getSession, which trusts whatever is in the cookie. */
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return { status: "unauthorized" };

    const { data, error } = await supabase
      .from(TABLE)
      .update({
        week,
        slot_minutes: slotMinutes,
        capacity,
        horizon_days: horizonDays,
        updated_at: new Date().toISOString(),
      })
      .eq("id", SINGLETON_ID)
      .select("id");

    if (error) {
      /* Never surfaced to the UI — the caller gets an opaque status. */
      console.error("[clinic-settings] save failed:", error.message);
      return { status: "database_error" };
    }

    if (!data || data.length === 0) {
      console.error("[clinic-settings] save matched no row with id = 1.");
      return { status: "database_error" };
    }

    return { status: "success" };
  } catch (caught) {
    console.error("[clinic-settings] unexpected failure saving:", caught);
    return { status: "database_error" };
  }
}
