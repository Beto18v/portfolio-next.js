import type { Project } from "../../../types";

const project: Project = {
  id: "amplifier",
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
    es: "Amplifier",
    en: "Amplifier",
  },
  description: {
    es: "Amplificador de audio por pestaña y ecualizador de estudio hasta 600% con limitador dinámico anti-distorsión (DynamicsCompressorNode), 4 preajustes acústicos, memoria por dominio y cero telemetría.",
    en: "Tab-level audio amplifier and studio equalizer boosting volume up to 600% with a dynamic anti-distortion limiter (DynamicsCompressorNode), 4 acoustic presets, per-domain persistence, and zero telemetry.",
  },
  image: "/projects/amplifier.svg",
  imageAlt: {
    es: "Captura de interfaz de la extensión Amplifier",
    en: "Interface preview of the Amplifier browser extension",
  },
  tags: [
    "TypeScript",
    "WXT Framework",
    "Manifest V3",
    "Web Audio API",
    "Offscreen Document",
    "Local-First",
    "Vite",
    "Vitest",
  ],
  links: {
    code: "https://github.com/Beto18v/browser-extensions",
    demo: "https://chromewebstore.google.com/detail/mkelbgdminhkgimpmpncoonkopdhjboh",
    download:
      "https://github.com/Beto18v/browser-extensions/releases/download/amplifier%401.0.0/amplifier-1.0.0-chrome.zip",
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
        es: "Clases grabadas, conferencias, podcasts y transmisiones en vivo sufren frecuentemente de niveles inaudibles aun con el volumen del sistema al 100%, mientras que los amplificadores genéricos causan saturación, chasquidos y distorsión digital destructiva.",
        en: "Recorded lectures, conferences, podcasts, and livestreams frequently suffer from inaudible levels even at 100% system volume, while generic boosters cause harsh digital clipping, pops, and destructive distortion.",
      },
      solution: {
        es: "Pipeline de audio en Chrome Manifest V3 mediante tabCapture y un documento offscreen con DynamicsCompressorNode encadenado previo al GainNode, elevando la señal hasta 600% sin saturación de altavoces.",
        en: "Manifest V3 audio pipeline using tabCapture and an offscreen document with DynamicsCompressorNode chained before the GainNode, cleanly amplifying signals up to 600% without speaker clipping.",
      },
      valueProposition: {
        es: "Control de ganancia de 0% a 600% con 4 preajustes tonales de estudio (Voz, Graves, Noche, Normal), persistencia automática por dominio en chrome.storage.local y arquitectura 100% local sin telemetría ni servidores.",
        en: "0% to 600% gain control with 4 studio acoustic presets (Voice, Bass, Night, Normal), automatic per-domain memory in chrome.storage.local, and 100% local-first privacy with zero telemetry.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Construido con WXT 0.21.5, TypeScript 5.9 y Vite 8 sobre Chrome Manifest V3. Desacopla la interfaz en DOM nativo, un Service Worker coordinador con locks de exclusión mutua para tabCapture, y un documento offscreen dedicado para la Web Audio API.",
        en: "Built with WXT 0.21.5, TypeScript 5.9, and Vite 8 on Chrome Manifest V3. Decouples native DOM UI, an asynchronous Service Worker with tabCapture mutex locks, and a dedicated offscreen document running the Web Audio API graph.",
      },
      components: [
        {
          name: "Pipeline de Compresión Anti-Clipping",
          role: {
            es: "Cadena de audio que intercala DynamicsCompressorNode (-24dB, ratio 12, attack 3ms, release 250ms) previo al GainNode con rampa exponencial de 5ms para evitar chasquidos acústicos.",
            en: "Audio graph chaining DynamicsCompressorNode (-24dB threshold, 12 ratio, 3ms attack, 250ms release) before GainNode with 5ms exponential ramps to eliminate acoustic pops.",
          },
        },
        {
          name: "Gestión de Concurrencia Mutex en tabCapture",
          role: {
            es: "Control asíncrono por pestaña (tabCaptureLocks) que serializa solicitudes de captura, previene colisiones con streams activos de Chrome y gestiona reintentos limpios.",
            en: "Asynchronous per-tab mutex manager (tabCaptureLocks) serializing capture calls, eliminating Chrome stream collisions, and handling clean teardown retries.",
          },
        },
        {
          name: "Precalentamiento Offscreen y Rendimiento 60-120fps",
          role: {
            es: "Inicialización interactiva (latencyHint: interactive) con precalentamiento proactivo al abrir el popup, sincronización del slider vía requestAnimationFrame y cero retraso en el frame 0.",
            en: "Interactive audio context initialization with proactive offscreen prewarming on popup launch, requestAnimationFrame slider sync, and zero cold-start delay.",
          },
        },
        {
          name: "Ecualización Biquad y Persistencia por Dominio",
          role: {
            es: "Filtros BiquadFilterNode para realce vocal (+9dB @ 2.4kHz) y refuerzo de graves (+11dB @ 110Hz), con persistencia atómica por dominio en chrome.storage.local y soporte de 6 idiomas.",
            en: "BiquadFilterNode filters for vocal intelligibility (+9dB @ 2.4kHz) and bass boost (+11dB @ 110Hz), with atomic per-site storage in chrome.storage.local and 6-locale i18n.",
          },
        },
      ],
    },
    metrics: [
      {
        value: "600%",
        label: { es: "Ganancia Máxima Limpia", en: "Max Clean Gain" },
      },
      {
        value: "5 ms",
        label: {
          es: "Rampa de Transición Suave",
          en: "Smooth Transition Ramp",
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
        label: { es: "Operación Local-First", en: "Local-First Operation" },
      },
    ],
  },
};

export default project;
