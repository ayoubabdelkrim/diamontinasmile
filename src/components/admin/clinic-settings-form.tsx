"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { WEEKDAY_NAMES, type WeekdayName } from "@/lib/booking";
import type { ClinicSettings } from "@/lib/clinic-settings";
import { saveClinicSettings } from "@/lib/clinic-settings-write";
import { cn } from "@/lib/utils";

/** Display order starts on Monday; `WEEKDAY_NAMES` is indexed for getDay(). */
const DISPLAY_ORDER: WeekdayName[] = [
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday",
  "saturday",
  "sunday",
];

const DAY_LABELS: Record<WeekdayName, string> = {
  monday: "Lundi",
  tuesday: "Mardi",
  wednesday: "Mercredi",
  thursday: "Jeudi",
  friday: "Vendredi",
  saturday: "Samedi",
  sunday: "Dimanche",
};

const DURATIONS = [
  { value: 30, label: "30 min" },
  { value: 60, label: "1 heure" },
  { value: 90, label: "1 h 30" },
  { value: 120, label: "2 heures" },
];

interface PeriodDraft {
  start: string;
  end: string;
}

interface DayDraft {
  enabled: boolean;
  periods: PeriodDraft[];
}

type WeekDraft = Record<WeekdayName, DayDraft>;

type Feedback =
  | { tone: "success"; messages: string[] }
  | { tone: "error"; messages: string[] };

function toDraft(settings: ClinicSettings): WeekDraft {
  const draft = {} as WeekDraft;
  for (const name of WEEKDAY_NAMES) {
    const day = settings.week[name];
    draft[name] = {
      enabled: day.enabled,
      periods: day.periods.map((period) => ({ ...period })),
    };
  }
  return draft;
}

