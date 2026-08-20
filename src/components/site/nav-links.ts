import type { NavDictionary } from "@/i18n/types";

/** In-page anchors stay language-neutral; only the labels are translated. */
export const sectionIds = {
  home: "accueil",
  about: "a-propos",
  services: "services",
  gallery: "galerie",
  contact: "contact",
  why: "pourquoi",
  booking: "rendez-vous",
} as const;

export const bookingHref = `#${sectionIds.booking}`;

export function getNavLinks(nav: NavDictionary) {
  return [
    { label: nav.home, href: `#${sectionIds.home}` },
    { label: nav.about, href: `#${sectionIds.about}` },
    { label: nav.services, href: `#${sectionIds.services}` },
    { label: nav.gallery, href: `#${sectionIds.gallery}` },
    { label: nav.contact, href: `#${sectionIds.contact}` },
  ];
}
