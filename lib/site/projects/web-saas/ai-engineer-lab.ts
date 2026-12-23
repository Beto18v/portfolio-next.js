import type { Project } from "../../../types";

const project: Project = {
  id: "ai-engineer-lab",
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
    es: "AI Engineer Laboratory",
    en: "AI Engineer Laboratory",
  },
  description: {
    es: "Plataforma interactiva de ingeniería de IA de cero a producción. Ejecuta simulaciones en tiempo real a 60fps en el navegador para entender desde tokenización y atención de Transformers hasta asistentes con búsqueda híbrida, agentes y guardrails sin API keys.",
    en: "Interactive zero-to-production AI engineering platform. Runs real-time 60fps browser simulations to master everything from tokenization and Transformer attention to hybrid search assistants, agent loops, and guardrails with zero API keys.",
  },
  image: "/projects/laboratory.png",
  imageAlt: {
    es: "Vista previa de la plataforma AI Engineer Laboratory en modo oscuro",
    en: "Preview of AI Engineer Laboratory platform in dark mode",
  },
  tags: [
    "Next.js 16",
    "React 19",
    "TypeScript",
    "Tailwind CSS v4",
    "Framer Motion",
    "60fps Simulation",
    "i18n",
  ],
  links: {
    code: "https://github.com/Beto18v/ai-engineer-lab",
    demo: "https://aienglab.vercel.app",
  },
  demoLabel: {
    es: "Ver sitio",
    en: "Visit Site",
  },
  featured: false,
  isProduction: true,
  category: "production",
  technicalDetails: {
    commercialImpact: {
      problem: {
        es: "Comprender o enseñar cómo funcionan internamente los modelos de lenguaje y sistemas en producción suele depender de teoría abstracta o demos costosas con API keys externas.",
        en: "Learning or teaching how LLMs and production AI systems work under the hood often relies on abstract theory or costly demos requiring external API keys.",
      },
      solution: {
        es: "Plataforma educativa interactiva con sistema de diseño Tactile Blueprint (Light/Dark), 7 laboratorios en vivo y roadmap Pro/Cloud que simulan cada etapa matemática y arquitectónica en tiempo real.",
        en: "Interactive educational platform built with a Tactile Blueprint (Light/Dark) design system, featuring 7 live labs and a Pro/Cloud roadmap simulating every mathematical and architectural stage in real time.",
      },
      valueProposition: {
        es: "Experimentación práctica inmediata a 60fps sin costo de tokens ni servidores, seguimiento de progreso local, analítica tipada con GA4 y captura de suscriptores vía Resend.",
        en: "Immediate 60fps hands-on experimentation with zero token cost or backend dependency, local progress tracking, typed GA4 analytics, and newsletter capture via Resend.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Desarrollada con Next.js 16 (App Router + Turbopack), React 19, TypeScript en modo estricto y Tailwind CSS v4. Implementa una arquitectura en capas que separa completamente los motores matemáticos puros de la capa de presentación.",
        en: "Built with Next.js 16 (App Router + Turbopack), React 19, strict TypeScript, and Tailwind CSS v4. Enforces a layered architecture cleanly decoupling pure mathematical simulation engines from the presentation layer.",
      },
      components: [
        {
          name: "Motores Determinísticos (src/core/)",
          role: {
            es: "Módulos TypeScript puros sin imports de React ni DOM: tokenizador subword, escalado Softmax con temperatura, matrices de atención Q/K/V, búsqueda híbrida BM25 + vectorial, FSM para agentes y evaluadores de guardrails.",
            en: "Pure TypeScript modules with zero React/DOM imports: subword tokenizer, Softmax temperature scaling, Q/K/V attention matrices, hybrid BM25 + vector search, bounded agent FSM, and guardrail evaluators.",
          },
        },
        {
          name: "Sistema de Diseño Tactile Blueprint",
          role: {
            es: "Primitivas reutilizables (HardwareCard, TactileButton, TactileSlider, StatusLed), soporte Light/Dark sincronizado y animaciones en Framer Motion compatibles con useReducedMotion.",
            en: "Reusable UI primitives (HardwareCard, TactileButton, TactileSlider, StatusLed), synchronized Light/Dark theming, and useReducedMotion-compliant Framer Motion transitions.",
          },
        },
        {
          name: "Rutas Dinámicas, SEO y Lead Capture",
          role: {
            es: "Páginas dinámicas /labs/[slug], generación de imágenes Open Graph por laboratorio (opengraph-image.tsx), sitemap/JSON-LD y endpoint /api/subscribe integrado con Resend Contacts y fallback local.",
            en: "Dynamic /labs/[slug] routes, per-lab Open Graph image generation (opengraph-image.tsx), sitemap/JSON-LD, and /api/subscribe route handler integrated with Resend Contacts and local fallback.",
          },
        },
        {
          name: "Puente de Ecosistema & i18n",
          role: {
            es: "Diccionarios tipados ES/EN con sincronización de lang y title en el documento, tracking de eventos en GA4 (@next/third-parties/google) y enlace directo al laboratorio compañero Agent Chaos Lab.",
            en: "Typed ES/EN dictionaries syncing document lang and title, typed GA4 event tracking (@next/third-parties/google), and direct companion bridge to Agent Chaos Lab.",
          },
        },
      ],
    },
    metrics: [
      {
        value: "7",
        label: {
          es: "Laboratorios Interactivos",
          en: "Live Interactive Labs",
        },
      },
      {
        value: "60 fps",
        label: {
          es: "Simulación Client-Side",
          en: "Client-Side Simulation",
        },
      },
      {
        value: "$0",
        label: { es: "Costo de API Keys", en: "External API Key Cost" },
      },
      {
        value: "100%",
        label: { es: "Ejecución en Navegador", en: "In-Browser Execution" },
      },
    ],
  },
};

export default project;
