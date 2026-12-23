import type { Project } from "../../../types";

const project: Project = {
  id: "nunca-cierro",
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
    es: "Nunca Cierro",
    en: "Nunca Cierro",
  },
  description: {
    es: "Atención al cliente y ventas automáticas 24/7 en WhatsApp y web. Responde dudas, ofrece alternativas, agenda citas y captura prospectos al instante para que los negocios nunca pierdan una venta.",
    en: "24/7 automated sales and customer support for WhatsApp and web. Instantly answers questions, offers alternatives, books appointments, and captures leads so businesses never miss a customer.",
  },
  image: "/projects/nuncacierro.jpg",
  imageAlt: {
    es: "Vista previa del proyecto Nunca Cierro",
    en: "Preview of Nunca Cierro project",
  },
  tags: [
    "LangGraph",
    "FastAPI",
    "Python",
    "Next.js",
    "React",
    "OpenAI & Groq",
    "PostgreSQL",
    "Redis",
    "Evolution API",
    "Meta Cloud API",
    "Tailwind CSS v4",
    "Docker & Caddy",
  ],
  links: {
    code: "https://github.com/nunca-cierro/app.git",
    demo: "https://nuncacierro.com/",
  },
  demoLabel: {
    es: "Ver sitio",
    en: "Visit Site",
  },
  featured: true,
  isProduction: true,
  category: "production",
  technicalDetails: {
    commercialImpact: {
      problem: {
        es: "Los negocios de comercio y servicios pierden hasta el 50% de sus oportunidades de venta por demoras en respuesta en WhatsApp y canales digitales fuera del horario de oficina.",
        en: "Retail and service businesses lose up to 50% of sales opportunities due to delayed WhatsApp and digital channel responses outside business hours.",
      },
      solution: {
        es: "Agentes autónomos multi-canal que atienden consultas de catálogo, resuelven dudas frecuentes con la información del negocio, capturan datos de contacto y califican prospectos en tiempo real para entrega al equipo comercial.",
        en: "Multi-channel autonomous agents handling catalog queries, answering FAQs from the business knowledge base, capturing contact info, and qualifying leads in real time for human sales follow-up.",
      },
      valueProposition: {
        es: "Atención comercial continua los 365 días del año con cero tiempo de espera para el usuario final, configuración guiada en minutos (Wizard) y aislamiento de datos por negocio.",
        en: "Continuous 365-day commercial support with zero waiting time for end-users, guided onboarding Wizard, and strict per-tenant data isolation.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Monorepo con backend FastAPI (Python 3.12, SQLAlchemy 2.0 Async) y frontend Next.js 16 + React 19. Orquestación conversacional con LangGraph, motor multi-proveedor (OpenAI gpt-4o-mini y Groq LLaMA 3.3 70B), cifrado Fernet AES-128 para credenciales de canales y pasarelas de mensajería dual para WhatsApp (Evolution API y Meta Cloud API) más Telegram Bot.",
        en: "Monorepo featuring a FastAPI backend (Python 3.12, SQLAlchemy 2.0 Async) and Next.js 16 + React 19 frontend. Conversation orchestration via LangGraph, multi-provider LLM engine (OpenAI gpt-4o-mini and Groq LLaMA 3.3 70B), Fernet AES-128 credential encryption, and dual WhatsApp gateways (Evolution API and Meta Cloud API) plus Telegram Bot.",
      },
      components: [
        {
          name: "LangGraph Multi-LLM Engine",
          role: {
            es: "Máquinas de estado conversacionales con prompts versionados, base de conocimiento RAG por negocio y selección dinámica entre OpenAI y Groq.",
            en: "Stateful conversation engine with versioned business prompts, per-tenant RAG knowledge base, and dynamic OpenAI/Groq model switching.",
          },
        },
        {
          name: "Dual WhatsApp & Telegram Gateway",
          role: {
            es: "Soporte primario para Evolution API v2.x, alternativa oficial con Meta Cloud API v22.0 y bot interactivo de Telegram.",
            en: "Primary Evolution API v2.x support, official Meta Cloud API v22.0 alternative, and Telegram interactive bot gateway.",
          },
        },
        {
          name: "nc-dashboard & Security",
          role: {
            es: "Panel administrativo en Next.js 16 con Wizard de configuración (Negocio -> Agente IA -> Canal), cifrado Fernet de credenciales y autenticación JWT.",
            en: "Next.js 16 admin dashboard featuring onboarding Wizard (Business -> AI Agent -> Channel), Fernet credential encryption, and JWT auth.",
          },
        },
        {
          name: "VPS Hetzner & Caddy SSL",
          role: {
            es: "Stack contenerizado con Redis para colas y caché, PostgreSQL y reverse proxy Caddy con SSL automático y despliegue continuo vía GitHub Actions.",
            en: "Containerized stack with Redis for queues and caching, PostgreSQL, Caddy reverse proxy with auto-SSL, and GitHub Actions CI/CD to Hetzner VPS.",
          },
        },
      ],
      challengesSolved: [
        {
          es: "Aislamiento estricto de catálogos y prompts por negocio con cifrado simétrico Fernet para llaves de API y tokens de mensajería.",
          en: "Strict per-tenant catalog and prompt isolation with Fernet symmetric encryption for messaging tokens and API keys.",
        },
        {
          es: "Confiabilidad y robustez demostrada con 613 pruebas automatizadas en backend bajo pytest y suite frontend en Vitest.",
          en: "Demonstrated reliability backed by 613 automated backend tests under pytest and a frontend Vitest suite.",
        },
      ],
    },
    metrics: [
      {
        value: "24/7",
        label: { es: "Disponibilidad Activa", en: "Active Availability" },
      },
      {
        value: "613",
        label: { es: "Tests Automatizados", en: "Automated Tests" },
      },
      {
        value: "< 2s",
        label: { es: "Tiempo de Respuesta", en: "Average Response Time" },
      },
      {
        value: "100%",
        label: {
          es: "Aislamiento Multi-Tenant",
          en: "Multi-Tenant Isolation",
        },
      },
    ],
  },
};

export default project;
