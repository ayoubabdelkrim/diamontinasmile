"use client";

import { intlLocales, type Locale } from "@/i18n/config";
import type { BookingDictionary } from "@/i18n/types";
import type { SubmittedAppointment } from "@/lib/booking";

function CheckMark() {
  return (
    <span
      aria-hidden
      className="grid h-14 w-14 place-items-center rounded-pill border border-gold-300 bg-blush-50 text-gold-600"
    >
      <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6">
        <path
          d="m5.5 12.5 4.2 4.2L18.5 7.9"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

interface BookingConfirmationProps {
  request: SubmittedAppointment;
  serviceName: string;
  content: BookingDictionary;
  locale: Locale;
  onReset: () => void;
}

/**
 * Deliberately worded as a *request*: the appointment is pending until the
 * clinic calls back. Nothing here says the booking is confirmed.
 */
export function BookingConfirmation({
  request,
  serviceName,
  content,
  locale,
  onReset,
}: BookingConfirmationProps) {
  const dateLabel = new Intl.DateTimeFormat(intlLocales[locale], {
    dateStyle: "full",
  }).format(new Date(`${request.date}T00:00:00`));

  const rows: { label: string; value: string }[] = [
    { label: content.summary.date, value: dateLabel },
    { label: content.summary.time, value: request.time },
    { label: content.summary.service, value: serviceName },
    { label: content.summary.name, value: request.name },
  ];

  return (
    <div className="flex flex-col items-start gap-6">
      <CheckMark />

      <div>
        <h3 className="text-h3">{content.confirmation.title}</h3>
        <p className="mt-3 max-w-[46ch]">{content.confirmation.message}</p>
      </div>

      <dl className="w-full divide-y divide-line-soft border-y border-line-soft">
        {rows.map((row) => (
          <div key={row.label} className="flex items-baseline gap-4 py-3">
            <dt className="w-28 shrink-0 text-2xs font-medium uppercase text-muted-soft">
              {row.label}
            </dt>
            <dd className="text-sm text-charcoal-800">{row.value}</dd>
          </div>
        ))}

        <div className="flex items-center gap-4 py-3">
          <dt className="w-28 shrink-0 text-2xs font-medium uppercase text-muted-soft">
            {content.summary.status}
          </dt>
          <dd>
            <span className="inline-flex items-center gap-2 rounded-pill border border-gold-200 bg-blush-50 px-3 py-1.5 text-2xs font-medium uppercase text-gold-600">
              <span aria-hidden className="h-1.5 w-1.5 rounded-pill bg-gold-500" />
              {content.status[request.status]}
            </span>
          </dd>
        </div>
      </dl>

      <p className="text-sm text-muted">{content.confirmation.note}</p>

      <button type="button" onClick={onReset} className="btn-link min-h-11 items-end">
        {content.confirmation.again}
      </button>
    </div>
  );
}
