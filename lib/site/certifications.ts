import type { Locale, LocalizedText } from "../types";

export const certificationsPage = {
  badge: { es: "Formación", en: "Education" },
  title: { es: "Certificaciones", en: "Certifications" },
  subtitle: {
    es: "Formación continua y certificaciones profesionales",
    en: "Continuous learning and professional certifications",
  },
  back: { es: "Volver al inicio", en: "Back to home" },
  backToInstitutions: {
    es: "Volver a instituciones",
    en: "Back to institutions",
  },
  empty: {
    es: "No hay certificaciones disponibles por el momento.",
    en: "No certifications available at the moment.",
  },
  verify: { es: "Verificar certificado", en: "Verify certificate" },
  credential: { es: "Ver certificado", en: "View certificate" },
  pdf: { es: "PDF", en: "PDF" },
} satisfies Record<string, LocalizedText>;

export function certificationCount(count: number, locale: Locale): string {
  if (count === 1) {
    return locale === "es" ? "1 certificado" : "1 certificate";
  }
  return locale === "es" ? `${count} certificados` : `${count} certificates`;
}
