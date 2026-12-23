import type { Project } from "../../../types";

const project: Project = {
  id: "operations-hub",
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
    es: "AI Engineering Operations Hub",
    en: "AI Engineering Operations Hub",
  },
  description: {
    es: "Suite interactiva de simuladores 3D para probar la resiliencia de sistemas y agentes de IA en producción. Permite inyectar fallos en tiempo real y activar defensas de arquitectura mientras monitoreas uptime, costos y telemetría.",
    en: "Interactive 3D simulator suite for stress-testing production AI systems and agent architectures. Inject real-time failures and toggle live architectural defenses while monitoring uptime, token cost, and telemetry.",
  },
  image: "/projects/operations.png",
  imageAlt: {
    es: "Vista previa del simulador 3D Agent Chaos Lab en AI Engineering Operations Hub",
    en: "Preview of the Agent Chaos Lab 3D simulator inside AI Engineering Operations Hub",
  },
  tags: [
    "React 19",
    "TypeScript",
    "Three.js",
    "React Three Fiber",
    "Tailwind CSS v4",
    "Vite 8",
    "3D Simulation",
  ],
  links: {
    code: "https://github.com/Beto18v/operations-hub",
    demo: "https://aiengoperations.vercel.app/",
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
        es: "Desplegar agentes autónomos sin pruebas de estrés expone a los negocios a caídas por picos de tráfico, bucles infinitos que disparan el gasto en tokens y fallos en cascada cuando una API externa deja de responder.",
        en: "Deploying autonomous agents without stress testing exposes businesses to outages during traffic spikes, infinite loops that burn token budgets, and cascading failures when external APIs go down.",
      },
      solution: {
        es: "Simulador visual 3D interactivo (Agent Chaos Lab) que permite inyectar escenarios de fallo (picos de tráfico, bucles, alucinaciones, caída de APIs) y activar defensas en caliente para observar la recuperación del sistema en vivo.",
        en: "Interactive 3D visual simulator (Agent Chaos Lab) enabling live failure injection (traffic floods, agent loops, hallucinations, API outages) and hot-swappable defenses to observe real-time system recovery.",
      },
      valueProposition: {
        es: "Validación visual e inmediata de patrones de resiliencia en producción (colas, rate-limiters, guardrails y circuit breakers) con telemetría en vivo sin arriesgar infraestructura real.",
        en: "Immediate visual validation of production resilience patterns (queues, rate-limiters, guardrails, and circuit breakers) with live telemetry and zero risk to real infrastructure.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Construida con React 19, TypeScript 7, Three.js (@react-three/fiber y @react-three/drei), Vite 8 y Tailwind CSS v4. Implementa una arquitectura modular de laboratorios cargados bajo demanda (React.lazy) sobre un motor determinístico aislado y testeado.",
        en: "Built with React 19, TypeScript 7, Three.js (@react-three/fiber and @react-three/drei), Vite 8, and Tailwind CSS v4. Implements a modular lazy-loaded lab architecture (React.lazy) powered by an isolated, unit-tested deterministic engine.",
      },
      components: [
        {
          name: "Motor de Simulación Aislado (simulationEngine.ts)",
          role: {
            es: "Lógica determinística de estado, métricas de uptime, consumo de tokens, índice de caos y reglas de mitigación desacopladas de la escena 3D y verificadas con tests unitarios (tsx --test).",
            en: "Deterministic state engine calculating uptime, token burn, chaos index, and defense mitigation rules, fully decoupled from the 3D scene and verified via unit tests (tsx --test).",
          },
        },
        {
          name: "Escena Isométrica 3D & Telemetry HUD",
          role: {
            es: "Renderizado en tiempo real con React Three Fiber (ChaosOfficeScene.tsx) representando nodos de entrada, orquestador central, razonamiento, herramientas y entrega junto al HUD de logs en vivo.",
            en: "Real-time rendering with React Three Fiber (ChaosOfficeScene.tsx) visualizing intake, central orchestrator, reasoning, tool execution, and delivery nodes alongside a live log HUD.",
          },
        },
        {
          name: "Arquitectura Modular Plug & Play",
          role: {
            es: "Registro dinámico (src/labs/registry.ts + src/data/labs.ts) y envoltorio LabViewportShell que aísla cada simulador en pantalla completa con carga diferida y sincronización de rutas.",
            en: "Dynamic registry (src/labs/registry.ts + src/data/labs.ts) and LabViewportShell wrapper isolating each fullscreen simulator with lazy loading and route synchronization.",
          },
        },
        {
          name: "Ecosistema Integrado & Automatización",
          role: {
            es: "Puente directo con AI Engineer Laboratory, analítica condicional en GA4 (VITE_GA_MEASUREMENT_ID) y script automatizado en Playwright (record-demo.mjs) para captura de demos.",
            en: "Direct ecosystem bridge to AI Engineer Laboratory, conditional GA4 analytics (VITE_GA_MEASUREMENT_ID), and automated Playwright script (record-demo.mjs) for demo recording.",
          },
        },
      ],
    },
    metrics: [
      {
        value: "3D / 60fps",
        label: {
          es: "Escena React Three Fiber",
          en: "React Three Fiber Scene",
        },
      },
      {
        value: "4",
        label: {
          es: "Vectores de Caos y Defensas",
          en: "Chaos & Defense Vectors",
        },
      },
      {
        value: "React.lazy",
        label: {
          es: "Carga Modular de Labs",
          en: "Modular Lab Lazy Loading",
        },
      },
      {
        value: "100%",
        label: {
          es: "Simulación en Navegador",
          en: "In-Browser Simulation",
        },
      },
    ],
  },
};

export default project;
