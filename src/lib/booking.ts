import type { DaySchedule } from "@/data/booking-schedule";
import type { ClinicPeriod, ClinicSettings } from "@/lib/clinic-settings";

/**
 * Pure booking helpers: the date horizon, slot generation and the slot grid.
 *
 * Everything here is client-safe — no I/O, no server imports. The clinic
 * configuration is passed in, so the same functions produce identical results
 * in the browser (the grid) and on the server (submit-time validation).
 *
 * Availability remains authoritative on the server: `createAppointmentRequest`
 * in `src/lib/appointments.ts` re-checks for a confirmed appointment before
 * writing. Nothing here reads the database.
 */

export const WEEKDAY_NAMES = [
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
] as const;

/** Index matches `Date.getDay()` — 0 is Sunday. */
export type WeekdayName = (typeof WEEKDAY_NAMES)[number];

export type BookingStatus = "pending" | "confirmed" | "rejected";

/** What the confirmation screen shows after a successful submission. */
export interface SubmittedAppointment {
  date: string;
  time: string;
  serviceId: string;
  name: string;
  status: BookingStatus;
}

export interface SlotAvailability {
  time: string;
  capacity: number;
  booked: number;
  remaining: number;
  available: boolean;
}

export interface BookableDay {
  /** `YYYY-MM-DD` in local time. */
  key: string;
  date: Date;
  weekday: number;
  closed: boolean;
  isToday: boolean;
}

/* ------------------------------------------------------------------ times */

function toMinutes(time: string): number {
  const [hours, minutes] = time.split(":");
  return Number(hours) * 60 + Number(minutes);
}

function fromMinutes(total: number): string {
  const hours = `${Math.floor(total / 60)}`.padStart(2, "0");
  const minutes = `${total % 60}`.padStart(2, "0");
  return `${hours}:${minutes}`;
}

/**
 * Walks each period in `slotMinutes` steps. A slot is emitted only while it
 * fits entirely inside its period, so no slot can ever cross a period
 * boundary — a 90-minute duration in 09:00–12:00 yields 09:00 and 10:30, and
 * stops rather than emitting 12:00.
 *
 * The gap between two periods is the break; it is never stored, only implied.
 */
export function generateSlots(
  periods: readonly ClinicPeriod[],
  slotMinutes: number,
): string[] {
  if (slotMinutes <= 0) return [];

  const slots: string[] = [];
  for (const period of periods) {
    const end = toMinutes(period.end);
    for (
      let start = toMinutes(period.start);
      start + slotMinutes <= end;
      start += slotMinutes
    ) {
      slots.push(fromMinutes(start));
    }
  }
  return slots;
}

/**
 * The schedule for one weekday, derived from the clinic configuration.
 * Returns the same `{ closed, slots }` shape the hardcoded module used, so
 * every consumer keeps working unchanged.
 */
export function scheduleForDay(
  settings: ClinicSettings,
  weekday: number,
): DaySchedule {
  const name = WEEKDAY_NAMES[weekday];
  const day = name ? settings.week[name] : undefined;

  if (!day || !day.enabled) return { closed: true, slots: [] };

  const slots = generateSlots(day.periods, settings.slotMinutes);

  /* An open day whose periods are too short to fit a single slot offers
     nothing, so present it as closed rather than as an empty grid. */
  return slots.length === 0 ? { closed: true, slots: [] } : { closed: false, slots };
}

/* ------------------------------------------------------------------ dates */

/** Upper bound for the raw date list; the configured horizon slices it down. */
const MAX_HORIZON_DAYS = 90;

export function toDateKey(date: Date): string {
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * Calendar days starting today, with `closed` left false until the clinic
 * configuration is applied by `withSchedule`. Must be called on the client:
 * the pages are prerendered at build time, so a build-time "today" would be
 * stale by the time anyone sees it.
 */
export function buildDays(count = MAX_HORIZON_DAYS): BookableDay[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return Array.from({ length: count }, (_, offset) => {
    const date = new Date(today);
    date.setDate(today.getDate() + offset);

    return {
      key: toDateKey(date),
      date,
      weekday: date.getDay(),
      closed: false,
      isToday: offset === 0,
    };
  });
}

/** Trims the raw list to the configured horizon and marks closed days. */
export function withSchedule(
  days: readonly BookableDay[],
  settings: ClinicSettings,
): BookableDay[] {
  return days.slice(0, settings.horizonDays).map((day) => ({
    ...day,
    /* `DaySchedule.closed` is optional; `BookableDay.closed` is not. */
    closed: Boolean(scheduleForDay(settings, day.weekday).closed),
  }));
}

/* ----------------------------------------------------------- availability */

/**
 * The slots a day offers. `takenTimes` greys out times already held by a
 * confirmed appointment; capacity comes from the configuration, so raising it
 * from 1 to 3 keeps a slot open until three patients hold it, with no UI
 * change.
 */
export function getAvailability(
  day: BookableDay,
  settings: ClinicSettings,
  takenTimes: readonly string[] = [],
): SlotAvailability[] {
  const schedule = scheduleForDay(settings, day.weekday);
  if (schedule.closed) return [];

  const capacity = settings.capacity;
  const counts = new Map<string, number>();
  for (const time of takenTimes) {
    counts.set(time, (counts.get(time) ?? 0) + 1);
  }

  return schedule.slots.map((time) => {
    const booked = counts.get(time) ?? 0;
    return {
      time,
      capacity,
      booked,
      remaining: Math.max(capacity - booked, 0),
      available: booked < capacity,
    };
  });
}

/* ------------------------------------------------------- client-only days */

let cachedDays: BookableDay[] | null = null;

/**
 * Stable reference for `useSyncExternalStore`: the day list is resolved once
 * per page load, in the browser, and must not change identity between reads.
 */
export function getClientDays(): BookableDay[] {
  cachedDays ??= buildDays();
  return cachedDays;
}

/** The server snapshot — pages are prerendered, so there is no "today" yet. */
export function getServerDays(): BookableDay[] | null {
  return null;
}

/** No external source to watch; the value is fixed after mount. */
export const subscribeToDays = () => () => {};
