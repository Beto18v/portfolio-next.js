import type { Project } from "../../../types";

const project: Project = {
  id: "prompt-drawer",
  sectionId: "extensions-tools",
  sectionBadge: {
    es: "Extensiones & Tools",
    en: "Extensions & Tools",
  },
  statusBadge: {
    es: "EN PRODUCCIÓN",
    en: "IN PRODUCTION",
  },
  title: {
    es: "Prompt Drawer",
    en: "Prompt Drawer",
  },
  description: {
    es: "Biblioteca local de prompts para ChatGPT, Claude y Gemini. Busca al instante, completa variables dinámicas como {{tema}} o {{tono}} antes de pegar y copia en menos de 5 segundos con total privacidad en tu navegador.",
    en: "Local prompt library for ChatGPT, Claude, and Gemini. Search instantly, fill dynamic variables like {{topic}} or {{tone}} before pasting, and copy in under 5 seconds with 100% browser privacy.",
  },
  image: "/projects/prompt-drawer.svg",
  imageAlt: {
    es: "Vista previa de la extensión Prompt Drawer",
    en: "Preview of Prompt Drawer browser extension",
  },
  tags: [
    "TypeScript",
    "WXT Framework",
    "Manifest V3",
    "Local-First",
    "Vite",
    "Vitest",
    "Chrome Storage",
    "i18n",
  ],
  links: {
    code: "https://github.com/Beto18v/browser-extensions",
    demo: "https://github.com/Beto18v/browser-extensions/releases/download/prompt-drawer%401.0.0/prompt-drawer-1.0.0-chrome.zip",
  },
  demoLabel: {
    es: "Descargar (ZIP)",
    en: "Download (ZIP)",
  },
  featured: false,
  isProduction: true,
  category: "production",
  technicalDetails: {
    commercialImpact: {
      problem: {
        es: "Los prompts de uso diario suelen dispersarse en notas externas o chats antiguos, obligando a buscar, editar parámetros manualmente y perder minutos antes de interactuar con la IA.",
        en: "Daily AI prompts get scattered across external notes or past chats, forcing manual search, parameter editing, and lost minutes before interacting with AI.",
      },
      solution: {
        es: "Extensión popup ultraligera (WXT + TypeScript nativo sin frameworks de UI) con búsqueda instantánea ponderada, resolución automática de variables dinámicas {{variable}} y categorización con color.",
        en: "Ultralight popup extension (WXT + native TypeScript with zero runtime UI frameworks) featuring weighted instant search, dynamic {{variable}} autofill, and custom colored categories.",
      },
      valueProposition: {
        es: "Acceso y copia de cualquier instrucción en menos de 5 segundos, operación 100% local sin telemetría ni servidores (chrome.storage.local) y cero latencia de red.",
        en: "Find and copy any prompt in under 5 seconds, 100% local operation with zero telemetry or cloud servers (chrome.storage.local), and zero network lag.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Desarrollada con WXT 0.21, TypeScript 5.9 y Vite 8 sobre Manifest V3. Cero dependencias de frameworks en runtime (DOM nativo manipulado con tipado estricto), persistencia local con chrome.storage.local y suite de 22 tests en Vitest.",
        en: "Built with WXT 0.21, TypeScript 5.9, and Vite 8 on Manifest V3. Zero UI framework dependencies in runtime (strictly-typed native DOM), local storage via chrome.storage.local, and a 22-test Vitest suite.",
      },
      components: [
        {
          name: "Motor de Variables Dinámicas",
          role: {
            es: "Detección en vivo con expresiones regulares de marcadores {{variable}}, modal de resolución con navegación por teclado y reemplazo atómico.",
            en: "Real-time regex detection of {{variable}} tokens, keyboard-navigable resolution modal, and atomic string substitution.",
          },
        },
        {
          name: "Búsqueda Instantánea Ponderada",
          role: {
            es: "Algoritmo local con prioridad por coincidencia exacta en título, subcadena, etiquetas y cuerpo sin dependencias externas.",
            en: "Local search algorithm prioritizing exact title match, title substring, tags, and body content without external dependencies.",
          },
        },
        {
          name: "Arquitectura Zero-Framework",
          role: {
            es: "Interfaz construida con TypeScript y APIs nativas del DOM, garantizando un bundle ultraligero y apertura instantánea del popup.",
            en: "Lightweight UI engineered with pure TypeScript and native DOM APIs, eliminating runtime framework overhead.",
          },
        },
        {
          name: "Almacenamiento Local & i18n",
          role: {
            es: "Persistencia en chrome.storage.local, soporte bilingüe (ES/EN) con detección automática y selector de tema claro/oscuro.",
            en: "Persistence via chrome.storage.local, bilingual ES/EN support with auto-detection, and manual/system dark mode toggle.",
          },
        },
      ],
    },
    metrics: [
      {
        value: "< 5s",
        label: { es: "Tiempo Búsqueda y Copia", en: "Search & Copy Time" },
      },
      {
        value: "22",
        label: {
          es: "Tests Unitarios (Vitest)",
          en: "Unit Tests (Vitest)",
        },
      },
      {
        value: "0 ms",
        label: {
          es: "Latencia / Telemetría",
          en: "Network Lag / Telemetry",
        },
      },
      {
        value: "100%",
        label: { es: "Privacidad Local", en: "Local Browser Privacy" },
      },
    ],
  },
};

export default project;
