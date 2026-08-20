import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Almarai, Amiri, Fraunces, Jost } from "next/font/google";
import { getDirection, isLocale, locales } from "@/i18n";
import "../../globals.css";

/* Latin display face: a soft, optically-sized serif. Carries the luxury tone
   without the newsprint feel of a traditional Didone. */
const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
});

/* Latin text face: a geometric sans with tall, calm proportions. */
const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

/* Arabic display face: a refined Naskh that plays the role Fraunces plays in
   Latin — editorial, unhurried, clearly not a UI font. */
const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  display: "swap",
  weight: ["400", "700"],
});

/* Arabic text face: clean and highly legible at small sizes. */
const almarai = Almarai({
  variable: "--font-almarai",
  subsets: ["arabic"],
  display: "swap",
  weight: ["300", "400", "700"],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: {
    default: "Diamontina Smile | Premium Dental & Smile Aesthetics",
    template: "%s | Diamontina Smile",
  },
  description:
    "Diamontina Smile is a premium dental and smile aesthetics clinic, combining advanced clinical care with a calm, considered patient experience.",
};

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  if (!isLocale(locale)) notFound();

  return (
    <html
      lang={locale}
      dir={getDirection(locale)}
      className={`${fraunces.variable} ${jost.variable} ${amiri.variable} ${almarai.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">{children}</body>
    </html>
  );
}
