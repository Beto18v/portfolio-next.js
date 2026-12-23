import type { LocalizedText } from "../types";

export const siteUrl = "https://nival.is-a.dev";
export const siteName = "Nicolas Valenzuela";
export const defaultRobots = "index, follow";

export const ogImage = {
  url: "/og-image.png",
  width: 1901,
  height: 911,
};

export const pageMetadata = {
  cv: {
    title: {
      es: "CV — Nicolás A. Valenzuela | Desarrollador AI & Full Stack",
      en: "CV — Nicolás A. Valenzuela | AI & Full Stack Developer",
    },
    description: {
      es: "CV profesional de Nicolás A. Valenzuela — Arquitecto de Sistemas de IA y Desarrollador Full Stack. Sistemas multi-agente, RAG, Next.js, FastAPI y SaaS en producción.",
      en: "Professional CV of Nicolás A. Valenzuela — AI Systems Architect & Full Stack Developer. Multi-agent systems, RAG, Next.js, FastAPI, production SaaS.",
    },
  },
  certifications: {
    title: {
      es: "Certificaciones | Nicolás Valenzuela",
      en: "Certifications | Nicolás Valenzuela",
    },
    description: {
      es: "Certificaciones profesionales y cursos completados por Nicolás Valenzuela — Desarrollo de IA, Ciberseguridad y más.",
      en: "Professional certifications and courses completed by Nicolás Valenzuela — AI Development, Cybersecurity, and more.",
    },
  },
  recommendation: {
    title: {
      es: "Deja una recomendación | Nicolás Valenzuela",
      en: "Leave a recommendation | Nicolás Valenzuela",
    },
    description: {
      es: "Comparte tu experiencia trabajando con Nicolás Valenzuela. Las recomendaciones se revisan y se publican en la sección de testimonios.",
      en: "Share your experience working with Nicolás Valenzuela. Recommendations are reviewed and published in the testimonials section.",
    },
  },
} satisfies Record<string, Record<"title" | "description", LocalizedText>>;
