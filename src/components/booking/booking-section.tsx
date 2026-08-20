"use client";

import { useMemo, useState, useTransition } from "react";
import { Container, Eyebrow } from "@/components/ui";
import { intlLocales, type Locale } from "@/i18n/config";
import type { BookingDictionary, ServicesDictionary } from "@/i18n/types";
import {
  getAvailability,
  type BookableDay,
  type SubmittedAppointment,
} from "@/lib/booking";
import {
  createAppointmentRequest,
  getConfirmedTimes,
  type AppointmentInput,
} from "@/lib/appointments";
import type { ClinicSettings } from "@/lib/clinic-settings";
import { sectionIds } from "@/components/site/nav-links";
import { BookingConfirmation } from "./booking-confirmation";
import { BookingForm } from "./booking-form";
import { DateSelector } from "./date-selector";
import { TimeSlots } from "./time-slots";

interface BookingSectionProps {
  locale: Locale;
  content: BookingDictionary;
  services: ServicesDictionary;
  /**
   * Resolved on the server and handed down. None of this may be fetched from
   * a client render: invoking a server action during render updates the
   * Router mid-render, which React rejects.
   */
  settings: ClinicSettings;
  days: BookableDay[];
  /** Confirmed times for the day the client will select first. */
  initialConfirmed: { date: string | null; times: string[] };
}

/** A chosen slot, carrying its date so the selection cannot drift. */
interface SelectedSlot {
  date: string;
  time: string;
}

function SlotsSkeleton() {
  return (
    <div aria-hidden className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-5">
      {Array.from({ length: 10 }, (_, i) => (
        <div key={i} className="h-11 rounded-md border border-line-soft bg-ivory-50" />
      ))}
    </div>
  );
}

function StepHeading({ index, children }: { index: number; children: string }) {
  return (
    <h3 className="flex items-baseline gap-3 text-h4">
      <span aria-hidden className="font-display text-sm text-gold-500">
        {String(index).padStart(2, "0")}
      </span>
      {children}
    </h3>
  );
}

