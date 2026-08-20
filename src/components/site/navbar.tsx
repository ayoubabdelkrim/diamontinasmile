"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Container } from "@/components/ui";
import type { Locale } from "@/i18n/config";
import type { NavDictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "./language-switcher";
import { Wordmark } from "./wordmark";
import { bookingHref, getNavLinks } from "./nav-links";

function CalendarIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <rect
        x="3.25"
        y="5.25"
        width="17.5"
        height="15.5"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path
        d="M3.25 10h17.5M8 3.5v3.5M16 3.5v3.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface NavbarProps {
  locale: Locale;
  nav: NavDictionary;
}

export function Navbar({ locale, nav }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const navLinks = getNavLinks(nav);
  const homeHref = `/${locale}`;

  /* Solidify the bar once the hero starts moving underneath it. */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Lock the page behind the mobile panel, close on Escape or at desktop. */
  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onBreakpoint = () => {
      if (desktop.matches) setOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onBreakpoint);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      <div
        className={cn(
          "transition-[background-color,border-color,box-shadow] duration-300",
          scrolled
            ? "border-b border-line/80 bg-ivory-100/90 shadow-subtle backdrop-blur-md"
            : "border-b border-transparent bg-transparent",
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4 lg:h-20">
          <Wordmark href={homeHref} label={nav.brandHome} />

          {/* ------------------------------------------------ desktop nav */}
          <nav aria-label={nav.navLabel} className="hidden lg:block">
            <ul className="flex items-center gap-9">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="nav-link group relative inline-block py-1 font-sans text-[0.8125rem] font-normal uppercase tracking-[0.15em] text-charcoal-600 transition-colors hover:text-charcoal-900"
                  >
                    {link.label}
                    <span
                      aria-hidden
                      className="absolute -bottom-0.5 start-0 h-px w-0 bg-gold-400 transition-[width] duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:w-full"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <LanguageSwitcher
              locale={locale}
              label={nav.language}
              className="hidden lg:flex"
            />

            <span aria-hidden className="hidden h-4 w-px bg-line lg:block" />

            {/* Desktop CTA */}
            <Link
              href={bookingHref}
              className="btn btn-primary hidden px-6 py-3.5 text-xs lg:inline-flex"
            >
              {nav.booking}
            </Link>

            {/* Mobile CTA — icon only on the narrowest screens */}
            <Link
              href={bookingHref}
              aria-label={nav.booking}
              className="btn btn-gold h-11 w-11 p-0 text-[0.6875rem] tracking-[0.1em] min-[370px]:w-auto min-[370px]:px-5 lg:hidden"
            >
              <CalendarIcon className="h-[18px] w-[18px] min-[370px]:hidden" />
              <span className="hidden min-[370px]:inline">{nav.bookingShort}</span>
            </Link>

            {/* Hamburger */}
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label={nav.openMenu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="-me-2 inline-flex h-11 w-11 items-center justify-center rounded-pill text-charcoal-700 transition-colors hover:text-charcoal-900 lg:hidden"
            >
              <span aria-hidden className="flex w-5 flex-col items-start gap-[5px]">
                <span className="h-px w-full bg-current" />
                <span className="h-px w-full bg-current" />
                <span className="h-px w-3/5 bg-current" />
              </span>
            </button>
          </div>
        </Container>
      </div>

      {/* ------------------------------------------------- mobile panel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={nav.menuLabel}
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-ivory-100 transition-[opacity,visibility] duration-300 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="wash-blush absolute inset-x-0 top-0 h-56" aria-hidden />

        <Container className="relative flex h-16 shrink-0 items-center justify-between">
          <Wordmark href={homeHref} label={nav.brandHome} />
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label={nav.closeMenu}
            className="-me-2 inline-flex h-11 w-11 items-center justify-center rounded-pill text-charcoal-700 transition-colors hover:text-charcoal-900"
          >
            <svg viewBox="0 0 24 24" fill="none" aria-hidden className="h-5 w-5">
              <path
                d="m6 6 12 12M18 6 6 18"
                stroke="currentColor"
                strokeWidth="1.25"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </Container>

        <nav
          aria-label={nav.navLabel}
          className="relative flex-1 overflow-y-auto overscroll-contain"
        >
          <Container className="flex flex-col pt-6 pb-10">
            <ul className="flex flex-col">
              {navLinks.map((link, i) => (
                <li key={link.href} className="border-b border-line/70">
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    style={{ transitionDelay: open ? `${100 + i * 45}ms` : "0ms" }}
                    className={cn(
                      "flex items-center justify-between gap-4 py-5 font-display text-h4 text-charcoal-800 transition-[opacity,transform] duration-500",
                      open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                    )}
                  >
                    {link.label}
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden
                      className="icon-directional h-4 w-4 shrink-0 text-gold-400"
                    >
                      <path
                        d="m9 5 7 7-7 7"
                        stroke="currentColor"
                        strokeWidth="1.25"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>

            <Link
              href={bookingHref}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${100 + navLinks.length * 45}ms` : "0ms" }}
              className={cn(
                "btn btn-primary btn-lg mt-10 w-full transition-[opacity,transform] duration-500",
                open ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
              )}
            >
              {nav.booking}
            </Link>

            <LanguageSwitcher
              locale={locale}
              label={nav.language}
              variant="panel"
              className="mt-10"
            />

            <p className="mt-8 text-center text-xs tracking-[0.08em] text-muted-soft">
              {nav.tagline}
            </p>
          </Container>
        </nav>
      </div>
    </header>
  );
}
