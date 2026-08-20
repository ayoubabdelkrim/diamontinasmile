"use client";

import { useId, useState } from "react";
import type { AppointmentStatus } from "@/lib/admin-appointments";
import { cn } from "@/lib/utils";

const labels: Record<AppointmentStatus, string> = {
  pending: "En attente",
  confirmed: "Confirmés",
  rejected: "Refusés",
};

const order: AppointmentStatus[] = ["pending", "confirmed", "rejected"];

interface AppointmentsTabsProps {
  counts: Record<AppointmentStatus, number>;
  /** Already-rendered lists, one per status. No extra queries are made. */
  panels: Record<AppointmentStatus, React.ReactNode>;
}

/**
 * Splits the appointments already loaded by the page into three status views.
 * Every panel stays mounted and inactive ones are hidden, so switching tabs
 * costs nothing and the Confirm / Reject / Delete controls keep their state.
 */
export function AppointmentsTabs({ counts, panels }: AppointmentsTabsProps) {
  const baseId = useId();
  const [active, setActive] = useState<AppointmentStatus>("pending");

  const tabId = (status: AppointmentStatus) => `${baseId}-tab-${status}`;
  const panelId = (status: AppointmentStatus) => `${baseId}-panel-${status}`;

  return (
    <div className="flex flex-col gap-6">
      <div
        role="tablist"
        aria-label="Statut des rendez-vous"
        className="-mx-1 flex min-w-0 gap-2 overflow-x-auto px-1 pb-1"
      >
        {order.map((status) => {
          const selected = status === active;

          return (
            <button
              key={status}
              type="button"
              role="tab"
              id={tabId(status)}
              aria-selected={selected}
              aria-controls={panelId(status)}
              onClick={() => setActive(status)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-pill border px-4 py-2.5 text-xs font-medium tracking-[0.06em] transition-colors duration-300",
                selected
                  ? "border-gold-400 bg-charcoal-800 text-on-dark"
                  : "border-line-dark bg-transparent text-on-dark-muted hover:border-gold-400/60 hover:text-on-dark",
              )}
            >
              {labels[status]}
              <span
                className={cn(
                  "inline-flex min-w-6 items-center justify-center rounded-pill px-1.5 py-0.5 text-2xs",
                  selected
                    ? "bg-gold-500/20 text-gold-300"
                    : "bg-charcoal-800 text-charcoal-400",
                )}
              >
                {counts[status]}
              </span>
            </button>
          );
        })}
      </div>

      {order.map((status) => (
        <div
          key={status}
          role="tabpanel"
          id={panelId(status)}
          aria-labelledby={tabId(status)}
          hidden={status !== active}
          className="min-w-0"
        >
          {panels[status]}
        </div>
      ))}
    </div>
  );
}
