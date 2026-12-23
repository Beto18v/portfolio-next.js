import type { Project } from "../../../types";

const project: Project = {
  id: "punto-frio",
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
    es: "Punto Frío M&C",
    en: "Punto Frío M&C",
  },
  description: {
    es: "Inventario y mostrador (POS) para tienda de licores y abarrotes: catálogo centralizado en la nube, precios por presentación (unidad, paquete, caja), alertas de stock, cobro rápido y resumen de caja. Funciona sin conexión y sincroniza con Supabase cuando hay red.",
    en: "Inventory and point-of-sale (POS) app for a liquor and grocery store: cloud-centralized catalog, per-presentation pricing (unit, pack, case), low-stock alerts, fast checkout, and cash summary. Works offline and syncs with Supabase when online.",
  },
  image: "/projects/puntofriomyc.png",
  imageAlt: {
    es: "Vista previa de Punto Frío M&C",
    en: "Preview of Punto Frío M&C",
  },
  tags: [
    "React 19",
    "TypeScript",
    "Vite",
    "Tailwind CSS v4",
    "Zustand",
    "Supabase",
    "PostgreSQL",
    "IndexedDB",
    "Offline-First",
    "POS",
  ],
  links: {},
  featured: false,
  isProduction: true,
  category: "production",
  technicalDetails: {
    commercialImpact: {
      problem: {
        es: "El control manual de existencias y precios en hojas de cálculo genera errores de inventario, quiebres de stock sin aviso y cobros inconsistentes en el mostrador de una tienda de licores y abarrotes.",
        en: "Manual stock and price tracking in spreadsheets causes inventory errors, unannounced stockouts, and inconsistent counter checkout for liquor and grocery stores.",
      },
      solution: {
        es: "App con catálogo centralizado en Supabase, precios por presentación (unidad, paquete y caja), alertas de stock bajo, cobro rápido en mostrador e historial de movimientos con resumen de caja. El apartado de inventario se protege con credenciales validadas en el servidor, mientras mostrador y resumen quedan abiertos para el uso diario.",
        en: "App with a Supabase-backed centralized catalog, per-presentation pricing (unit, pack, and case), low-stock alerts, fast counter checkout, and movement history with a cash summary. The inventory section is protected by server-validated credentials while the counter and summary stay open for daily use.",
      },
      valueProposition: {
        es: "Sincronización entre dispositivos con Supabase como única fuente de verdad y trabajo sin conexión: los cambios se guardan localmente en IndexedDB y se sincronizan al recuperar la red, eliminando el control manual en hojas de cálculo.",
        en: "Cross-device sync with Supabase as the single source of truth plus offline operation: changes are stored locally in IndexedDB and synced when connectivity returns, eliminating manual spreadsheet tracking.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "SPA construida con React 19, TypeScript y Vite, estilos en Tailwind CSS v4 y estado global en Zustand. Supabase (Postgres) como única fuente de verdad sin servidor propio, con RLS y políticas de acceso, y una cola de sincronización local en IndexedDB que reprocesa los cambios pendientes al volver la red.",
        en: "SPA built with React 19, TypeScript, and Vite, styled with Tailwind CSS v4, and global state managed by Zustand. Supabase (Postgres) as the single source of truth with no custom backend, RLS and access policies, plus a local IndexedDB sync queue that replays pending changes when connectivity returns.",
      },
      components: [
        {
          name: "Estado global con Zustand + Cola Offline",
          role: {
            es: "Store único que es la fuente de verdad del inventario: orquesta lecturas y escrituras contra Supabase, encola operaciones en IndexedDB cuando no hay red y las reprocesa al reconectar.",
            en: "Single store acting as the inventory source of truth: orchestrates reads and writes against Supabase, queues operations in IndexedDB while offline, and replays them on reconnect.",
          },
        },
        {
          name: "Módulo de Inventario",
          role: {
            es: "Alta, edición y eliminación de productos con precios por presentación, alertas de stock bajo, búsqueda y filtro por categoría en orden fijo y alfabético.",
            en: "Product create, edit, and delete with per-presentation pricing, low-stock alerts, search, and filtering by fixed category order and alphabetical sorting.",
          },
        },
        {
          name: "Mostrador (POS)",
          role: {
            es: "Cobro rápido navegando por categoría, carrito de venta y registro de la venta que refleja al instante el inventario y el resumen de caja.",
            en: "Fast checkout by category browsing, sales cart, and sale registration that instantly reflects into inventory and the cash summary.",
          },
        },
        {
          name: "Acceso Protegido & Portada",
          role: {
            es: "Validación de credenciales de inventario en el servidor (api/inventory-auth.js), portada con logo de la empresa y navegación directa a cada sección.",
            en: "Server-side inventory credential validation (api/inventory-auth.js), branded landing screen, and direct navigation to each section.",
          },
        },
      ],
      challengesSolved: [
        {
          es: "Coherencia entre modo offline y nube mediante una cola de sincronización en IndexedDB que encola altas, ediciones y ventas para reprocesarlas al recuperar la conectividad sin duplicados.",
          en: "Offline/cloud consistency via an IndexedDB sync queue that enqueues creates, edits, and sales for replay upon connectivity recovery without duplicates.",
        },
        {
          es: "Protección del inventario con validación de credenciales en el servidor manteniendo mostrador y resumen operativos en tienda sin fricción de login.",
          en: "Inventory protection through server-side credential validation while keeping counter and summary operational in-store with zero login friction.",
        },
      ],
    },
    metrics: [
      {
        value: "7",
        label: { es: "Categorías de Catálogo", en: "Catalog Categories" },
      },
      {
        value: "3",
        label: {
          es: "Presentaciones por Producto",
          en: "Prices per Presentation",
        },
      },
      {
        value: "100%",
        label: { es: "Operación Sin Conexión", en: "Offline Operation" },
      },
      {
        value: "0",
        label: { es: "Servidores Propios", en: "Custom Backend Servers" },
      },
    ],
  },
};

export default project;