export function BookingSection({
  locale,
  content,
  services,
  settings,
  days,
  initialConfirmed,
}: BookingSectionProps) {
  const [selectedKey, setSelectedKey] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [request, setRequest] = useState<SubmittedAppointment | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  /* Confirmed times per date. Seeded from the server for the first day, then
     filled in from event handlers — never from render. */
  const [confirmedByDate, setConfirmedByDate] = useState<Record<string, string[]>>(
    () => (initialConfirmed.date ? { [initialConfirmed.date]: initialConfirmed.times } : {}),
  );
  const [, startLoadingTimes] = useTransition();

  /* Derived rather than stored, so the first open day is the default without
     needing an effect to seed it. Matches what the server prefetched. */
  const selectedDay =
    days.find((day) => day.key === selectedKey && !day.closed) ??
    days.find((day) => !day.closed) ??
    null;

  /** Flat lookup so the confirmation can name the chosen service. */
  const serviceNames = useMemo(() => {
    const map = new Map<string, string>();
    for (const category of services.categories) {
      for (const item of category.items) {
        map.set(`${category.id}:${item.id}`, `${item.name} — ${category.name}`);
      }
    }
    return map;
  }, [services]);

  /**
   * Fetches a day's confirmed times from an event handler. A server action is
   * fine here — the problem was only ever calling one during render.
   */
  function loadConfirmedTimes(day: BookableDay) {
    if (day.closed || day.key in confirmedByDate) return;

    startLoadingTimes(async () => {
      const times = await getConfirmedTimes(day.key);
      setConfirmedByDate((current) => ({ ...current, [day.key]: times }));
    });
  }

  function handleSelectDay(day: BookableDay) {
    setSelectedKey(day.key);
    setSelectedSlot(null);
    setSubmitError(null);
    loadConfirmedTimes(day);
  }

  function handleSelectTime(day: BookableDay, time: string) {
    setSelectedSlot({ date: day.key, time });
    setSubmitError(null);
  }

  async function handleSubmit(input: Omit<AppointmentInput, "date" | "time">) {
    if (!selectedSlot) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const result = await createAppointmentRequest({
        ...input,
        date: selectedSlot.date,
        time: selectedSlot.time,
      });

      if (result.status === "created") {
        setRequest({
          date: selectedSlot.date,
          time: selectedSlot.time,
          serviceId: input.serviceId,
          name: input.name,
          status: "pending",
        });
        return;
      }

      if (result.status === "slot-taken") {
        /* Drop the selection so the visitor has to pick another time. */
        setSelectedSlot(null);
        setSubmitError(content.errors.slotTaken);
        return;
      }

      setSubmitError(content.errors.submitFailed);
    } catch {
      setSubmitError(content.errors.submitFailed);
    } finally {
      setSubmitting(false);
    }
  }

  function reset() {
    setRequest(null);
    setSelectedSlot(null);
    setSubmitError(null);
  }

  const selectedDateLabel = selectedDay
    ? new Intl.DateTimeFormat(intlLocales[locale], { dateStyle: "long" }).format(
        selectedDay.date,
      )
    : null;

  const selectedTime =
    selectedSlot && selectedDay && selectedSlot.date === selectedDay.key
      ? selectedSlot.time
      : null;

  /* Undefined means "not fetched yet", which is different from "none taken". */
  const takenTimes = selectedDay ? confirmedByDate[selectedDay.key] : undefined;

  return (
    <section
      id={sectionIds.booking}
      className="section-y scroll-mt-20 bg-blush-100"
    >
      <Container>
        <div className="grid gap-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-14 xl:gap-20">
          {/* ------------------------------------------------- introduction */}
          <div className="lg:pt-2">
            <Eyebrow>{content.eyebrow}</Eyebrow>
            <h2 className="mt-6 max-w-[16ch]">{content.heading}</h2>
            <p className="lead mt-6 max-w-[46ch]">{content.lead}</p>

            <ul className="mt-8 flex flex-col gap-3">
              {content.reassurance.map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span
                    aria-hidden
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-gold-400"
                  />
                  <span className="text-[0.9375rem] text-foreground-soft">{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* ------------------------------------------------------- panel */}
          <div className="panel min-w-0 p-5 sm:p-8">
            {request ? (
              <BookingConfirmation
                request={request}
                serviceName={serviceNames.get(request.serviceId) ?? request.serviceId}
                content={content}
                locale={locale}
                onReset={reset}
              />
            ) : (
              <div className="flex flex-col gap-8">
                <div className="flex min-w-0 flex-col gap-4">
                  <StepHeading index={1}>{content.stepDate}</StepHeading>
                  <DateSelector
                    days={days}
                    selected={selectedDay?.key ?? null}
                    onSelect={handleSelectDay}
                    locale={locale}
                    content={content}
                  />
                </div>

                <div className="flex min-w-0 flex-col gap-4">
                  <StepHeading index={2}>{content.stepTime}</StepHeading>
                  {selectedDateLabel ? (
                    <p className="-mt-2 text-sm text-muted-soft">{selectedDateLabel}</p>
                  ) : null}
                  {selectedDay && takenTimes !== undefined ? (
                    <TimeSlots
                      slots={getAvailability(selectedDay, settings, takenTimes)}
                      selected={selectedTime}
                      onSelect={(time) => handleSelectTime(selectedDay, time)}
                      content={content}
                    />
                  ) : (
                    <SlotsSkeleton />
                  )}
                </div>

                <div className="flex flex-col gap-5">
                  <StepHeading index={3}>{content.stepDetails}</StepHeading>

                  {submitError ? (
                    <p
                      role="alert"
                      className="rounded-sm border border-blush-300 bg-blush-50 px-4 py-3 text-sm text-blush-600"
                    >
                      {submitError}
                    </p>
                  ) : null}
                  <BookingForm
                    content={content}
                    services={services}
                    slot={selectedSlot}
                    submitting={submitting}
                    onSubmit={handleSubmit}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
