/**
 * Booking schedule configuration — language-neutral, and the only file that
 * needs editing to change opening hours or capacity.
 *
 * CAPACITY
 * --------
 * `capacity` is how many patients may be booked into a single time slot.
 * Version 1 runs at 1. Raising it to 2 or 3 changes availability everywhere —
 * the slot grid, the disabled states and the remaining-places label all read
 * from it. No UI work is needed.
 *
 * SLOTS
 * -----
 * The times below are placeholders supplied as examples, not the clinic's
 * real opening hours. Replace `weeklySchedule` with the real timetable when
 * we have it; each weekday can carry its own list, or be closed entirely.
 */

export const bookingConfig = {
  /** Patients per time slot. */
  capacity: 1,
  /** How many days ahead the date strip offers. */
  horizonDays: 14,
} as const;

export interface DaySchedule {
  /** Closed days render as disabled in the date strip. */
  closed?: boolean;
  slots: string[];
}

const standardSlots = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
];

/** Keys are `Date.getDay()` — 0 is Sunday. */
export const weeklySchedule: Record<number, DaySchedule> = {
  0: { closed: true, slots: [] },
  1: { slots: standardSlots },
  2: { slots: standardSlots },
  3: { slots: standardSlots },
  4: { slots: standardSlots },
  5: { slots: standardSlots },
  6: { slots: standardSlots },
};

export function getDaySchedule(weekday: number): DaySchedule {
  return weeklySchedule[weekday] ?? { closed: true, slots: [] };
}
