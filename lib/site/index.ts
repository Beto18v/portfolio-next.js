import type { SiteConfig } from "../types";
import { contact, footer } from "./contact";
import { hero } from "./hero";
import { labels } from "./labels";
import { defaultLocale, locales, seo } from "./meta";
import { profile } from "./profile";
import { projects } from "./projects";
import { sections } from "./sections";
import { coreExpertise, skills } from "./skills";
import { stats } from "./stats";
import { testimonials } from "./testimonials";

export const siteConfig: SiteConfig = {
  locales,
  defaultLocale,
  seo,
  profile,
  hero,
  sections,
  coreExpertise,
  stats,
  skills,
  projects,
  testimonials,
  contact,
  footer,
  labels,
};
