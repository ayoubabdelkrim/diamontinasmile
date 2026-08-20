"use client";

import { intlLocales, type Locale } from "@/i18n/config";
import type { BookingDictionary } from "@/i18n/types";
import type { BookableDay } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface DateSelectorProps {
  days: BookableDay[];
  selected: string | null;
  onSelect: (day: BookableDay) => void;
  locale: Locale;
  content: BookingDictionary;
}

/**
 * A horizontal strip of day pills rather than a full calendar — faster to use
 * one-handed, and it never becomes the colourful grid the brief rules out.
 * The strip scrolls inside itself, so the page never scrolls sideways.
 */
export function DateSelector({
  days,
  selected,
  onSelect,
  locale,
  content,
}: DateSelectorProps) {
  const tag = intlLocales[locale];
  const weekdayFormat = new Intl.DateTimeFormat(tag, { weekday: "short" });
  const dayFormat = new Intl.DateTimeFormat(tag, { day: "numeric" });
  const monthFormat = new Intl.DateTimeFormat(tag, { month: "short" });
  const fullFormat = new Intl.DateTimeFormat(tag, { dateStyle: "full" });

  return (
    <div
      role="group"
      aria-label={content.stepDate}
      className="-mx-1 flex snap-x snap-mandatory gap-2.5 overflow-x-auto px-1 pb-2"
    >
      {days.map((day) => {
        const active = day.key === selected;

        return (
          <button
            key={day.key}
            type="button"
            disabled={day.closed}
            aria-pressed={active}
            aria-label={fullFormat.format(day.date)}
            onClick={() => onSelect(day)}
            className={cn(
              "flex min-w-[4.25rem] shrink-0 snap-start flex-col items-center gap-1 rounded-md border px-3 py-3 transition-colors duration-300",
              day.closed
                ? "cursor-not-allowed border-line-soft bg-transparent text-muted-soft opacity-60"
                : active
                  ? "border-charcoal-800 bg-charcoal-800 text-ivory-100"
                  : "border-line-soft bg-surface text-charcoal-700 hover:border-gold-400",
            )}
          >
            <span
              aria-hidden
              className={cn(
                "text-2xs font-medium uppercase",
                active ? "text-gold-300" : "text-muted-soft",
              )}
            >
              {day.isToday ? content.today : weekdayFormat.format(day.date)}
            </span>

            <span aria-hidden className="font-display text-h4 leading-none">
              {dayFormat.format(day.date)}
            </span>

            <span
              aria-hidden
              className={cn(
                "text-2xs",
                active ? "text-on-dark-muted" : "text-muted-soft",
              )}
            >
              {day.closed ? content.closed : monthFormat.format(day.date)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
