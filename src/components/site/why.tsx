import Image from "next/image";
import { Container } from "@/components/ui";
import type { WhyDictionary } from "@/i18n/types";
import { cn } from "@/lib/utils";
import { sectionIds } from "./nav-links";

/**
 * PLACEHOLDER VISUAL
 * ------------------
 * Every photograph the clinic supplied is already used by the Hero, About and
 * Gallery sections, so this section shows a branded monogram panel instead of
 * a photo. To drop a real image in, set `src` to its path (for example
 * "/images/why.jpg") and adjust `focus` if the subject sits off-centre — the
 * component swaps to the photograph automatically and the placeholder is no
 * longer rendered.
 */
const whyImage: { src: string | null; focus: string } = {
  src: null,
  focus: "50% 45%",
};

/** The brand lozenge, drawn at display size for the placeholder panel. */
function DiamondMonogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden className={className}>
      <path
        d="M12 1.5 22.5 12 12 22.5 1.5 12 12 1.5Z"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
      <path
        d="M12 6.5 17.5 12 12 17.5 6.5 12 12 6.5Z"
        stroke="currentColor"
        strokeWidth="0.4"
        strokeLinejoin="round"
        opacity="0.6"
      />
      <path
        d="M12 10.4 13.6 12 12 13.6 10.4 12 12 10.4Z"
        stroke="currentColor"
        strokeWidth="0.4"
        strokeLinejoin="round"
        opacity="0.45"
      />
    </svg>
  );
}

function Visual({ alt }: { alt: string }) {
  if (whyImage.src) {
    return (
      <div className="relative aspect-[4/5] w-full">
        <Image
          src={whyImage.src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 42rem, (min-width: 640px) 50rem, 160vw"
          style={{ objectPosition: whyImage.focus }}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      aria-hidden
      className="relative flex aspect-[4/5] w-full flex-col items-center justify-center gap-8 bg-gradient-to-br from-blush-100 via-blush-50 to-cream-200"
    >
      <DiamondMonogram className="h-28 w-28 text-gold-400 sm:h-36 sm:w-36" />
      <span
        dir="ltr"
        className="brand-latin font-sans text-[0.625rem] font-medium uppercase tracking-[0.4em] text-gold-600"
      >
        Diamontina Smile
      </span>
    </div>
  );
}

export function Why({ content }: { content: WhyDictionary }) {
  return (
    <section
      id={sectionIds.why}
      className="scroll-mt-20 bg-surface-dark text-on-dark section-y"
    >
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-center lg:gap-14 xl:gap-20">
          {/* ------------------------------------------------------ visual
              First in the DOM so mobile reads image → copy; moved to the
              trailing column from lg up, mirroring the About section. */}
          <div className="relative isolate mx-auto w-full max-w-[28rem] lg:order-last lg:mx-0 lg:max-w-none">
            <figure className="relative overflow-hidden rounded-2xl shadow-lifted">
              <Visual alt={content.imageAlt} />
            </figure>

            {/* Offset gold hairline, positioned with logical insets so it
                mirrors in RTL — the same flourish as the Hero. */}
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-3 start-3 top-3 -end-3 -z-10 rounded-2xl border border-gold-400/40 sm:-bottom-4 sm:start-4 sm:top-4 sm:-end-4"
            />
          </div>

          {/* --------------------------------------------------------- copy */}
          <div>
            <span className="eyebrow text-gold-300">
              <span aria-hidden className="h-px w-6 bg-gold-400" />
              {content.eyebrow}
            </span>

            <h2 className="mt-6 max-w-[18ch] text-on-dark">{content.heading}</h2>

            <p className="lead mt-6 max-w-[52ch] text-on-dark-muted">
              {content.lead}
            </p>

            <ul className="mt-10 grid gap-y-6 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-8">
              {content.items.map((item, i) => (
                <li
                  key={item.title}
                  className={cn(
                    "border-t border-line-dark pt-6",
                    i === 0 && "border-t-0 pt-0",
                    "sm:border-t sm:pt-8",
                    i < 2 && "sm:border-t-0 sm:pt-0",
                  )}
                >
                  <span
                    aria-hidden
                    className="font-display text-sm font-normal text-gold-400"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <h3 className="mt-2 text-h4 text-on-dark">{item.title}</h3>

                  <p className="mt-2 text-[0.9375rem] font-light text-on-dark-muted">
                    {item.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
