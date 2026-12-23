import type { LocalizedText } from "../types";

export const projectDetailModal = {
  codeRepo: { es: "Repositorio GitHub", en: "GitHub Repository" },
  codeFrontend: { es: "Código Frontend", en: "Frontend Code" },
  codeBackend: { es: "Código Backend", en: "Backend Code" },
  visitSite: { es: "Ver sitio", en: "Visit Site" },
  sectionFallback: { es: "Detalle Técnico", en: "Technical Specs" },
  inProduction: { es: "EN PRODUCCIÓN", en: "IN PRODUCTION" },
  downloadZip: { es: "Descargar (ZIP)", en: "Download (ZIP)" },
  technicalSpec: {
    es: "Especificación Técnica",
    en: "Technical Specification",
  },
  architectureTitle: {
    es: "[ 01 // ARQUITECTURA TÉCNICA ]",
    en: "[ 01 // TECHNICAL ARCHITECTURE ]",
  },
  activeModules: { es: "módulos activos", en: "active modules" },
  decisionsTitle: {
    es: "Decisiones de Ingeniería & Patrón de Diseño",
    en: "Engineering Decisions & Architecture Pattern",
  },
  keyModulesTitle: {
    es: "Módulos y Componentes Clave",
    en: "Key Modules & Components",
  },
  challengesTitle: {
    es: "Retos de Ingeniería Resueltos",
    en: "Engineering Challenges Solved",
  },
  commercialTitle: {
    es: "[ 02 // ENFOQUE COMERCIAL & IMPACTO DE NEGOCIO ]",
    en: "[ 02 // COMMERCIAL FOCUS & BUSINESS IMPACT ]",
  },
  problemTitle: {
    es: "Problema de Negocio / Pain Point",
    en: "Business Pain / Problem",
  },
  solutionTitle: {
    es: "Solución Técnica Implementada",
    en: "Technical Solution Applied",
  },
  valueTitle: {
    es: "Propuesta de Valor & Retorno de Inversión",
    en: "Value Proposition & Return on Investment",
  },
  metricsTitle: {
    es: "[ 03 // MÉTRICAS CLAVE DE RENDIMIENTO ]",
    en: "[ 03 // KEY PERFORMANCE METRICS ]",
  },
  stackTitle: {
    es: "[ 04 // STACK TECNOLÓGICO ]",
    en: "[ 04 // TECHNOLOGIES & STACK ]",
  },
} satisfies Record<string, LocalizedText>;

export const n8nWorkflowsModal = {
  fallbackTitle: { es: "Flujos n8n", en: "Workflows n8n" },
  fallbackDescription: {
    es: "Automatizaciones que trabajan solas a diario. Encuentran y filtran clientes potenciales, crean y programan publicaciones en LinkedIn y envían alertas inmediatas por Telegram ante cualquier error.",
    en: "Autonomous automations working daily: finds and filters potential leads, creates and schedules LinkedIn posts, and dispatches instant Telegram alerts upon errors.",
  },
  fallbackSection: { es: "IA & Automatización", en: "AI & Automation" },
  inProduction: { es: "EN PRODUCCIÓN", en: "IN PRODUCTION" },
  tagline: {
    es: "Flujos Autónomos · Hetzner VPS Self-Hosted",
    en: "Autonomous Workflows · Hetzner VPS Self-Hosted",
  },
  diagram: { es: "Diagrama", en: "Diagram" },
  download: { es: "Descargar", en: "Download" },
  nodesSuffix: { es: "nodos n8n", en: "n8n nodes" },
  stepsTitle: { es: "Pasos del flujo en n8n", en: "Workflow steps in n8n" },
  metricsTitle: { es: "Métricas de impacto", en: "Impact metrics" },
  copy: { es: "Copiar", en: "Copy" },
  copied: { es: "Copiado", en: "Copied" },
  techTitle: {
    es: "Tecnologías y Servicios Conectados",
    en: "Technologies & Connected Services",
  },
} satisfies Record<string, LocalizedText>;

export const n8nTechStack: string[] = [
  "n8n",
  "JavaScript",
  "Gemini API",
  "Google Places API",
  "Telegram Bot API",
  "Google Sheets",
  "Hetzner VPS",
  "Docker",
];
