"use client";

import { useId, useState, type ComponentType } from "react";
import Link from "next/link";
import { Section, SectionHeading } from "@/components/ui";
import type { ServiceCategory, ServicesDictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { bookingHref, sectionIds } from "./nav-links";

type IconProps = { className?: string };

function ToothIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 3.4c2.6 0 4.2 1.3 4.2 3.7 0 2.1-.55 3.2-.95 5.5-.32 1.8-.42 5.6-1.7 5.6-1.05 0-1.05-2.6-1.55-2.6s-.5 2.6-1.55 2.6c-1.28 0-1.38-3.8-1.7-5.6-.4-2.3-.95-3.4-.95-5.5C7.8 4.7 9.4 3.4 12 3.4Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SparkleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 3.2l1.7 5.6 5.6 1.7-5.6 1.7L12 17.8l-1.7-5.6L4.7 10.5l5.6-1.7L12 3.2Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M18.4 15.6l.6 1.9 1.9.6-1.9.6-.6 1.9-.6-1.9-1.9-.6 1.9-.6.6-1.9Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function AlignIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path d="M3.5 12h17" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" />
      <rect x="5" y="7.5" width="4" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.1" />
      <rect x="15" y="7.5" width="4" height="9" rx="1.2" stroke="currentColor" strokeWidth="1.1" />
    </svg>
  );
}

function GemIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 2.8 21 12l-9 9.2L3 12l9-9.2Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.4 16.6 12 12 16.6 7.4 12 12 7.4Z"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinejoin="round"
        opacity="0.6"
      />
    </svg>
  );
}

function LipsIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M3.2 11.4c2.6-3.6 5.3-3.6 8.8-1.1 3.5-2.5 6.2-2.5 8.8 1.1-2.6 4.4-5.6 5.9-8.8 5.9s-6.2-1.5-8.8-5.9Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M3.2 11.4h17.6"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.6"
      />
    </svg>
  );
}

function ArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M4.75 12h14.5m0 0-5.5-5.5m5.5 5.5-5.5 5.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * One mark per category — five icons for the whole section, keyed by the
 * language-neutral category id so translations never break the pairing.
 */
const categoryIcons: Record<string, ComponentType<IconProps>> = {
  "soins-dentaires": ToothIcon,
  "esthetique-dentaire": SparkleIcon,
  orthodontie: AlignIcon,
  "dental-jewelry": GemIcon,
  "esthetique-levres": LipsIcon,
};

function pad(index: number) {
  return String(index + 1).padStart(2, "0");
}

/** The open/closed affordance: a gold plus that becomes a minus. */
function ExpandMark({ open }: { open: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid h-10 w-10 shrink-0 place-items-center rounded-pill border transition-colors duration-300",
        open
          ? "border-gold-400 bg-gold-500 text-ivory-50"
          : "border-gold-200 bg-blush-50 text-gold-500 group-hover:border-gold-400",
      )}
    >
      <span className="absolute h-px w-3.5 bg-current" />
      <span
        className={cn(
          "absolute h-3.5 w-px bg-current transition-transform duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
          open ? "scale-y-0" : "scale-y-100",
        )}
      />
    </span>
  );
}

function CategoryPanel({
  category,
  index,
  content,
}: {
  category: ServiceCategory;
  index: number;
  content: ServicesDictionary;
}) {
  const [open, setOpen] = useState(false);
  const panelId = `${useId()}-panel`;
  const Icon = categoryIcons[category.id] ?? ToothIcon;

  const total = category.items.length;
  const countLabel =
    total === 1
      ? content.count.one
      : content.count.other.replace("{count}", String(total));

  return (
    <li
      className={cn(
        "overflow-hidden rounded-md border bg-surface transition-[border-color,box-shadow] duration-300",
        open
          ? "border-gold-300 shadow-soft"
          : "border-line-soft shadow-subtle hover:border-gold-300 hover:shadow-soft",
      )}
    >
      <h3>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={panelId}
          className="group flex w-full items-start gap-4 p-5 text-start transition-colors duration-300 active:bg-blush-50/70 sm:items-center sm:gap-6 sm:p-6"
        >
          <span
            aria-hidden
            className={cn(
              "grid h-11 w-11 shrink-0 place-items-center rounded-sm border transition-colors duration-300",
              open
                ? "border-gold-300 bg-blush-100 text-gold-600"
                : "border-gold-200 bg-blush-50 text-gold-500",
            )}
          >
            <Icon className="h-[22px] w-[22px]" />
          </span>

          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <span aria-hidden className="font-display text-sm text-gold-500">
                {pad(index)}
              </span>
              <span className="font-display text-h4 text-charcoal-800 sm:text-h3">
                {category.name}
              </span>
              <span className="text-2xs font-medium uppercase text-muted-soft">
                {countLabel}
              </span>
            </span>

            <span className="mt-2 block max-w-[56ch] text-[0.9375rem] font-light text-foreground-soft">
              {category.intro}
            </span>
          </span>

          <ExpandMark open={open} />
        </button>
      </h3>

      {/* 0fr -> 1fr keeps the reveal smooth without measuring heights. */}
      <div
        id={panelId}
        /* Collapsed content stays out of the tab order and the a11y tree. */
        inert={!open}
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,0.61,0.36,1)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="px-5 pb-5 sm:px-6 sm:pb-6">
            <div className="divider" />

            <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {category.items.map((item, i) => (
                <li key={item.id} className="flex">
                  <Link
                    href={bookingHref}
                    tabIndex={open ? undefined : -1}
                    aria-label={`${item.name} — ${content.cardCta}`}
                    className="group flex w-full flex-col rounded-sm border border-line-soft bg-ivory-50 p-4 transition-[border-color,background-color] duration-300 hover:border-gold-300 hover:bg-surface active:bg-blush-50 sm:p-5"
                  >
                    <span aria-hidden className="font-display text-xs text-gold-500">
                      {pad(i)}
                    </span>

                    <span className="mt-2 block font-display text-h4 text-charcoal-800">
                      {item.name}
                    </span>

                    <span className="mt-1.5 block text-[0.9375rem] font-light text-foreground-soft">
                      {item.description}
                    </span>

                    <span
                      aria-hidden
                      className="mt-4 inline-flex items-center gap-2 pt-3 text-gold-500 transition-colors duration-300 group-hover:text-gold-600"
                    >
                      <span className="h-px w-6 bg-gold-300 transition-colors duration-300 group-hover:bg-gold-500" />
                      <ArrowIcon className="icon-directional nudge-inline h-4 w-4" />
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </li>
  );
}

export function Services({ content }: { content: ServicesDictionary }) {
  return (
    <Section id={sectionIds.services} tone="ivory" className="scroll-mt-20">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.heading}
        lead={content.lead}
        align="center"
      />

      <ul className="mt-block flex flex-col gap-4">
        {content.categories.map((category, index) => (
          <CategoryPanel
            key={category.id}
            category={category}
            index={index}
            content={content}
          />
        ))}
      </ul>
    </Section>
  );
}
