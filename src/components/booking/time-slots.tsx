"use client";

import type { BookingDictionary } from "@/i18n/types";
import type { SlotAvailability } from "@/lib/booking";
import { cn } from "@/lib/utils";

interface TimeSlotsProps {
  slots: SlotAvailability[];
  selected: string | null;
  onSelect: (time: string) => void;
  content: BookingDictionary;
}

export function TimeSlots({ slots, selected, onSelect, content }: TimeSlotsProps) {
  if (slots.length === 0) {
    return (
      <p className="rounded-md border border-line-soft bg-ivory-50 px-4 py-5 text-sm">
        {content.noSlots}
      </p>
    );
  }

  return (
    <div
      role="group"
      aria-label={content.stepTime}
      className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5"
    >
      {slots.map((slot) => {
        const active = slot.time === selected;
        /* Only meaningful once capacity is raised above one. */
        const showRemaining = slot.capacity > 1 && slot.available;

        return (
          <button
            key={slot.time}
            type="button"
            disabled={!slot.available}
            aria-pressed={active}
            aria-label={
              slot.available ? slot.time : `${slot.time} — ${content.slotTaken}`
            }
            onClick={() => onSelect(slot.time)}
            className={cn(
              "flex min-h-11 flex-col items-center justify-center rounded-md border px-2 py-2.5 font-sans text-sm transition-colors duration-300",
              !slot.available
                ? "cursor-not-allowed border-line-soft bg-transparent text-muted-soft line-through opacity-55"
                : active
                  ? "border-charcoal-800 bg-charcoal-800 text-ivory-100"
                  : "border-line-soft bg-surface text-charcoal-700 hover:border-gold-400 hover:text-charcoal-900",
            )}
          >
            <span>{slot.time}</span>
            {showRemaining ? (
              <span
                className={cn(
                  "mt-0.5 text-2xs",
                  active ? "text-gold-300" : "text-muted-soft",
                )}
              >
                {content.slotsRemaining.replace("{count}", String(slot.remaining))}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}
