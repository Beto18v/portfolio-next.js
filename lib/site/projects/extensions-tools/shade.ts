import type { Project } from "../../../types";

const project: Project = {
  id: "shade",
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
    es: "Shade",
    en: "Shade",
  },
  description: {
    es: "Modo oscuro inteligente para Google Docs, Sheets y Slides que desacopla la interfaz del lienzo de trabajo, sumado a calibración óptica por sitio web (brillo, contraste y calidez) sin recargar la página.",
    en: "Intelligent dark mode for Google Docs, Sheets, and Slides decoupling toolbars from the document canvas, plus opt-in per-site optical calibration (brightness, contrast, warmth) without page reloads.",
  },
  image: "/projects/shade.svg",
  imageAlt: {
    es: "Captura de interfaz de la extensión Shade",
    en: "Interface preview of the Shade browser extension",
  },
  tags: [
    "TypeScript",
    "WXT Framework",
    "Manifest V3",
    "Google Workspace",
    "Zero-Flashbang",
    "Local-First",
    "Vite",
  ],
  links: {
    code: "https://github.com/Beto18v/browser-extensions",
    demo: "https://chromewebstore.google.com/detail/mdndikinaclijfhdifieggphelpfehaa",
    download:
      "https://github.com/Beto18v/browser-extensions/releases/download/shade%401.0.0/shade-1.0.0-chrome.zip",
  },
  demoLabel: {
    es: "Chrome Web Store",
    en: "Chrome Web Store",
  },
  featured: false,
  isProduction: true,
  category: "production",
  technicalDetails: {
    commercialImpact: {
      problem: {
        es: "Las extensiones genéricas de modo oscuro invierten arbitrariamente todo el contenido web, arruinando hojas de cálculo, desvaneciendo documentos de texto e invirtiendo los colores reales de presentaciones y gráficos.",
        en: "Generic dark mode extensions blindly invert all web content, breaking spreadsheets, washing out text documents, and destroying true color fidelity in presentations and graphics.",
      },
      solution: {
        es: "Motor de desacoplamiento para Google Workspace que oscurece barras de herramientas y menús mientras permite alternar el lienzo entre oscuro o color de papel original, con calibración óptica por sitio opt-in.",
        en: "Google Workspace hybrid canvas engine darkening toolbars and rulers while allowing instant canvas toggling between dark mode and true original paper colors, combined with opt-in per-site calibration.",
      },
      valueProposition: {
        es: "Protección visual sin alterar la fidelidad de diseño en Google Docs, Sheets y Slides, activación instantánea sin parpadeos blancos (document_start) y persistencia local sin rastreo.",
        en: "Eye strain reduction with zero distortion of artwork or spreadsheets, instant activation without white flashbangs (document_start), and persistent local settings with zero tracking.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Desarrollado con WXT 0.21.5, TypeScript y Vite sobre Chrome Manifest V3. Arquitectura zero-framework que manipula el DOM nativo con selectores especializados para Google Docs (canvas kix), Sheets (grid container) y Slides (punch viewer).",
        en: "Built with WXT 0.21.5, TypeScript, and Vite on Chrome Manifest V3. Zero-framework architecture manipulating native DOM with specialized adapters for Google Docs (kix canvas), Sheets (grid container), and Slides (punch viewer).",
      },
      components: [
        {
          name: "Adaptador Híbrido Google Workspace",
          role: {
            es: "Detección automática de docs.google.com con aislamiento selectivo de canvas.kix-canvas-tile-content (Docs), .grid-container (Sheets) y #pages / .punch-viewer-content (Slides).",
            en: "Automatic docs.google.com detection with selective isolation of canvas.kix-canvas-tile-content (Docs), .grid-container (Sheets), and #pages / .punch-viewer-content (Slides).",
          },
        },
        {
          name: "Motor Óptico Calibrado",
          role: {
            es: "4 preajustes ópticos (Carbon, Warm Paper para lectura diurna sin inversión, Night Shift y Crisp Dark) con ajuste fino de brillo, contraste (50-150%) y calidez (0-100%).",
            en: "4 optical presets (Carbon, Warm Paper daytime tint without inversion, Night Shift, and Crisp Dark) with real-time brightness, contrast (50-150%), and warmth (0-100%) calibration.",
          },
        },
        {
          name: "Inyección Zero-Flashbang",
          role: {
            es: "Inyección de estilos en document_start para neutralizar destellos blancos al cargar páginas nuevas, preservando colores nativos en imágenes, videos, canvas e iframes.",
            en: "Style injection at document_start eliminating white flashbangs upon navigation, while preserving natural colors across img, video, canvas, and iframe elements.",
          },
        },
        {
          name: "Persistencia Opt-In y Soporte Multilingüe",
          role: {
            es: "Activación voluntaria por dominio persistida en chrome.storage.local, sistema canónico de 6 idiomas y soporte completo de atajos de teclado (Alt+Shift+S, 1-4, C, R).",
            en: "Opt-in per-domain persistence in chrome.storage.local, 6-locale i18n system with SVG flags, and full keyboard navigation (Alt+Shift+S, 1-4, C, R).",
          },
        },
      ],
    },
    metrics: [
      {
        value: "0 ms",
        label: {
          es: "Latencia / Telemetría",
          en: "Network Lag / Telemetry",
        },
      },
      {
        value: "3",
        label: {
          es: "Suites Workspace (Docs, Sheets, Slides)",
          en: "Workspace Suites (Docs, Sheets, Slides)",
        },
      },
      {
        value: "4",
        label: {
          es: "Preajustes Ópticos Calibrados",
          en: "Calibrated Optical Presets",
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
