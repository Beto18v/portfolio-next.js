import type { Project } from "../../../types";

const project: Project = {
  id: "tramite-facil",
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
    es: "TrámiteFácil",
    en: "TrámiteFácil",
  },
  description: {
    es: "Crea y descarga en segundos más de 15 documentos legales y laborales estándar para Colombia (cuentas de cobro, renuncias, contratos y tutelas). Gratis, sin registros y con total privacidad desde tu navegador.",
    en: "Draft and download 15+ standard Colombian legal and labor documents in seconds (invoices, resignation letters, contracts, petitions). Free, no sign-up required, and 100% private in your browser.",
  },
  image: "/projects/tramitefacil.jpg",
  imageAlt: {
    es: "Captura de pantalla de TrámiteFácil",
    en: "Screenshot of TrámiteFácil platform",
  },
  tags: [
    "React 19",
    "TypeScript",
    "Vite 8",
    "Tailwind CSS v4",
    "PWA",
    "Client-Side PDF",
    "Word (.docx)",
    "Local-First",
  ],
  links: {
    demo: "https://tramitefacil-hub.vercel.app/",
    code: "https://github.com/Beto18v/tramitefacil",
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
        es: "Redactar minutas y documentos jurídicos válidos en Colombia (cuentas de cobro con retenciones, cartas de renuncia con preaviso, contratos de arrendamiento, tutelas o derechos de petición) exige asesoría legal costosa o plantillas genéricas propensas a errores.",
        en: "Drafting legally compliant documents in Colombia (invoices with retentions, resignation letters with notice, lease agreements, petitions) requires costly legal advice or flawed generic templates.",
      },
      solution: {
        es: "Generador PWA 100% en el cliente que parametriza y previsualiza en tiempo real 15 plantillas jurídicas oficiales organizadas en 6 categorías, con cálculo automático de retenciones (ReteFuente, ReteICA) y exportación instantánea a PDF, Word (.docx) y texto plano.",
        en: "100% client-side PWA generator creating and previewing 15 official legal templates across 6 categories in real-time, with automated tax retention math (ReteFuente, ReteICA) and instant export to PDF, Word (.docx), and plain text.",
      },
      valueProposition: {
        es: "Acceso gratuito y confidencial para ciudadanos y pymes a costo $0 en servidores, sin registros, con privacidad total (los datos jamás salen del navegador) y reutilización de perfil con firma digitalizada.",
        en: "Free and confidential access for citizens and SMBs with $0 server cost, zero sign-up friction, total local privacy (data never leaves the browser), and reusable profile storage with digital signature.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Arquitectura Local-First y Offline-First en React 19 + TypeScript + Vite 8. Compilación documental en memoria del navegador mediante docx y jspdf, Service Workers para funcionamiento 100% desconectado y lógica tributaria colombiana.",
        en: "Local-First and Offline-First architecture in React 19 + TypeScript + Vite 8. In-browser document compilation via docx and jspdf, Service Workers for full offline capability, and integrated Colombian tax logic.",
      },
      components: [
        {
          name: "Compilación Documental Client-Side",
          role: {
            es: "Generación directa de archivos PDF (jspdf + html-to-image) y Word editable (docx) con tablas de firma invisibles en memoria del navegador.",
            en: "Direct generation of PDF (jspdf + html-to-image) and editable Word (docx) documents with invisible signature tables in browser memory.",
          },
        },
        {
          name: "Motor Jurídico & Tributario Colombiano",
          role: {
            es: "Cálculo paramétrico de ReteFuente, ReteICA y conversión automática de cifras a letras en Pesos M/CTE bajo normativa vigente (CST, Ley 820, Ley 1755).",
            en: "Parametric calculation of Colombian withholding taxes (ReteFuente, ReteICA) and automatic number-to-words currency conversion under current law.",
          },
        },
        {
          name: "PWA Service Worker Offline-First",
          role: {
            es: "Caché de activos estáticos vía vite-plugin-pwa para instalación como app nativa y funcionamiento completo sin conexión a internet.",
            en: "Static asset caching via vite-plugin-pwa enabling native app installation and full execution without internet access.",
          },
        },
        {
          name: "Perfil Reutilizable & Firma Digital",
          role: {
            es: "Almacenamiento local seguro de datos recurrentes del usuario y captura de firma manuscrita sobre canvas interactivo sin transmisión a la nube.",
            en: "Secure local storage for recurring user profile data and interactive canvas handwriting signature capture with zero cloud transmission.",
          },
        },
      ],
      challengesSolved: [
        {
          es: "Generación de PDFs de alta calidad tipográfica y documentos Word formalmente estructurados en el cliente respetando estándares de impresión A4 colombianos.",
          en: "Client-side high-resolution PDF rendering and structured Word generation adhering to official Colombian A4 print standards.",
        },
        {
          es: "Garantía de privacidad absoluta y costo $0 de infraestructura al no transmitir datos de identificación o financieros a ninguna API externa.",
          en: "Absolute privacy guarantee and $0 infrastructure cost with zero transmission of identification or financial data to any external API.",
        },
      ],
    },
    metrics: [
      {
        value: "15",
        label: { es: "Plantillas Legales", en: "Legal Templates" },
      },
      {
        value: "$0",
        label: { es: "Costo de Servidores", en: "Server Running Cost" },
      },
      {
        value: "100%",
        label: { es: "Operación Offline", en: "Offline Operation" },
      },
      {
        value: "0 ms",
        label: { es: "Fuga de Datos a Nube", en: "Cloud Data Leak" },
      },
    ],
  },
};

export default project;
