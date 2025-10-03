export type Locale = "fr" | "en"

export const translations = {
  fr: {
    nav: {
      home: "Accueil",
      services: "Services",
      about: "À propos",
      quote: "Soumission",
      contact: "Contact",
    },
    hero: {
      title: "Services professionnels d'entretien ménager",
      subtitle: "Votre partenaire d'excellence pour tous vos besoins en entretien",
      description:
        "PROCIRE offre des services d'entretien ménager de qualité supérieure pour les entreprises et résidences au Canada.",
      cta: "Demander une soumission",
      ctaSecondary: "Nos services",
    },
    services: {
      title: "Nos Services",
      subtitle: "Des solutions complètes pour tous vos besoins d'entretien",
      regular: {
        title: "Entretien ménager régulier",
        description:
          "Service d'entretien professionnel adapté à vos besoins quotidiens. Nous assurons la propreté et l'hygiène de vos espaces avec rigueur et professionnalisme.",
      },
      floor: {
        title: "Décapage et cirage du plancher",
        description:
          "Redonnez vie à vos planchers avec notre service spécialisé de décapage et cirage. Résultats durables et finition impeccable garantis.",
      },
      windows: {
        title: "Lavage des vitres",
        description:
          "Des vitres éclatantes de propreté pour un environnement lumineux. Service intérieur et extérieur disponible.",
      },
      carpets: {
        title: "Lavage des tapis",
        description:
          "Nettoyage en profondeur de vos tapis et moquettes. Élimination des taches, odeurs et allergènes pour un environnement sain.",
      },
      pressure: {
        title: "Lavage à pression",
        description:
          "Nettoyage extérieur haute pression pour façades, terrasses, stationnements et plus. Résultats spectaculaires garantis.",
      },
    },
    quote: {
      title: "Demander une soumission",
      subtitle: "Remplissez le formulaire ci-dessous et nous vous contacterons rapidement",
      firstName: "Prénom",
      lastName: "Nom",
      company: "Nom d'entreprise",
      email: "Courriel",
      phone: "Téléphone",
      service: "Service demandé",
      servicePlaceholder: "Sélectionnez un ou plusieurs services",
      message: "Message",
      messagePlaceholder: "Décrivez vos besoins...",
      submit: "Envoyer la demande",
      success: "Merci! Nous vous contacterons bientôt.",
      error: "Une erreur est survenue. Veuillez réessayer.",
    },
    about: {
      title: "À propos de PROCIRE",
      subtitle: "Votre partenaire de confiance",
      description:
        "Avec des années d'expérience dans l'industrie de l'entretien ménager, PROCIRE s'engage à fournir des services de qualité supérieure qui dépassent les attentes de nos clients.",
      values: {
        quality: {
          title: "Qualité",
          description: "Standards élevés et attention aux détails",
        },
        reliability: {
          title: "Fiabilité",
          description: "Service ponctuel et professionnel",
        },
        expertise: {
          title: "Expertise",
          description: "Équipe qualifiée et expérimentée",
        },
      },
    },
    footer: {
      description: "Services professionnels d'entretien ménager au Canada",
      rights: "Tous droits réservés.",
      services: "Services",
      company: "Entreprise",
      contact: "Contact",
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      quote: "Quote",
      contact: "Contact",
    },
    hero: {
      title: "Professional Cleaning Services",
      subtitle: "Your partner of excellence for all your maintenance needs",
      description: "PROCIRE offers superior quality cleaning services for businesses and residences across Canada.",
      cta: "Request a Quote",
      ctaSecondary: "Our Services",
    },
    services: {
      title: "Our Services",
      subtitle: "Complete solutions for all your maintenance needs",
      regular: {
        title: "Regular Maintenance",
        description:
          "Professional maintenance service tailored to your daily needs. We ensure cleanliness and hygiene of your spaces with rigor and professionalism.",
      },
      floor: {
        title: "Floor Stripping & Waxing",
        description:
          "Bring your floors back to life with our specialized stripping and waxing service. Guaranteed lasting results and impeccable finish.",
      },
      windows: {
        title: "Window Washing",
        description: "Sparkling clean windows for a bright environment. Interior and exterior service available.",
      },
      carpets: {
        title: "Carpet Cleaning",
        description:
          "Deep cleaning of your carpets and rugs. Removal of stains, odors and allergens for a healthy environment.",
      },
      pressure: {
        title: "Pressure Washing",
        description:
          "High-pressure exterior cleaning for facades, terraces, parking lots and more. Spectacular results guaranteed.",
      },
    },
    quote: {
      title: "Request a Quote",
      subtitle: "Fill out the form below and we will contact you shortly",
      firstName: "First Name",
      lastName: "Last Name",
      company: "Company Name",
      email: "Email",
      phone: "Phone",
      service: "Requested Service",
      servicePlaceholder: "Select one or more services",
      message: "Message",
      messagePlaceholder: "Describe your needs...",
      submit: "Send Request",
      success: "Thank you! We will contact you soon.",
      error: "An error occurred. Please try again.",
    },
    about: {
      title: "About PROCIRE",
      subtitle: "Your trusted partner",
      description:
        "With years of experience in the cleaning industry, PROCIRE is committed to providing superior quality services that exceed our clients' expectations.",
      values: {
        quality: {
          title: "Quality",
          description: "High standards and attention to detail",
        },
        reliability: {
          title: "Reliability",
          description: "Punctual and professional service",
        },
        expertise: {
          title: "Expertise",
          description: "Qualified and experienced team",
        },
      },
    },
    footer: {
      description: "Professional cleaning services in Canada",
      rights: "All rights reserved.",
      services: "Services",
      company: "Company",
      contact: "Contact",
    },
  },
}

export function getTranslations(locale: Locale) {
  return translations[locale]
}
