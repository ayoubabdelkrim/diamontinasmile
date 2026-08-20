"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Section, SectionHeading } from "@/components/ui";
import { galleryImages, type GalleryImage } from "@/data/gallery";
import type { GalleryDictionary, GalleryItemCopy } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { sectionIds } from "./nav-links";

/** Image config joined to its translated copy. */
type GalleryEntry = GalleryImage & { copy: GalleryItemCopy; categoryLabel: string };

function buildEntries(content: GalleryDictionary): GalleryEntry[] {
  const copyById = new Map(content.items.map((item) => [item.id, item]));
  const labelById = new Map(content.categories.map((c) => [c.id, c.label]));

  return galleryImages.flatMap((image) => {
    const copy = copyById.get(image.id);
    if (!copy) return [];
    return [{ ...image, copy, categoryLabel: labelById.get(image.category) ?? "" }];
  });
}

function ExpandIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M14 4.75h5.25V10M10 19.25H4.75V14M19.25 4.75 13.5 10.5M4.75 19.25l5.75-5.75"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="m6 6 12 12M18 6 6 18"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * A deliberately small lightbox: no library, no carousel. Opens on click,
 * closes on the button, the backdrop or Escape, and locks the page behind it.
 */
function Lightbox({
  entry,
  closeLabel,
  onClose,
}: {
  entry: GalleryEntry;
  closeLabel: string;
  onClose: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={entry.copy.title}
      onClick={onClose}
      className="lightbox-backdrop fixed inset-0 z-[60] flex items-center justify-center bg-charcoal-900/92 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute end-3 top-3 z-10 inline-flex h-11 w-11 items-center justify-center rounded-pill border border-on-dark-muted/40 bg-charcoal-800/70 text-on-dark transition-colors hover:border-gold-400 hover:text-gold-300 sm:end-6 sm:top-6"
      >
        <CloseIcon className="h-5 w-5" />
      </button>

      <figure
        onClick={(event) => event.stopPropagation()}
        className="lightbox-figure flex max-h-full w-full max-w-4xl flex-col"
      >
        <div className="relative w-full overflow-hidden rounded-lg bg-charcoal-800">
          <Image
            src={entry.src}
            alt={entry.copy.alt}
            width={1600}
            height={1195}
            sizes="(min-width: 1024px) 56rem, 100vw"
            className="h-auto max-h-[70vh] w-full object-contain"
          />
        </div>

        <figcaption className="mt-4 text-center">
          <span className="block text-2xs font-medium uppercase tracking-[0.14em] text-gold-300">
            {entry.categoryLabel}
          </span>
          <span className="mt-2 block font-display text-h4 text-on-dark">
            {entry.copy.title}
          </span>
          <span className="mt-1 block text-sm font-light text-on-dark-muted">
            {entry.copy.description}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

function GalleryTile({
  entry,
  openLabel,
  onOpen,
  priority,
}: {
  entry: GalleryEntry;
  openLabel: string;
  onOpen: () => void;
  priority: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={openLabel.replace("{title}", entry.copy.title)}
      className={cn(
        "group relative block overflow-hidden rounded-lg bg-cream-200 shadow-subtle transition-shadow duration-500 hover:shadow-lifted",
        entry.aspect,
        "lg:aspect-auto lg:h-full",
        entry.span,
      )}
    >
      <Image
        src={entry.src}
        alt={entry.copy.alt}
        fill
        priority={priority}
        sizes={entry.sizes}
        style={{ objectPosition: entry.focus }}
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,0.61,0.36,1)] group-hover:scale-[1.045]"
      />

      {/* Permanent scrim so the caption reads without hovering — the tiles
          must work identically under a finger and under a cursor. */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-charcoal-900/75 via-charcoal-900/25 to-transparent transition-opacity duration-500 group-hover:from-charcoal-900/85"
      />

      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-start sm:p-5">
        <span className="min-w-0">
          <span className="block text-2xs font-medium uppercase tracking-[0.14em] text-gold-300">
            {entry.categoryLabel}
          </span>
          <span className="mt-1.5 block truncate font-display text-h4 text-ivory-50">
            {entry.copy.title}
          </span>
        </span>

        <span
          aria-hidden
          className="grid h-9 w-9 shrink-0 place-items-center rounded-pill border border-ivory-50/40 bg-charcoal-900/30 text-ivory-50 backdrop-blur-sm transition-colors duration-300 group-hover:border-gold-300 group-hover:text-gold-300"
        >
          <ExpandIcon className="h-4 w-4" />
        </span>
      </span>
    </button>
  );
}

export function Gallery({ content }: { content: GalleryDictionary }) {
  const entries = buildEntries(content);
  const [openId, setOpenId] = useState<string | null>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const active = entries.find((entry) => entry.id === openId) ?? null;

  const close = useCallback(() => {
    setOpenId(null);
    triggerRef.current?.focus();
    triggerRef.current = null;
  }, []);

  return (
    <Section id={sectionIds.gallery} tone="cream" className="scroll-mt-20">
      <SectionHeading
        eyebrow={content.eyebrow}
        title={content.heading}
        lead={content.lead}
        align="center"
      />

      {/* One column on phones, two on tablets, and an asymmetric 12-column
          composition from lg up — see the diagram in src/data/gallery.ts. */}
      <div
        className={cn(
          "mt-block grid grid-cols-1 gap-4",
          "sm:grid-cols-2",
          "lg:grid-cols-12 lg:auto-rows-[9.5rem] xl:auto-rows-[11rem]",
        )}
      >
        {entries.map((entry, index) => (
          <GalleryTile
            key={entry.id}
            entry={entry}
            openLabel={content.openImage}
            priority={index === 0}
            onOpen={() => {
              triggerRef.current = document.activeElement as HTMLElement | null;
              setOpenId(entry.id);
            }}
          />
        ))}
      </div>

      {active ? (
        <Lightbox entry={active} closeLabel={content.closeImage} onClose={close} />
      ) : null}
    </Section>
  );
}
