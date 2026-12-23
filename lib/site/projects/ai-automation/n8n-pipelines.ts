import type { Project } from "../../../types";

const project: Project = {
  id: "n8n-pipelines",
  sectionId: "ai-automation",
  sectionBadge: {
    es: "IA & Automatización",
    en: "AI & Automation",
  },
  statusBadge: {
    es: "EN PRODUCCIÓN",
    en: "IN PRODUCTION",
  },
  title: {
    es: "Flujos n8n",
    en: "Workflows n8n",
  },
  description: {
    es: "Automatizaciones que trabajan solas a diario. Encuentran y filtran clientes potenciales, crean y programan publicaciones en LinkedIn y envían alertas inmediatas por Telegram ante cualquier error.",
    en: "Autonomous automations working daily: finds and filters potential leads, creates and schedules LinkedIn posts, and dispatches instant Telegram alerts upon errors.",
  },
  image: "/projects/n8n-pipelines.svg",
  imageAlt: {
    es: "Diagrama de nodos de flujos de automatización en n8n",
    en: "n8n automation workflow nodes diagram",
  },
  tags: [
    "n8n (Self-Hosted)",
    "JavaScript",
    "Gemini API",
    "Google Places API",
    "Google Sheets",
    "LinkedIn API",
    "Telegram Bot",
    "Google Drive",
  ],
  links: {},
  featured: false,
  isProduction: true,
  category: "production",
};

export default project;
