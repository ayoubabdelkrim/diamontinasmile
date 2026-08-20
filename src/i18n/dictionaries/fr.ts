import type { Dictionary } from "../types";

export const fr: Dictionary = {
  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Services",
    gallery: "Galerie",
    contact: "Contact",
    booking: "Prendre rendez-vous",
    bookingShort: "Rendez-vous",
    navLabel: "Navigation principale",
    menuLabel: "Menu",
    openMenu: "Ouvrir le menu",
    closeMenu: "Fermer le menu",
    brandHome: "Diamontina Smile — accueil",
    tagline: "Clinique dentaire & esthétique du sourire",
    language: "Langue",
  },

  hero: {
    eyebrow: "Diamontina Smile",
    headlineLead: "Votre sourire,",
    headlineAccent: "notre signature.",
    description:
      "Une approche moderne de la dentisterie et de l’esthétique du sourire, pensée autour de votre confort et de votre confiance.",
    primaryCta: "Prendre rendez-vous",
    secondaryCta: "Découvrir nos services",
    imageAlt:
      "Une dentiste examine le sourire d’une patiente dans un cabinet Diamontina Smile",
  },

  about: {
    eyebrow: "À propos de Diamontina Smile",
    heading: "Une dentisterie pensée autour de votre sourire.",
    lead: "Chez Diamontina Smile, nous associons expertise dentaire, esthétique du sourire et attention personnalisée pour vous offrir une expérience moderne, confortable et adaptée à vos besoins.",
    body: "Chaque patient bénéficie d’une attention qui lui est propre : nous prenons le temps de comprendre vos attentes, d’expliquer chaque étape et d’avancer à votre rythme. L’objectif est double — préserver durablement votre santé bucco-dentaire et vous rendre un sourire dans lequel vous vous reconnaissez pleinement.",
    values: [
      {
        title: "Soins personnalisés",
        description: "Chaque sourire mérite une approche adaptée à ses besoins.",
      },
      {
        title: "Expertise & précision",
        description: "Une attention particulière portée à chaque détail du traitement.",
      },
      {
        title: "Confort & confiance",
        description: "Une expérience pensée pour vous mettre à l’aise à chaque étape.",
      },
    ],
    cta: "En savoir plus",
    imageAlt:
      "Une praticienne Diamontina Smile dans son cabinet, aux tons ivoire et rose poudré",
  },

  services: {
    eyebrow: "Nos services",
    heading: "Tout pour votre sourire.",
    lead: "Des soins dentaires aux traitements esthétiques, nous vous accompagnons avec une approche personnalisée.",
    cardCta: "Prendre rendez-vous",
    count: { one: "1 service", other: "{count} services" },
    categories: [
      {
        id: "soins-dentaires",
        name: "Soins dentaires",
        intro: "Les soins qui entretiennent la santé de votre bouche au quotidien.",
        items: [
          {
            id: "consultation",
            name: "Consultation & diagnostic",
            description:
              "Un premier échange et un examen complet pour comprendre vos besoins.",
          },
          {
            id: "detartrage",
            name: "Détartrage",
            description: "Un nettoyage professionnel pour retrouver des dents nettes.",
          },
          {
            id: "caries",
            name: "Traitement des caries",
            description: "La prise en charge des caries et la restauration de la dent.",
          },
          {
            id: "soins-courants",
            name: "Soins dentaires",
            description:
              "Les soins courants nécessaires à l’entretien de votre dentition.",
          },
          {
            id: "gencives",
            name: "Soins des gencives",
            description: "Une attention particulière portée à la santé de vos gencives.",
          },
          {
            id: "extraction",
            name: "Extraction dentaire",
            description: "Le retrait d’une dent lorsque cela s’avère nécessaire.",
          },
        ],
      },
      {
        id: "esthetique-dentaire",
        name: "Esthétique dentaire",
        intro:
          "Les traitements qui affinent la forme, la teinte et l’harmonie du sourire.",
        items: [
          {
            id: "blanchiment",
            name: "Blanchiment dentaire",
            description: "Un éclaircissement de la teinte de vos dents.",
          },
          {
            id: "facettes",
            name: "Facettes dentaires",
            description: "De fines coques posées sur la face visible des dents.",
          },
          {
            id: "composite",
            name: "Composite esthétique",
            description: "Des retouches en composite pour harmoniser forme et teinte.",
          },
          {
            id: "smile-design",
            name: "Smile Design",
            description: "La conception de votre sourire, pensée trait par trait.",
          },
          {
            id: "couronnes",
            name: "Couronnes",
            description: "Une restauration qui recouvre et protège la dent.",
          },
          {
            id: "protheses",
            name: "Prothèses dentaires",
            description: "Le remplacement des dents absentes.",
          },
          {
            id: "amelioration-sourire",
            name: "Amélioration esthétique du sourire",
            description: "Un ensemble de gestes pour affiner l’harmonie du sourire.",
          },
        ],
      },
      {
        id: "orthodontie",
        name: "Orthodontie",
        intro: "Le repositionnement des dents, avec des solutions discrètes.",
        items: [
          {
            id: "alignement",
            name: "Alignement des dents",
            description: "Le repositionnement progressif des dents.",
          },
          {
            id: "appareils",
            name: "Appareils dentaires",
            description: "Les dispositifs qui accompagnent le traitement.",
          },
          {
            id: "orthodontie-esthetique",
            name: "Solutions orthodontiques esthétiques",
            description: "Des options discrètes, pensées pour le quotidien.",
          },
        ],
      },
      {
        id: "dental-jewelry",
        name: "Smile & Dental Jewelry",
        intro: "Une signature personnelle, ajoutée avec délicatesse.",
        items: [
          {
            id: "jewelry",
            name: "Dental Jewelry",
            description: "Un bijou délicat posé sur la surface de la dent.",
          },
          {
            id: "decoration",
            name: "Décoration des dents",
            description: "Une touche décorative, pensée pour rester discrète.",
          },
          {
            id: "personnalisation",
            name: "Personnalisation du sourire",
            description: "Un sourire qui vous ressemble, jusqu’au détail.",
          },
        ],
      },
      {
        id: "esthetique-levres",
        name: "Esthétique des lèvres",
        intro: "La touche finale du sourire.",
        items: [
          {
            id: "glossage",
            name: "Glossage des lèvres",
            description: "Un soin de finition pour des lèvres brillantes.",
          },
        ],
      },
    ],
  },

  gallery: {
    eyebrow: "Notre galerie",
    heading: "Des sourires qui parlent d’eux-mêmes.",
    lead: "Découvrez l’univers Diamontina Smile à travers notre approche de l’esthétique dentaire et du sourire.",
    categories: [
      { id: "smile", label: "Sourire" },
      { id: "esthetique", label: "Esthétique dentaire" },
      { id: "cabinet", label: "Cabinet" },
      { id: "jewelry", label: "Dental Jewelry" },
      { id: "lips", label: "Lèvres" },
    ],
    items: [
      {
        id: "smile-01",
        title: "Le sourire Diamontina",
        description: "L’équilibre des lignes, pensé pour votre visage.",
        alt: "Gros plan d’un sourire dans le cabinet Diamontina Smile, fauteuil rose poudré et signature dorée au mur",
      },
      {
        id: "veneers-01",
        title: "Facettes & harmonie",
        description: "La forme et la teinte, ajustées avec précision.",
        alt: "Portrait d’une patiente souriante dans l’accueil de la clinique",
      },
      {
        id: "clinic-01",
        title: "Notre cabinet",
        description: "Un espace clair et calme, pensé pour votre confort.",
        alt: "Une praticienne examine une patiente souriante dans une salle de soins lumineuse",
      },
      {
        id: "smile-02",
        title: "Détail du sourire",
        description: "La finition, vue de très près.",
        alt: "Gros plan d’un sourire naturel dans le cabinet",
      },
      {
        id: "whitening-01",
        title: "Blanchiment",
        description: "Un éclaircissement mené au fauteuil.",
        alt: "Séance de blanchiment dentaire réalisée par une praticienne",
      },
    ],
    openImage: "Agrandir l’image : {title}",
    closeImage: "Fermer l’aperçu",
  },

  why: {
    eyebrow: "Pourquoi nous",
    heading: "Votre sourire, notre attention.",
    lead: "Une approche qui associe soins dentaires, esthétique du sourire et attention personnalisée pour vous accompagner dans chaque étape.",
    items: [
      {
        title: "Approche personnalisée",
        description:
          "Chaque prise en charge est pensée selon les besoins et les attentes du patient.",
      },
      {
        title: "Soins & esthétique",
        description:
          "Une vision globale qui réunit santé dentaire et esthétique du sourire.",
      },
      {
        title: "Attention aux détails",
        description:
          "Une attention particulière portée à chaque détail de votre expérience.",
      },
      {
        title: "Confort & confiance",
        description:
          "Un environnement pensé pour vous accueillir dans une atmosphère agréable et rassurante.",
      },
    ],
    imageAlt: "L’univers Diamontina Smile",
  },

  booking: {
    eyebrow: "Prendre rendez-vous",
    heading: "Réservons votre rendez-vous.",
    lead: "Choisissez une date et un horaire, laissez-nous vos coordonnées, et nous vous rappelons pour confirmer.",
    reassurance: [
      "Aucun compte nécessaire.",
      "Un seul patient par créneau.",
      "Nous vous rappelons pour confirmer votre rendez-vous.",
    ],
    stepDate: "Choisissez une date",
    stepTime: "Choisissez un horaire",
    stepDetails: "Vos coordonnées",
    today: "Aujourd’hui",
    closed: "Fermé",
    noSlots: "Aucun créneau disponible pour cette date.",
    slotTaken: "Créneau indisponible",
    slotsRemaining: "{count} places restantes",
    fields: {
      name: "Nom complet",
      namePlaceholder: "Votre nom et prénom",
      phone: "Numéro de téléphone",
      phonePlaceholder: "Votre numéro",
      service: "Service souhaité",
      servicePlaceholder: "Choisissez un service",
    },
    submit: "Envoyer la demande",
    submitting: "Envoi en cours…",
    errors: {
      name: "Veuillez indiquer votre nom complet.",
      phone: "Veuillez indiquer un numéro de téléphone.",
      phoneFormat: "Ce numéro ne semble pas valide.",
      service: "Veuillez choisir un service.",
      slot: "Veuillez choisir une date et un horaire.",
      summary: "Veuillez corriger les champs indiqués.",
      slotTaken:
        "Ce créneau vient d’être réservé. Merci de choisir un autre horaire.",
      submitFailed:
        "L’envoi de votre demande a échoué. Veuillez réessayer dans un instant.",
    },
    summary: {
      title: "Votre demande",
      date: "Date",
      time: "Heure",
      service: "Service",
      name: "Nom",
      status: "Statut",
    },
    status: {
      pending: "En attente",
      confirmed: "Confirmé",
      rejected: "Refusé",
    },
    confirmation: {
      title: "Votre demande de rendez-vous a bien été envoyée.",
      message:
        "Nous vous contacterons prochainement par téléphone pour confirmer votre rendez-vous.",
      note: "Votre demande est en attente de confirmation par la clinique.",
      again: "Faire une autre demande",
    },
  },
};
