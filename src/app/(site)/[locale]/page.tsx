import { notFound } from "next/navigation";
import { BookingSection } from "@/components/booking";
import { About } from "@/components/site/about";
import { Gallery } from "@/components/site/gallery";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { Services } from "@/components/site/services";
import { Why } from "@/components/site/why";
import { getDictionary, isLocale } from "@/i18n";
import { getConfirmedTimes } from "@/lib/appointments";
import { buildDays, withSchedule } from "@/lib/booking";
import { getClinicSettings } from "@/lib/clinic-settings";

/* The booking schedule and its availability are read per request, so an
   admin's saved configuration and a just-confirmed appointment both take
   effect on the next page load rather than the next deploy. */
export const dynamic = "force-dynamic";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  /* Everything the booking client needs is resolved here, on the server, and
     handed down as props. The client must never invoke a server action during
     render: that updates the Router mid-render, which React rejects. */
  const settings = await getClinicSettings();
  const days = withSchedule(buildDays(), settings);

  /* The client derives the same default — the first open day — so the times
     prefetched here are the ones it needs on first paint. */
  const initialDay = days.find((day) => !day.closed) ?? null;
  const initialTimes = initialDay ? await getConfirmedTimes(initialDay.key) : [];

  return (
    <>
      <Navbar locale={locale} nav={dict.nav} />
      <main>
        <Hero content={dict.hero} />
        <About content={dict.about} />
        <Services content={dict.services} />
        <Gallery content={dict.gallery} />
        <Why content={dict.why} />
        <BookingSection
          locale={locale}
          content={dict.booking}
          services={dict.services}
          settings={settings}
          days={days}
          initialConfirmed={{ date: initialDay?.key ?? null, times: initialTimes }}
        />
      </main>
    </>
  );
}
