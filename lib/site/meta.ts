import type { Locale, SiteConfig } from "../types";

export const locales: Locale[] = ["es", "en"];
export const defaultLocale: Locale = "en";

export const seo: SiteConfig["seo"] = {
  title: {
    es: "Nicolas Valenzuela | AI Engineer & Full Stack Developer",
    en: "Nicolas Valenzuela | AI Engineer & Full Stack Developer",
  },
  description: {
    es: "Asistentes de IA, aplicaciones web, SaaS y automatizaciones que resuelven problemas reales y ahorran tiempo.",
    en: "AI assistants, web apps, SaaS, and automations that solve real problems and save time.",
  },
};
