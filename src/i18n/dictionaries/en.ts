import type { Dictionary } from "../types";

export const en: Dictionary = {
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    gallery: "Gallery",
    contact: "Contact",
    booking: "Book an appointment",
    bookingShort: "Book now",
    navLabel: "Main navigation",
    menuLabel: "Menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    brandHome: "Diamontina Smile — home",
    tagline: "Dental clinic & smile aesthetics",
    language: "Language",
  },

  hero: {
    eyebrow: "Diamontina Smile",
    headlineLead: "Your smile,",
    headlineAccent: "our signature.",
    description:
      "A modern approach to dentistry and smile aesthetics, built around your comfort and your confidence.",
    primaryCta: "Book an appointment",
    secondaryCta: "Explore our services",
    imageAlt:
      "A dentist examining a patient’s smile in a Diamontina Smile treatment room",
  },

  about: {
    eyebrow: "About Diamontina Smile",
    heading: "Dentistry designed around your smile.",
    lead: "At Diamontina Smile, we bring together dental expertise, smile aesthetics and personal attention to give you a modern, comfortable experience shaped around your needs.",
    body: "Every patient receives attention of their own: we take the time to understand what you are hoping for, to explain each step and to move at your pace. The goal is twofold — to protect your oral health for the long term, and to give you back a smile you fully recognise as yours.",
    values: [
      {
        title: "Personalised care",
        description: "Every smile deserves an approach suited to its own needs.",
      },
      {
        title: "Expertise & precision",
        description: "Close attention paid to every detail of the treatment.",
      },
      {
        title: "Comfort & confidence",
        description: "An experience designed to put you at ease at every stage.",
      },
    ],
    cta: "Learn more",
    imageAlt:
      "A Diamontina Smile practitioner in the clinic, in ivory and blush tones",
  },

  services: {
    eyebrow: "Our services",
    heading: "Everything for your smile.",
    lead: "From dental care to aesthetic treatments, we guide you with a personalised approach.",
    cardCta: "Book an appointment",
    count: { one: "1 service", other: "{count} services" },
    categories: [
      {
        id: "soins-dentaires",
        name: "Dental Care",
        intro: "The care that keeps your mouth healthy day to day.",
        items: [
          {
            id: "consultation",
            name: "Consultation & diagnosis",
            description:
              "A first conversation and a full examination to understand your needs.",
          },
          {
            id: "detartrage",
            name: "Scaling & cleaning",
            description: "A professional cleaning to leave your teeth fresh and clear.",
          },
          {
            id: "caries",
            name: "Cavity treatment",
            description: "Treating cavities and restoring the tooth.",
          },
          {
            id: "soins-courants",
            name: "General dental care",
            description: "The everyday care that keeps your teeth in good condition.",
          },
          {
            id: "gencives",
            name: "Gum care",
            description: "Focused attention on the health of your gums.",
          },
          {
            id: "extraction",
            name: "Tooth extraction",
            description: "Removing a tooth when it becomes necessary.",
          },
        ],
      },
      {
        id: "esthetique-dentaire",
        name: "Dental Aesthetics",
        intro: "Treatments that refine the shape, shade and harmony of your smile.",
        items: [
          {
            id: "blanchiment",
            name: "Teeth whitening",
            description: "Lightening the shade of your teeth.",
          },
          {
            id: "facettes",
            name: "Dental veneers",
            description: "Fine shells placed over the visible surface of the teeth.",
          },
          {
            id: "composite",
            name: "Aesthetic composite",
            description: "Composite work to harmonise shape and shade.",
          },
          {
            id: "smile-design",
            name: "Smile Design",
            description: "Your smile, designed line by line.",
          },
          {
            id: "couronnes",
            name: "Crowns",
            description: "A restoration that covers and protects the tooth.",
          },
          {
            id: "protheses",
            name: "Dental prosthetics",
            description: "Replacing missing teeth.",
          },
          {
            id: "amelioration-sourire",
            name: "Smile enhancement",
            description: "A set of refinements to bring the smile into harmony.",
          },
        ],
      },
      {
        id: "orthodontie",
        name: "Orthodontics",
        intro: "Repositioning the teeth, with discreet solutions.",
        items: [
          {
            id: "alignement",
            name: "Teeth alignment",
            description: "Gradually moving teeth into position.",
          },
          {
            id: "appareils",
            name: "Braces",
            description: "The appliances that carry the treatment.",
          },
          {
            id: "orthodontie-esthetique",
            name: "Aesthetic orthodontic solutions",
            description: "Discreet options, designed for everyday life.",
          },
        ],
      },
      {
        id: "dental-jewelry",
        name: "Smile & Dental Jewelry",
        intro: "A personal signature, added with a light touch.",
        items: [
          {
            id: "jewelry",
            name: "Dental Jewelry",
            description: "A delicate jewel set on the surface of the tooth.",
          },
          {
            id: "decoration",
            name: "Tooth decoration",
            description: "A decorative touch, kept deliberately discreet.",
          },
          {
            id: "personnalisation",
            name: "Smile personalisation",
            description: "A smile that looks like you, down to the detail.",
          },
        ],
      },
      {
        id: "esthetique-levres",
        name: "Lip Aesthetics",
        intro: "The finishing touch to your smile.",
        items: [
          {
            id: "glossage",
            name: "Lip glossing",
            description: "A finishing treatment for glossy lips.",
          },
        ],
      },
    ],
  },

  gallery: {
    eyebrow: "Our gallery",
    heading: "Smiles that speak for themselves.",
    lead: "Discover the Diamontina Smile experience through our approach to dental and smile aesthetics.",
    categories: [
      { id: "smile", label: "Smile" },
      { id: "esthetique", label: "Dental aesthetics" },
      { id: "cabinet", label: "The clinic" },
      { id: "jewelry", label: "Dental Jewelry" },
      { id: "lips", label: "Lips" },
    ],
    items: [
      {
        id: "smile-01",
        title: "The Diamontina smile",
        description: "Balanced lines, shaped around your face.",
        alt: "Close-up of a smile in the Diamontina Smile clinic, with a blush chair and gold signage",
      },
      {
        id: "veneers-01",
        title: "Veneers & harmony",
        description: "Shape and shade, adjusted with precision.",
        alt: "Portrait of a smiling patient in the clinic reception",
      },
      {
        id: "clinic-01",
        title: "Our clinic",
        description: "A bright, calm space designed for your comfort.",
        alt: "A practitioner examining a smiling patient in a bright treatment room",
      },
      {
        id: "smile-02",
        title: "Smile detail",
        description: "The finish, seen up close.",
        alt: "Close-up of a natural smile in the clinic",
      },
      {
        id: "whitening-01",
        title: "Whitening",
        description: "Lightening carried out in the chair.",
        alt: "A whitening session carried out by a practitioner",
      },
    ],
    openImage: "Enlarge image: {title}",
    closeImage: "Close preview",
  },

  why: {
    eyebrow: "Why us",
    heading: "Your smile, our attention.",
    lead: "An approach combining dental care, smile aesthetics and personalised attention at every step.",
    items: [
      {
        title: "Personalised approach",
        description:
          "Every course of treatment is shaped around the patient’s needs and expectations.",
      },
      {
        title: "Care & aesthetics",
        description:
          "A complete view that brings together dental health and smile aesthetics.",
      },
      {
        title: "Attention to detail",
        description: "Particular care given to every detail of your experience.",
      },
      {
        title: "Comfort & confidence",
        description:
          "An environment designed to welcome you in a pleasant, reassuring atmosphere.",
      },
    ],
    imageAlt: "The Diamontina Smile world",
  },

  booking: {
    eyebrow: "Book an appointment",
    heading: "Let’s book your appointment.",
    lead: "Pick a date and a time, leave us your details, and we will call you back to confirm.",
    reassurance: [
      "No account needed.",
      "One patient per time slot.",
      "We call you back to confirm your appointment.",
    ],
    stepDate: "Choose a date",
    stepTime: "Choose a time",
    stepDetails: "Your details",
    today: "Today",
    closed: "Closed",
    noSlots: "No time slots available for this date.",
    slotTaken: "Unavailable",
    slotsRemaining: "{count} places left",
    fields: {
      name: "Full name",
      namePlaceholder: "Your first and last name",
      phone: "Phone number",
      phonePlaceholder: "Your number",
      service: "Service",
      servicePlaceholder: "Choose a service",
    },
    submit: "Send request",
    submitting: "Sending…",
    errors: {
      name: "Please enter your full name.",
      phone: "Please enter a phone number.",
      phoneFormat: "This number does not look valid.",
      service: "Please choose a service.",
      slot: "Please choose a date and a time.",
      summary: "Please correct the highlighted fields.",
      slotTaken:
        "This time has just been taken. Please choose another one.",
      submitFailed:
        "Your request could not be sent. Please try again in a moment.",
    },
    summary: {
      title: "Your request",
      date: "Date",
      time: "Time",
      service: "Service",
      name: "Name",
      status: "Status",
    },
    status: {
      pending: "Pending",
      confirmed: "Confirmed",
      rejected: "Rejected",
    },
    confirmation: {
      title: "Your appointment request has been sent.",
      message:
        "We will contact you shortly by phone to confirm your appointment.",
      note: "Your request is awaiting confirmation by the clinic.",
      again: "Make another request",
    },
  },
};
