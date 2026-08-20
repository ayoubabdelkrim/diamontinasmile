import type { Metadata } from "next";
import { Fraunces, Jost } from "next/font/google";
import "../../globals.css";

/**
 * A second root layout. The public site lives under `(site)/[locale]` and owns
 * its own `<html>`; the admin area is a separate document tree so it can set
 * its own language, metadata and chrome without inheriting the patient site.
 */

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

const jost = Jost({
  variable: "--font-jost",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Administration | Diamontina Smile",
  description: "Espace administrateur Diamontina Smile.",
  /* The admin area must never be indexed or followed. */
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="fr" dir="ltr" className={`${fraunces.variable} ${jost.variable} h-full antialiased`}>
      <body className="min-h-full bg-charcoal-900 text-on-dark">{children}</body>
    </html>
  );
}
