import Image from "next/image";
import { Button, Container, Eyebrow } from "@/components/ui";
import type { HeroDictionary } from "@/i18n/types";
import { bookingHref, sectionIds } from "./nav-links";

export function Hero({ content }: { content: HeroDictionary }) {
  return (
    <section id={sectionIds.home} className="relative isolate overflow-hidden">
      {/* Soft blush wash behind the fold, dissolving into the ivory ground. */}
      <div
        aria-hidden
        className="absolute inset-x-0 -top-20 -z-10 h-[85%] bg-gradient-to-b from-blush-100 via-blush-50 to-ivory-100"
      />
      <div
        aria-hidden
        className="absolute -end-32 -top-24 -z-10 hidden h-[32rem] w-[32rem] rounded-pill bg-blush-200/45 blur-3xl lg:block"
      />

      <Container className="pt-10 pb-section lg:pt-14 lg:pb-section-lg">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14 xl:gap-20">
          {/* ------------------------------------------------------ copy */}
          <div className="lg:col-span-6 xl:col-span-6">
            <Eyebrow>{content.eyebrow}</Eyebrow>

            <h1 className="mt-6 text-hero">
              {content.headlineLead}
              <span className="hero-accent block font-display italic text-charcoal-700">
                {content.headlineAccent}
              </span>
            </h1>

            <p className="lead mt-7 max-w-[46ch]">{content.description}</p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
              <Button href={bookingHref} size="lg" className="w-full sm:w-auto">
                {content.primaryCta}
              </Button>
              <Button
                href={`#${sectionIds.services}`}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {content.secondaryCta}
              </Button>
            </div>
          </div>

          {/* ----------------------------------------------------- visual */}
          <div className="lg:col-span-6 xl:col-span-6">
            <div className="relative mx-auto w-full max-w-[34rem] lg:max-w-none">
              {/* Offset gold hairline frame — the one decorative flourish.
                  Positioned with logical insets so it mirrors in RTL. */}
              <div
                aria-hidden
                className="absolute -bottom-3 start-3 top-3 -end-3 rounded-2xl border border-gold-300/70 sm:-bottom-4 sm:start-4 sm:top-4 sm:-end-4"
              />

              <figure className="relative overflow-hidden rounded-2xl shadow-lifted">
                <div className="relative aspect-[4/5] w-full sm:aspect-[3/4] lg:aspect-[4/5]">
                  <Image
                    src="/images/hero.jpg"
                    alt={content.imageAlt}
                    fill
                    priority
                    /* The frame is portrait while the source is landscape, so
                       `sizes` is inflated past the box width — object-cover
                       crops the sides and would otherwise soften the image. */
                    sizes="(min-width: 1280px) 57rem, (min-width: 1024px) 47rem, (min-width: 640px) 61rem, 170vw"
                    className="object-cover object-center"
                  />
                </div>
              </figure>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
