import type { LocalizedText } from "../types";

export const recommendationCopy = {
  badge: { es: "Recomendación", en: "Recommendation" },
  title: { es: "Deja una recomendación", en: "Leave a recommendation" },
  subtitle: {
    es: "¿Hemos trabajado juntos? Cuéntame cómo fue tu experiencia. Revisaré tu recomendación y, si la apruebo, se publicará en la sección de testimonios.",
    en: "Have we worked together? Tell me about your experience. I will review your recommendation and, if approved, publish it in the testimonials section.",
  },
  name: { es: "Nombre o empresa", en: "Name or company" },
  namePlaceholder: { es: "Tu nombre o empresa", en: "Your name or company" },
  role: { es: "Rol o cargo", en: "Role or position" },
  rolePlaceholder: { es: "Ej. Ingeniero de software", en: "e.g. Software Engineer" },
  company: { es: "Empresa (opcional)", en: "Company (optional)" },
  companyPlaceholder: { es: "Nombre de la empresa", en: "Company name" },
  linkedin: { es: "Perfil de LinkedIn (opcional)", en: "LinkedIn profile (optional)" },
  linkedinPlaceholder: {
    es: "https://www.linkedin.com/in/tu-perfil",
    en: "https://www.linkedin.com/in/your-profile",
  },
  quote: { es: "Recomendación", en: "Recommendation" },
  quotePlaceholder: {
    es: "Cuéntame cómo fue trabajar conmigo, qué resolvimos juntos o qué destacarías de mi trabajo.",
    en: "Tell me what it was like working with me, what we solved together, or what you would highlight about my work.",
  },
  quoteHint: {
    es: "Mínimo 20 caracteres y máximo 800. Puedes escribirla en español o en inglés.",
    en: "At least 20 characters and up to 800. You can write it in Spanish or English.",
  },
  submitWhatsApp: { es: "Enviar por WhatsApp", en: "Send by WhatsApp" },
  back: { es: "Volver al inicio", en: "Back to home" },
  reviewNote: {
    es: "Tu recomendación se abrirá en WhatsApp. Solo debes enviar el mensaje.",
    en: "Your recommendation will open in WhatsApp. Just send the message.",
  },
  errorName: {
    es: "Escribe tu nombre o empresa (mínimo 2 caracteres).",
    en: "Enter your name or company (at least 2 characters).",
  },
  errorRole: {
    es: "Escribe tu rol o cargo (mínimo 2 caracteres).",
    en: "Enter your role or position (at least 2 characters).",
  },
  errorQuote: {
    es: "Escribe tu recomendación (mínimo 20 caracteres).",
    en: "Write your recommendation (at least 20 characters).",
  },
  errorLinkedin: {
    es: "Escribe una URL válida que empiece por http:// o https://",
    en: "Enter a valid URL starting with http:// or https://",
  },
  sentWhatsApp: {
    es: "Se abrió WhatsApp con la recomendación. Envía el mensaje para completarla.",
    en: "WhatsApp opened with the recommendation. Send the message to complete it.",
  },
  fallback: {
    es: "Si no se abrió, escríbeme por WhatsApp al",
    en: "If it did not open, message me on WhatsApp at",
  },
  messageHeader: {
    es: "Nueva recomendación para tu portafolio",
    en: "New recommendation for your portfolio",
  },
  messageCompany: { es: "Empresa", en: "Company" },
} satisfies Record<string, LocalizedText>;

export type RecommendationCopyKey = keyof typeof recommendationCopy;
