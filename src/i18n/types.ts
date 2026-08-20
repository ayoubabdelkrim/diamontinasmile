/**
 * The shape every locale must provide. Adding a key here makes TypeScript
 * flag the locales that still need translating — no runtime translation,
 * no missing-string surprises.
 */

export interface NavDictionary {
  home: string;
  about: string;
  services: string;
  gallery: string;
  contact: string;
  booking: string;
  bookingShort: string;
  navLabel: string;
  menuLabel: string;
  openMenu: string;
  closeMenu: string;
  brandHome: string;
  tagline: string;
  language: string;
}

export interface HeroDictionary {
  eyebrow: string;
  headlineLead: string;
  headlineAccent: string;
  description: string;
  primaryCta: string;
  secondaryCta: string;
  imageAlt: string;
}

export interface ValuePoint {
  title: string;
  description: string;
}

export interface AboutDictionary {
  eyebrow: string;
  heading: string;
  lead: string;
  body: string;
  values: ValuePoint[];
  cta: string;
  imageAlt: string;
}

export interface ServiceItem {
  id: string;
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  name: string;
  intro: string;
  items: ServiceItem[];
}

export interface ServicesDictionary {
  eyebrow: string;
  heading: string;
  lead: string;
  /** Accessible label on each service card link. */
  cardCta: string;
  /** Service count shown on a collapsed category. `{count}` is substituted. */
  count: { one: string; other: string };
  categories: ServiceCategory[];
}

export interface GalleryItemCopy {
  /** Matches an entry id in `src/data/gallery.ts`. */
  id: string;
  title: string;
  description: string;
  alt: string;
}

export interface GalleryDictionary {
  eyebrow: string;
  heading: string;
  lead: string;
  /** Category labels, keyed by the ids in `src/data/gallery.ts`. Not all of
      them have photographs yet; the labels are ready for filtering later. */
  categories: { id: string; label: string }[];
  items: GalleryItemCopy[];
  /** Accessible label on each tile, `{title}` is substituted. */
  openImage: string;
  closeImage: string;
}

export interface WhyDictionary {
  eyebrow: string;
  heading: string;
  lead: string;
  items: ValuePoint[];
  /** Used once a real photograph replaces the branded placeholder panel. */
  imageAlt: string;
}

export interface BookingDictionary {
  eyebrow: string;
  heading: string;
  lead: string;
  reassurance: string[];
  stepDate: string;
  stepTime: string;
  stepDetails: string;
  today: string;
  closed: string;
  noSlots: string;
  slotTaken: string;
  /** Shown only when capacity is above 1. `{count}` is substituted. */
  slotsRemaining: string;
  fields: {
    name: string;
    namePlaceholder: string;
    phone: string;
    phonePlaceholder: string;
    service: string;
    servicePlaceholder: string;
  };
  submit: string;
  submitting: string;
  errors: {
    name: string;
    phone: string;
    phoneFormat: string;
    service: string;
    slot: string;
    summary: string;
    /** The chosen slot was confirmed for someone else in the meantime. */
    slotTaken: string;
    /** Network or database failure on submit. */
    submitFailed: string;
  };
  summary: {
    title: string;
    date: string;
    time: string;
    service: string;
    name: string;
    status: string;
  };
  status: { pending: string; confirmed: string; rejected: string };
  confirmation: { title: string; message: string; note: string; again: string };
}

export interface Dictionary {
  nav: NavDictionary;
  hero: HeroDictionary;
  about: AboutDictionary;
  services: ServicesDictionary;
  gallery: GalleryDictionary;
  why: WhyDictionary;
  booking: BookingDictionary;
}
