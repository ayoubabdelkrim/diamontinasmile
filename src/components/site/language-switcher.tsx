"use client";

import { Fragment } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  localeLabels,
  localeNames,
  locales,
  localizePath,
  type Locale,
} from "@/i18n/config";
import { cn } from "@/lib/utils";

interface LanguageSwitcherProps {
  locale: Locale;
  /** Accessible group label, translated. */
  label: string;
  /** `bar` sits in the desktop navbar; `panel` is the larger mobile control. */
  variant?: "bar" | "panel";
  className?: string;
}

/**
 * Switches locale by rewriting the first path segment, so the visitor stays on
 * the page they were reading. Renders real links, which keeps the languages
 * crawlable and lets them be opened in a new tab.
 */
export function LanguageSwitcher({
  locale,
  label,
  variant = "bar",
  className,
}: LanguageSwitcherProps) {
  const pathname = usePathname();

  if (variant === "panel") {
    return (
      <div className={cn("flex flex-col gap-3", className)}>
        <span className="text-2xs font-medium uppercase tracking-[0.14em] text-muted-soft">
          {label}
        </span>
        <div className="flex gap-2" role="group" aria-label={label}>
          {locales.map((item) => {
            const active = item === locale;
            return (
              <Link
                key={item}
                href={localizePath(pathname, item)}
                hrefLang={item}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "inline-flex h-11 flex-1 items-center justify-center rounded-sm border text-xs font-medium tracking-[0.12em] transition-colors",
                  active
                    ? "border-charcoal-800 bg-charcoal-800 text-ivory-100"
                    : "border-line bg-transparent text-charcoal-600 hover:border-gold-400 hover:text-charcoal-900",
                )}
              >
                {localeLabels[item]}
                <span className="sr-only">&nbsp;— {localeNames[item]}</span>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label={label}
      className={cn("flex items-center gap-2", className)}
    >
      {locales.map((item, index) => {
        const active = item === locale;
        return (
          <Fragment key={item}>
            {index > 0 ? (
              <span aria-hidden className="h-3 w-px bg-line" />
            ) : null}
            <Link
              href={localizePath(pathname, item)}
              hrefLang={item}
              aria-current={active ? "true" : undefined}
              className={cn(
                "relative py-1 text-2xs font-medium uppercase tracking-[0.14em] transition-colors",
                active
                  ? "text-charcoal-900"
                  : "text-muted-soft hover:text-charcoal-700",
              )}
            >
              {localeLabels[item]}
              <span className="sr-only">&nbsp;— {localeNames[item]}</span>
              {active ? (
                <span
                  aria-hidden
                  className="absolute -bottom-0.5 start-0 h-px w-full bg-gold-400"
                />
              ) : null}
            </Link>
          </Fragment>
        );
      })}
    </div>
  );
}
