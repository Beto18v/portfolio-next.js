import type { Project } from "../../../types";

const project: Project = {
  id: "pianio",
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
    es: "Pianio",
    en: "Pianio",
  },
  description: {
    es: "Aprende y practica piano en el navegador con tus propios archivos MIDI (.mid) o teclado físico. Incluye modo espera interactivo (wait mode), lluvia de notas sincronizada y síntesis Web Audio de baja latencia.",
    en: "Learn and practice piano in your browser using custom MIDI files (.mid) or physical keyboards. Features an interactive wait mode, transport-synced note rain, and low-latency Web Audio synthesis.",
  },
  image: "/projects/pianio.jpg",
  imageAlt: {
    es: "Vista previa del proyecto Pianio",
    en: "Preview of Pianio project",
  },
  tags: [
    "Angular 21",
    "TypeScript",
    "Signals",
    "Web MIDI API",
    "Web Audio API",
    "@tonejs/midi",
    "SCSS",
    "Vitest",
    "Playwright",
  ],
  links: {
    code: "https://github.com/Beto18v/Pianio",
    demo: "https://pianio.vercel.app/",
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
        es: "Los sintetizadores y reproductores MIDI web suelen presentar latencia perceptible de audio, carecen de conexión plug-and-play con teclados físicos y no ofrecen modos pedagógicos para aprender canciones paso a paso.",
        en: "Virtual web synthesizers and MIDI players suffer from noticeable audio lag, lack plug-and-play integration with hardware keyboards, and fail to provide guided pedagogical practice modes.",
      },
      solution: {
        es: "Aplicación interactiva fullscreen que parsea archivos MIDI locales (.mid/.midi), proyecta teclado adaptativo con lluvia de notas (note rain), conecta teclados USB/Bluetooth y ofrece Modo Práctica (Wait Mode) que congela la canción hasta acertar la nota.",
        en: "Fullscreen interactive app parsing local MIDI files (.mid/.midi), projecting adaptive keyboards with note rain, integrating USB/Bluetooth hardware, and offering a Practice Wait Mode that pauses playback until correct keys are pressed.",
      },
      valueProposition: {
        es: "Práctica y aprendizaje musical inmediato en cualquier equipo sin instalar software pesado ni controladores adicionales, con soporte plug-and-play y optimizaciones de fluidez a 60 FPS.",
        en: "Instant musical practice and learning on any modern browser without heavy DAW installations or extra drivers, with plug-and-play support and 60 FPS performance optimizations.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Desarrollado en Angular 21 con Signals y componentes standalone. Parseo de archivos con @tonejs/midi, síntesis acústica en Web Audio API con buffers optimizados, pasarela Web MIDI con calibración de rango y suite de testing con Vitest y Playwright.",
        en: "Built with Angular 21 Signals and standalone components. MIDI parsing via @tonejs/midi, Web Audio API synthesis with optimized buffers, Web MIDI gateway with physical key range calibration, and Vitest/Playwright test suite.",
      },
      components: [
        {
          name: "Web MIDI Gateway & Hardware Calibration",
          role: {
            es: "Detección y conexión plug-and-play con teclados USB/Bluetooth, calibración de rango de teclas físicas y modo simulado para pruebas.",
            en: "Plug-and-play USB/Bluetooth keyboard detection, physical key range calibration, and simulated mock mode for hardware-less testing.",
          },
        },
        {
          name: "Web Audio Synthesizer & Guardrails",
          role: {
            es: "Síntesis polifónica con envolventes suaves, control dinámico de polifonía y seguimiento de frame-budget para canciones de alta densidad.",
            en: "Polyphonic synthesis with smooth envelopes, dynamic polyphony caps, and frame-budget tracking for dense note arrangements.",
          },
        },
        {
          name: "MIDI Parsing & Practice Engine",
          role: {
            es: "Parseo local de archivos .mid/.midi y lógica interactiva de espera (Wait Mode) que sincroniza la reproducción con el acierto del estudiante.",
            en: "Local .mid/.midi file parsing and interactive Wait Mode logic synchronizing playback speed to the student real-time key accuracy.",
          },
        },
        {
          name: "Visual Stage & Falling Note Rain",
          role: {
            es: "Escena gráfica reactiva gobernada por Angular Signals que proyecta la lluvia de notas vertical y el teclado iluminado en tiempo real.",
            en: "Reactive visual stage driven by Angular Signals rendering vertical falling note rain and illuminated interactive keys in real time.",
          },
        },
      ],
    },
    metrics: [
      {
        value: "< 10ms",
        label: {
          es: "Latencia de Respuesta",
          en: "Audio Response Latency",
        },
      },
      {
        value: "100%",
        label: { es: "Soporte MIDI Plug & Play", en: "MIDI Plug & Play" },
      },
    ],
  },
};

export default project;
