"use client";

import { useId, useRef, useState } from "react";
import type { BookingDictionary, ServicesDictionary } from "@/i18n/types";
import type { AppointmentInput } from "@/lib/appointments";
import { cn } from "@/lib/utils";

export interface BookingFormValues {
  name: string;
  phone: string;
  serviceId: string;
}

type FieldName = keyof BookingFormValues;
type Errors = Partial<Record<FieldName | "slot", string>>;

/** Loose on purpose: international formats vary; we only reject obvious junk. */
const phoneDigits = /\d/g;

interface BookingFormProps {
  content: BookingDictionary;
  services: ServicesDictionary;
  /** Null until the patient has picked both a date and a time. */
  slot: { date: string; time: string } | null;
  submitting: boolean;
  onSubmit: (input: Omit<AppointmentInput, "date" | "time">) => void;
}

export function BookingForm({
  content,
  services,
  slot,
  submitting,
  onSubmit,
}: BookingFormProps) {
  const formId = useId();
  const [values, setValues] = useState<BookingFormValues>({
    name: "",
    phone: "",
    serviceId: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const formRef = useRef<HTMLFormElement>(null);

  const set = (field: FieldName) => (value: string) => {
    setValues((current) => ({ ...current, [field]: value }));
    setErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

  function validate(): Errors {
    const next: Errors = {};

    if (!values.name.trim()) next.name = content.errors.name;

    if (!values.phone.trim()) {
      next.phone = content.errors.phone;
    } else if ((values.phone.match(phoneDigits) ?? []).length < 6) {
      next.phone = content.errors.phoneFormat;
    }

    if (!values.serviceId) next.serviceId = content.errors.service;
    if (!slot) next.slot = content.errors.slot;

    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate();
    setErrors(found);

    if (Object.keys(found).length > 0) {
      const first = formRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"]',
      );
      first?.focus();
      return;
    }

    onSubmit({
      serviceId: values.serviceId,
      name: values.name.trim(),
      phone: values.phone.trim(),
    });
  }

  const fieldId = (field: string) => `${formId}-${field}`;
  const errorId = (field: string) => `${formId}-${field}-error`;

  return (
    <form ref={formRef} noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
      <Field
        label={content.fields.name}
        id={fieldId("name")}
        error={errors.name}
        errorId={errorId("name")}
      >
        <input
          id={fieldId("name")}
          name="name"
          type="text"
          autoComplete="name"
          className="field"
          placeholder={content.fields.namePlaceholder}
          value={values.name}
          aria-invalid={errors.name ? "true" : undefined}
          aria-describedby={errors.name ? errorId("name") : undefined}
          onChange={(event) => set("name")(event.target.value)}
        />
      </Field>

      <Field
        label={content.fields.phone}
        id={fieldId("phone")}
        error={errors.phone}
        errorId={errorId("phone")}
      >
        <input
          id={fieldId("phone")}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          dir="ltr"
          className="field text-start"
          placeholder={content.fields.phonePlaceholder}
          value={values.phone}
          aria-invalid={errors.phone ? "true" : undefined}
          aria-describedby={errors.phone ? errorId("phone") : undefined}
          onChange={(event) => set("phone")(event.target.value)}
        />
      </Field>

      <Field
        label={content.fields.service}
        id={fieldId("service")}
        error={errors.serviceId}
        errorId={errorId("service")}
      >
        <select
          id={fieldId("service")}
          name="service"
          className="field"
          value={values.serviceId}
          aria-invalid={errors.serviceId ? "true" : undefined}
          aria-describedby={errors.serviceId ? errorId("service") : undefined}
          onChange={(event) => set("serviceId")(event.target.value)}
        >
          <option value="">{content.fields.servicePlaceholder}</option>
          {services.categories.map((category) => (
            <optgroup key={category.id} label={category.name}>
              {category.items.map((item) => (
                <option key={`${category.id}:${item.id}`} value={`${category.id}:${item.id}`}>
                  {item.name}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
      </Field>

      {errors.slot ? (
        <p role="alert" className="field-error">
          {errors.slot}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={submitting}
        className="btn btn-primary btn-lg mt-1 w-full"
      >
        {submitting ? content.submitting : content.submit}
      </button>
    </form>
  );
}

function Field({
  label,
  id,
  error,
  errorId,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  errorId?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className={cn("field-label")}>
        {label}
      </label>
      {children}
      {error ? (
        <span id={errorId} role="alert" className="field-error">
          {error}
        </span>
      ) : null}
    </div>
  );
}
