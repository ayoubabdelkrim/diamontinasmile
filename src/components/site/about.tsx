import Image from "next/image";
import type { ComponentType } from "react";
import { Button, Eyebrow, Section } from "@/components/ui";
import type { AboutDictionary } from "@/i18n/types";
import { sectionIds } from "./nav-links";

/**
 * Placeholder visual. To swap in the final About photograph, drop the new file
 * at `public/images/about.jpg` — nothing else needs to change. Adjust `focus`
 * if the new subject does not sit near the centre of the frame.
 */
const aboutImage = {
  src: "/images/about.jpg",
  focus: "58% 42%",
};

/* Points to the dedicated À propos page once it exists. */
const learnMoreHref = `#${sectionIds.services}`;

type IconProps = { className?: string };

function HeartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 20.25S3.75 15.5 3.75 9.75a4.5 4.5 0 0 1 8.25-2.48A4.5 4.5 0 0 1 20.25 9.75c0 5.75-8.25 10.5-8.25 10.5Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PrecisionIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <circle cx="12" cy="12" r="7.25" stroke="currentColor" strokeWidth="1.1" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" />
      <path
        d="M12 1.75v3M12 19.25v3M22.25 12h-3M4.75 12h-3"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}

function ShieldIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 2.75l7 2.6v6.05c0 4.3-2.9 8.2-7 9.85-4.1-1.65-7-5.55-7-9.85V5.35l7-2.6Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="m9 12.1 2.1 2.1L15 10.3"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/* Icons pair with the translated value points by position. */
const valueIcons: ComponentType<IconProps>[] = [HeartIcon, PrecisionIcon, ShieldIcon];

export function About({ content }: { content: AboutDictionary }) {
  return (
    <Section id={sectionIds.about} tone="cream" className="scroll-mt-20">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-14 xl:gap-20">
        {/* ------------------------------------------------------- visual */}
        <div className="relative isolate mx-auto w-full max-w-[30rem] lg:mx-0 lg:max-w-none">
          {/* Soft blush block set behind the arch for depth. */}
          <div
            aria-hidden
            className="absolute -bottom-4 -start-4 -z-10 h-2/3 w-2/3 rounded-lg bg-blush-100 sm:-bottom-6 sm:-start-6"
          />

          <figure className="frame-arch relative bg-cream-200 shadow-soft">
            <div className="relative aspect-[4/5] w-full">
              <Image
                src={aboutImage.src}
                alt={content.imageAlt}
                fill
                sizes="(min-width: 1280px) 52rem, (min-width: 1024px) 42rem, (min-width: 640px) 50rem, 160vw"
                style={{ objectPosition: aboutImage.focus }}
                className="object-cover"
              />
            </div>
          </figure>

          {/* Hairline gold arch, offset with logical insets so it mirrors. */}
          <div
            aria-hidden
            className="frame-arch pointer-events-none absolute -top-3 bottom-3 start-3 -end-3 -z-10 border border-gold-300/70 sm:-top-4 sm:bottom-4 sm:start-4 sm:-end-4"
          />
        </div>

        {/* --------------------------------------------------------- copy */}
        <div>
          <Eyebrow>{content.eyebrow}</Eyebrow>

          <h2 className="mt-6 max-w-[19ch]">{content.heading}</h2>

          <p className="lead mt-6 max-w-[54ch]">{content.lead}</p>

          <p className="mt-5 max-w-[56ch]">{content.body}</p>

          {/* ------------------------------------------------ value points */}
          <ul className="mt-10 flex flex-col">
            {content.values.map((value, i) => {
              const Icon = valueIcons[i] ?? HeartIcon;
              return (
                <li
                  key={value.title}
                  className={i > 0 ? "border-t border-cream-300/80 pt-6 mt-6" : undefined}
                >
                  <div className="flex items-start gap-4 sm:gap-5">
                    <span className="mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-pill border border-gold-200 bg-ivory-50 text-gold-500">
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-h4">{value.title}</h3>
                      <p className="mt-1.5 max-w-[42ch] text-sm">{value.description}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          <div className="mt-10">
            {/* min-h keeps a 44px tap target; the extra room sits above the
                text so the gold rule stays tight to the label. */}
            <Button
              href={learnMoreHref}
              variant="link"
              className="min-h-11 items-end"
            >
              {content.cta}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden
                className="icon-directional h-3.5 w-3.5"
              >
                <path
                  d="M4.75 12h14.5m0 0-5.5-5.5m5.5 5.5-5.5 5.5"
                  stroke="currentColor"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
