import type { Project } from "../../../types";

const project: Project = {
  id: "dinerance",
  sectionId: "web-saas",
  sectionBadge: {
    es: "Web & SaaS",
    en: "Web & SaaS",
  },
  statusBadge: {
    es: "EN PRODUCCIÓN",
    en: "IN PRODUCTION",
  },
  title: {
    es: "Dinerance",
    en: "Dinerance",
  },
  description: {
    es: "Control financiero personal sin complicaciones. Registra gastos e ingresos, organiza presupuestos por categorías, proyecta tu saldo futuro a 30, 60 y 90 días e importa extractos bancarios en CSV con total privacidad.",
    en: "Hassle-free personal finance. Easily logs income and expenses, organizes budgets by category, forecasts 30, 60, and 90-day cashflow, and imports bank CSV statements with total privacy.",
  },
  image: "/projects/dinerance.jpg",
  imageAlt: {
    es: "Vista previa de Dinerance",
    en: "Preview of the Dinerance",
  },
  tags: [
    "Next.js",
    "FastAPI",
    "Python",
    "Azure",
    "PostgreSQL",
    "Supabase",
    "TypeScript",
    "React 19",
    "Tailwind CSS v4",
    "SQLAlchemy",
  ],
  links: {
    code: {
      frontend: "https://github.com/Beto18v/dinerance-dashboard.git",
      backend: "https://github.com/Beto18v/dinerance-api.git",
    },
    demo: "https://dinerance.vercel.app/",
  },
  demoLabel: {
    es: "Ver sitio",
    en: "Visit Site",
  },
  featured: true,
  isStar: true,
  isProduction: true,
  category: "production",
  technicalDetails: {
    commercialImpact: {
      problem: {
        es: "Las finanzas personales suelen gestionarse en hojas de cálculo desarticuladas o apps que mezclan transferencias con gastos reales, carecen de proyecciones a futuro y exponen la privacidad.",
        en: "Personal finances are often managed in disconnected spreadsheets or apps that conflate internal transfers with real expenses, lack forward projections, and risk user privacy.",
      },
      solution: {
        es: "Plataforma desacoplada con ledger operativo (separa transferencias y ajustes de ingresos/gastos), proyecciones de flujo de caja (safe-to-spend a 30/60/90 días), gestión atómica de obligaciones e ingesta de extractos CSV.",
        en: "Decoupled platform featuring an operational ledger (separating transfers and adjustments from real expenses), 30/60/90-day cashflow forecasts (safe-to-spend), atomic obligations, and CSV statement intake.",
      },
      valueProposition: {
        es: "Claridad financiera integral entre lo observado y lo proyectado, importación conciliada de extractos bancarios y confidencialidad garantizada mediante Row Level Security (RLS).",
        en: "Comprehensive financial clarity comparing observed ledger vs projected cashflow, reconciled bank statement imports, and guaranteed privacy via Row Level Security (RLS).",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Arquitectura desacoplada en dos repositorios: frontend en Next.js 16 (React 19, Tailwind CSS v4) desplegado en Vercel, backend REST en FastAPI desplegado en Microsoft Azure, y base de datos relacional PostgreSQL con RLS en Supabase.",
        en: "Decoupled architecture across two repositories: Next.js 16 frontend (React 19, Tailwind CSS v4) deployed on Vercel, FastAPI REST backend deployed on Microsoft Azure, and PostgreSQL relational database with RLS on Supabase.",
      },
      components: [
        {
          name: "Backend REST en Microsoft Azure",
          role: {
            es: "API asíncrona en FastAPI alojada en Azure con contratos Pydantic, migraciones Alembic y lógica de dominio estricta para ledger operativo y forecast.",
            en: "FastAPI async REST API hosted on Microsoft Azure with Pydantic contracts, Alembic migrations, and strict domain logic for operational ledger and cashflow forecasting.",
          },
        },
        {
          name: "Dashboard en Next.js 16",
          role: {
            es: "Frontend reactivo en React 19 con layout protegido, vistas de ledger, analytics mensual, caja futura y reconciliación CSV.",
            en: "Reactive React 19 frontend with protected layouts, ledger views, monthly analytics, future cashflow, and CSV modal.",
          },
        },
        {
          name: "Supabase & PostgreSQL RLS",
          role: {
            es: "Autenticación segura por JWT y políticas estrictas de Row Level Security garantizando aislamiento de datos por usuario en base de datos.",
            en: "Secure JWT authentication and strict Row Level Security policies guaranteeing tenant data isolation directly at the database level.",
          },
        },
        {
          name: "Ingesta & Conciliación CSV",
          role: {
            es: "Pipeline transaccional en dos fases (sesión de importación con vista previa, deduplicación básica y commit atómico al ledger).",
            en: "Two-phase transactional pipeline (import session with live preview, basic deduplication, and atomic ledger commit).",
          },
        },
      ],
    },
    metrics: [
      {
        value: "< 100ms",
        label: { es: "Latencia de Consulta", en: "Query Latency" },
      },
      {
        value: "100%",
        label: { es: "Aislamiento por RLS", en: "Row Level Security" },
      },
    ],
  },
};

export default project;
