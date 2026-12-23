import type { Contact, FooterConfig } from "../types";


export const contact: Contact = {
  email: "nicolasalbertov18@gmail.com",
  whatsapp: {
    countryCode: "57",
    number: "3124932822",
    defaultMessage: {
      es: "Vi tu portafolio y me interesa trabajar contigo",
      en: "I saw your portfolio and I am interested in working with you",
    },
  },
  booking: {
    label: {
      es: "Agenda una llamada de 15 min",
      en: "Book a 15-min call",
    },
    url: "https://calendly.com/nicolasalbertov18/discovery-call",
  },
};

export const footer: FooterConfig = {
  copyright: {
    es: "Todos los derechos reservados.",
    en: "All rights reserved.",
  },
  links: {
    github: {
      es: "GitHub",
      en: "GitHub",
    },
    linkedin: {
      es: "LinkedIn",
      en: "LinkedIn",
    },
  },
};