export function ClinicSettingsForm({ settings }: { settings: ClinicSettings }) {
  const router = useRouter();
  const [isSaving, startSaving] = useTransition();

  const [week, setWeek] = useState<WeekDraft>(() => toDraft(settings));
  const [slotMinutes, setSlotMinutes] = useState(settings.slotMinutes);
  const [capacity, setCapacity] = useState(String(settings.capacity));
  const [horizonDays, setHorizonDays] = useState(String(settings.horizonDays));
  const [feedback, setFeedback] = useState<Feedback | null>(null);

  function updateDay(name: WeekdayName, next: Partial<DayDraft>) {
    setFeedback(null);
    setWeek((current) => ({ ...current, [name]: { ...current[name], ...next } }));
  }

  function updatePeriod(name: WeekdayName, index: number, next: Partial<PeriodDraft>) {
    setFeedback(null);
    setWeek((current) => {
      const periods = current[name].periods.map((period, i) =>
        i === index ? { ...period, ...next } : period,
      );
      return { ...current, [name]: { ...current[name], periods } };
    });
  }

  function addPeriod(name: WeekdayName) {
    setFeedback(null);
    setWeek((current) => ({
      ...current,
      [name]: {
        ...current[name],
        periods: [...current[name].periods, { start: "", end: "" }],
      },
    }));
  }

  function removePeriod(name: WeekdayName, index: number) {
    setFeedback(null);
    setWeek((current) => ({
      ...current,
      [name]: {
        ...current[name],
        periods: current[name].periods.filter((_, i) => i !== index),
      },
    }));
  }

  /** Light checks for immediate feedback only — the server remains the authority. */
  function localIssues(): string[] {
    const issues: string[] = [];

    for (const name of DISPLAY_ORDER) {
      const day = week[name];
      if (!day.enabled) continue;

      if (day.periods.length === 0) {
        issues.push(`${DAY_LABELS[name]} : ajoutez au moins une période.`);
        continue;
      }

      day.periods.forEach((period, index) => {
        if (!period.start || !period.end) {
          issues.push(
            `${DAY_LABELS[name]}, période ${index + 1} : renseignez l’heure de début et de fin.`,
          );
        }
      });
    }

    const parsedCapacity = Number(capacity);
    if (!Number.isInteger(parsedCapacity) || parsedCapacity < 1) {
      issues.push("La capacité doit être un entier supérieur ou égal à 1.");
    }

    const parsedHorizon = Number(horizonDays);
    if (!Number.isInteger(parsedHorizon) || parsedHorizon < 1 || parsedHorizon > 90) {
      issues.push("La durée maximale de réservation doit être comprise entre 1 et 90 jours.");
    }

    return issues;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFeedback(null);

    const issues = localIssues();
    if (issues.length > 0) {
      setFeedback({ tone: "error", messages: issues });
      return;
    }

    startSaving(async () => {
      const result = await saveClinicSettings({
        week,
        slotMinutes,
        capacity: Number(capacity),
        horizonDays: Number(horizonDays),
      });

      if (result.status === "success") {
        setFeedback({ tone: "success", messages: ["Configuration enregistrée."] });
        /* Re-read the row so the form shows what the database actually holds. */
        router.refresh();
        return;
      }

      if (result.status === "unauthorized") {
        setFeedback({
          tone: "error",
          messages: ["Votre session a expiré. Veuillez vous reconnecter."],
        });
        return;
      }

      if (result.status === "validation_error") {
        setFeedback({ tone: "error", messages: result.issues });
        return;
      }

      setFeedback({
        tone: "error",
        messages: [
          "Impossible d’enregistrer la configuration. Veuillez réessayer.",
        ],
      });
    });
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      {/* -------------------------------------------------- weekly schedule */}
      <div className="flex flex-col gap-3">
        {DISPLAY_ORDER.map((name) => {
          const day = week[name];

          return (
            <div
              key={name}
              className="rounded-md border border-line-dark bg-charcoal-800 p-4 sm:p-5"
            >
              <label className="flex min-h-11 cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={day.enabled}
                  disabled={isSaving}
                  onChange={(event) =>
                    updateDay(name, { enabled: event.target.checked })
                  }
                  className="h-5 w-5 shrink-0 accent-gold-500"
                />
                <span className="font-display text-h4 text-on-dark">
                  {DAY_LABELS[name]}
                </span>
                <span className="text-2xs uppercase text-charcoal-400">
                  {day.enabled ? "Ouvert" : "Fermé"}
                </span>
              </label>

              {day.enabled ? (
                <div className="mt-4 flex flex-col gap-3 border-t border-line-dark pt-4">
                  {day.periods.map((period, index) => (
                    <div
                      key={index}
                      className="flex flex-col gap-2 sm:flex-row sm:items-end sm:gap-3"
                    >
                      <div className="flex flex-col gap-1.5 sm:flex-1">
                        <span className="admin-label">
                          Période {index + 1} — début
                        </span>
                        <input
                          type="time"
                          value={period.start}
                          disabled={isSaving}
                          onChange={(event) =>
                            updatePeriod(name, index, { start: event.target.value })
                          }
                          className="admin-field min-h-11"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5 sm:flex-1">
                        <span className="admin-label">Fin</span>
                        <input
                          type="time"
                          value={period.end}
                          disabled={isSaving}
                          onChange={(event) =>
                            updatePeriod(name, index, { end: event.target.value })
                          }
                          className="admin-field min-h-11"
                        />
                      </div>

                      <button
                        type="button"
                        disabled={isSaving}
                        onClick={() => removePeriod(name, index)}
                        className="btn btn-secondary btn-sm min-h-11 border-blush-500/50 text-blush-300 hover:bg-blush-500 hover:text-charcoal-900 disabled:opacity-50"
                      >
                        Retirer
                      </button>
                    </div>
                  ))}

                  <div>
                    <button
                      type="button"
                      disabled={isSaving}
                      onClick={() => addPeriod(name)}
                      className="btn btn-secondary btn-sm min-h-11 border-on-dark-muted/50 text-on-dark hover:bg-ivory-100 hover:text-charcoal-900 disabled:opacity-50"
                    >
                      Ajouter une période
                    </button>
                  </div>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>

      {/* -------------------------------------------------------- scalars */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="flex flex-col gap-2">
          <label htmlFor="slot-minutes" className="admin-label">
            Durée du rendez-vous
          </label>
          <select
            id="slot-minutes"
            value={slotMinutes}
            disabled={isSaving}
            onChange={(event) => {
              setFeedback(null);
              setSlotMinutes(Number(event.target.value));
            }}
            className="admin-field min-h-11"
          >
            {DURATIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="capacity" className="admin-label">
            Rendez-vous simultanés
          </label>
          <input
            id="capacity"
            type="number"
            inputMode="numeric"
            min={1}
            step={1}
            value={capacity}
            disabled={isSaving}
            onChange={(event) => {
              setFeedback(null);
              setCapacity(event.target.value);
            }}
            className="admin-field min-h-11"
          />
        </div>

        <div className="flex flex-col gap-2">
          <label htmlFor="horizon-days" className="admin-label">
            Réservation à l’avance (jours)
          </label>
          <input
            id="horizon-days"
            type="number"
            inputMode="numeric"
            min={1}
            max={90}
            step={1}
            value={horizonDays}
            disabled={isSaving}
            onChange={(event) => {
              setFeedback(null);
              setHorizonDays(event.target.value);
            }}
            className="admin-field min-h-11"
          />
        </div>
      </div>

      {/* ------------------------------------------------------- feedback */}
      {feedback ? (
        <div
          role="alert"
          className={cn(
            "rounded-md border p-4 text-sm",
            feedback.tone === "success"
              ? "border-gold-400/45 bg-gold-500/12 text-gold-300"
              : "border-blush-500/45 bg-blush-500/12 text-blush-300",
          )}
        >
          {feedback.messages.length === 1 ? (
            <p>{feedback.messages[0]}</p>
          ) : (
            <ul className="flex list-disc flex-col gap-1 ps-5">
              {feedback.messages.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          )}
        </div>
      ) : null}

      <div>
        <button
          type="submit"
          disabled={isSaving}
          className="btn btn-on-dark btn-sm min-h-11 disabled:opacity-50"
        >
          {isSaving ? "Enregistrement…" : "Enregistrer la configuration"}
        </button>
      </div>
    </form>
  );
}
