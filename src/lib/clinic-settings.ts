import { bookingConfig } from "@/data/booking-schedule";
import { WEEKDAY_NAMES, type WeekdayName } from "@/lib/booking";
import { createClient } from "@/lib/supabase/server";

/**
 * Read-only access to the singleton `public.clinic_settings` row.
 *
 * SERVER ONLY — this imports the SSR Supabase client, which reads cookies.
 * Do not import it from a client component.
 *
 * This is the single source of truth for the booking schedule. It never
 * throws: any failure falls back to the hardcoded configuration that mirrors
 * `src/data/booking-schedule.ts`, so the public site cannot be taken down by a
 * bad row, a missing row, or a database outage.
 */

export type { WeekdayName };
export { WEEKDAY_NAMES };

export interface ClinicPeriod {
  /** `HH:MM`, 24-hour. */
  start: string;
  /** `HH:MM`, 24-hour. Always later than `start`. */
  end: string;
}

export interface ClinicDayConfig {
  enabled: boolean;
  /** A break is the gap between two consecutive periods. */
  periods: ClinicPeriod[];
}

export type ClinicWeek = Record<WeekdayName, ClinicDayConfig>;

export interface ClinicSettings {
  slotMinutes: number;
  capacity: number;
  horizonDays: number;
  week: ClinicWeek;
  /** Where the values came from, so callers can surface a degraded state. */
  source: "database" | "fallback";
}

/* ---------------------------------------------------------------- fallback */

const FALLBACK_SLOT_MINUTES = 30;
const ALLOWED_SLOT_MINUTES = [30, 60, 90, 120];

const WEEKDAY_PERIODS: ClinicPeriod[] = [
  { start: "09:00", end: "12:00" },
  { start: "14:00", end: "18:00" },
];

/**
 * Mirrors the hardcoded schedule in `src/data/booking-schedule.ts`: Sunday
 * closed, every other day 09:00–12:00 and 14:00–18:00, which is exactly the
 * slot list that file declares. Written out rather than derived, because a
 * safety net should be verifiable at a glance.
 */
const FALLBACK_WEEK: ClinicWeek = {
  sunday: { enabled: false, periods: [] },
  monday: { enabled: true, periods: WEEKDAY_PERIODS },
  tuesday: { enabled: true, periods: WEEKDAY_PERIODS },
  wednesday: { enabled: true, periods: WEEKDAY_PERIODS },
  thursday: { enabled: true, periods: WEEKDAY_PERIODS },
  friday: { enabled: true, periods: WEEKDAY_PERIODS },
  saturday: { enabled: true, periods: WEEKDAY_PERIODS },
};

function fallbackSettings(): ClinicSettings {
  return {
    slotMinutes: FALLBACK_SLOT_MINUTES,
    capacity: bookingConfig.capacity,
    horizonDays: bookingConfig.horizonDays,
    week: FALLBACK_WEEK,
    source: "fallback",
  };
}

/* ------------------------------------------------------------ normalisation */

const TIME_PATTERN = /^([01]\d|2[0-3]):[0-5]\d$/;

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":");
  return Number(hours) * 60 + Number(minutes);
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Drops anything malformed rather than trusting the column's shape. */
function normalisePeriod(value: unknown): ClinicPeriod | null {
  if (!isRecord(value)) return null;

  const start = value.start;
  const end = value.end;

  if (typeof start !== "string" || typeof end !== "string") return null;
  if (!TIME_PATTERN.test(start) || !TIME_PATTERN.test(end)) return null;
  /* Overnight windows are not supported; a period stays inside one day. */
  if (toMinutes(start) >= toMinutes(end)) return null;

  return { start, end };
}

function normaliseDay(value: unknown, fallback: ClinicDayConfig): ClinicDayConfig {
  if (!isRecord(value)) return fallback;

  const enabled = typeof value.enabled === "boolean" ? value.enabled : false;

  const periods = Array.isArray(value.periods)
    ? value.periods
        .map(normalisePeriod)
        .filter((period): period is ClinicPeriod => period !== null)
        .sort((a, b) => toMinutes(a.start) - toMinutes(b.start))
    : [];

  /* A day marked open with no usable period would silently offer nothing;
     treat it as closed so the state is at least honest. */
  if (enabled && periods.length === 0) return { enabled: false, periods: [] };

  return { enabled, periods };
}

function normaliseWeek(value: unknown): ClinicWeek {
  if (!isRecord(value)) return FALLBACK_WEEK;

  const week = {} as ClinicWeek;
  for (const name of WEEKDAY_NAMES) {
    week[name] = normaliseDay(value[name], FALLBACK_WEEK[name]);
  }
  return week;
}

function normaliseSlotMinutes(value: unknown): number {
  return typeof value === "number" && ALLOWED_SLOT_MINUTES.includes(value)
    ? value
    : FALLBACK_SLOT_MINUTES;
}

function normaliseCapacity(value: unknown): number {
  return typeof value === "number" && Number.isInteger(value) && value >= 1
    ? value
    : bookingConfig.capacity;
}

function normaliseHorizonDays(value: unknown): number {
  return typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 90
    ? value
    : bookingConfig.horizonDays;
}

/* ---------------------------------------------------------------- read path */

/**
 * Reads the singleton configuration row. Returns the hardcoded fallback if the
 * row is missing, unreadable, or malformed — never throws.
 */
export async function getClinicSettings(): Promise<ClinicSettings> {
  try {
    const supabase = await createClient();

    const { data, error } = await supabase
      .from("clinic_settings")
      .select("week, slot_minutes, capacity, horizon_days")
      .eq("id", 1)
      .maybeSingle();

    if (error) {
      console.error("[clinic-settings] read failed:", error.message);
      return fallbackSettings();
    }

    if (!data) {
      console.warn("[clinic-settings] no row with id = 1; using fallback.");
      return fallbackSettings();
    }

    return {
      slotMinutes: normaliseSlotMinutes(data.slot_minutes),
      capacity: normaliseCapacity(data.capacity),
      horizonDays: normaliseHorizonDays(data.horizon_days),
      week: normaliseWeek(data.week),
      source: "database",
    };
  } catch (caught) {
    console.error("[clinic-settings] unexpected failure:", caught);
    return fallbackSettings();
  }
}

/** The configuration for a `Date.getDay()` weekday index. */
export function getDayConfig(
  settings: ClinicSettings,
  weekday: number,
): ClinicDayConfig {
  const name = WEEKDAY_NAMES[weekday];
  return name ? settings.week[name] : { enabled: false, periods: [] };
}
