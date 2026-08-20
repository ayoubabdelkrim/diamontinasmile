export const locales = ["fr", "en", "ar"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fr";

/** Short labels shown in the language switcher. */
export const localeLabels: Record<Locale, string> = {
  fr: "FR",
  en: "EN",
  ar: "AR",
};

/** Full names, used for accessible labels and the `hreflang` of each link. */
export const localeNames: Record<Locale, string> = {
  fr: "Français",
  en: "English",
  ar: "العربية",
};

export const localeDirections: Record<Locale, "ltr" | "rtl"> = {
  fr: "ltr",
  en: "ltr",
  ar: "rtl",
};

/**
 * BCP-47 tags for Intl formatting. Arabic is pinned to Latin digits so dates
 * match the Latin digits used in the time slots.
 */
export const intlLocales: Record<Locale, string> = {
  fr: "fr-FR",
  en: "en-GB",
  ar: "ar-u-nu-latn",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getDirection(locale: Locale) {
  return localeDirections[locale];
}

/**
 * Swap the locale segment of a path, keeping the rest of the route intact.
 * `/fr/style-guide` + `en` -> `/en/style-guide`.
 */
export function localizePath(pathname: string, locale: Locale) {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = locale;
  } else {
    segments.unshift(locale);
  }

  return `/${segments.join("/")}`;
}
