import { ar } from "./dictionaries/ar";
import { en } from "./dictionaries/en";
import { fr } from "./dictionaries/fr";
import type { Locale } from "./config";
import type { Dictionary } from "./types";

/**
 * Static, build-time dictionaries — no runtime machine translation. Every
 * locale is authored by hand and type-checked against `Dictionary`.
 */
const dictionaries: Record<Locale, Dictionary> = { fr, en, ar };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export * from "./config";
export type * from "./types";
