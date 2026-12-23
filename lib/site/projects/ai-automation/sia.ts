import type { Project } from "../../../types";

const project: Project = {
  id: "sia",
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
    es: "Buscador de Candidatos",
    en: "Candidate Search Engine",
  },
  modalTitle: {
    es: "Buscador de Candidatos y Asistente Comercial",
    en: "Candidate Search & Commercial Assistant",
  },
  description: {
    es: "Encuentra y califica a los mejores candidatos para cualquier vacante técnica en segundos. Lee hojas de vida con inteligencia artificial y genera una lista ordenada con los perfiles más aptos y una justificación clara de por qué encajan.",
    en: "Finds and scores top candidates for any technical vacancy in seconds. Uses AI to analyze resumes and delivers a ranked shortlist of qualified applicants with clear explanations of why they fit.",
  },
  image: "/projects/itssolutions.jpg",
  imageAlt: {
    es: "Vista previa del Buscador de Candidatos y Matcher IA de ITS Solutions",
    en: "Preview of the ITS Solutions AI Candidate Matcher and Search Engine",
  },
  tags: [
    "FastAPI",
    "LangGraph",
    "Python",
    "AWS Bedrock",
    "Qdrant",
    "Docker Compose",
    "RRF Ranking",
    "Cohere Embedding",
    "Pydantic",
  ],
  links: {
    demo: "https://itssolutions.co",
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
        es: "El filtrado manual de cientos de hojas de vida para vacantes técnicas genera cuellos de botella críticos, sesgos de evaluación y semanas de retraso en la selección de talento clave.",
        en: "Manually screening hundreds of resumes for technical vacancies causes critical bottlenecks, evaluation bias, and weeks of delay in hiring key talent.",
      },
      solution: {
        es: "Servicio backend autónomo que convierte requerimientos en lenguaje natural a búsquedas vectoriales, fusiona candidatos sin sesgo mediante RRF (k=60) y evalúa exhaustivamente los CVs en paralelo entregando shortlists con pros, contras y score técnico justificado.",
        en: "Autonomous backend service translating natural language job specs into vector queries, fusing candidate pools via RRF (k=60), and analyzing resumes in parallel to deliver justified shortlists with pros, cons, and objective fit scores.",
      },
      valueProposition: {
        es: "Reduce en más del 80% los tiempos de preselección técnica de candidatos y estandariza la evaluación objetiva de talento para clientes corporativos.",
        en: "Cuts technical pre-screening time by over 80% and standardizes objective candidate assessments for corporate recruitment.",
      },
    },
    technicalArchitecture: {
      description: {
        es: "Arquitectura asíncrona construida sobre FastAPI y un pipeline en LangGraph de 4 nodos en cadena (extractor_requerimiento -> ejecutor_bd_vectorial -> fusion_rrf -> cv_analyzer), desacoplada de límites de timeout mediante polling con TTL y streaming SSE.",
        en: "Asynchronous architecture built on FastAPI and a 4-node sequential LangGraph pipeline (extractor_requerimiento -> ejecutor_bd_vectorial -> fusion_rrf -> cv_analyzer), decoupled from timeout limits through TTL polling and SSE streaming.",
      },
      components: [
        {
          name: "Extractor Requerimiento",
          role: {
            es: "Normaliza la consulta del reclutador en esquema estructurado Pydantic con habilidades mandatorias y experiencia.",
            en: "Normalizes recruiter natural queries into structured Pydantic schemas with mandatory skills and experience.",
          },
        },
        {
          name: "Búsqueda Vectorial Qdrant",
          role: {
            es: "Recuperación sobre colección vectorial con embeddings multilingües de 1024 dimensiones (Cohere v3) con 2 chunks por CV.",
            en: "Retrieval across vector collections using 1024-dimension multilingual embeddings (Cohere v3) with 2 chunks per CV.",
          },
        },
        {
          name: "Fusión RRF (k=60)",
          role: {
            es: "Consolida y unifica el pool de candidatos recuperados eliminando sesgos de orden de consulta previa.",
            en: "Consolidates and scores candidate pools using Reciprocal Rank Fusion, eliminating prior query bias.",
          },
        },
        {
          name: "CV Analyzer Paralelo",
          role: {
            es: "Descarga en streaming (PDF/Word), extracción de texto y evaluación LLM con semáforos de concurrencia y backoff exponencial ante throttling de Bedrock.",
            en: "Streaming document download (PDF/Word), text extraction, and LLM scoring with concurrency semaphores and exponential backoff.",
          },
        },
      ],
      challengesSolved: [
        {
          es: "Superación del límite de 60s en CloudFront/ALB mediante endpoints asíncronos y almacén de jobs en memoria con TTL.",
          en: "Overcame 60s CloudFront/ALB timeout limits via decoupled asynchronous endpoints and in-memory TTL job store.",
        },
        {
          es: "Resiliencia ante throttling (HTTP 429) de AWS Bedrock mediante reintentos exponenciales con jitter y control estricto de concurrencia.",
          en: "Resilience against AWS Bedrock HTTP 429 throttling via exponential retries with jitter and strict concurrency controls.",
        },
      ],
    },
    metrics: [
      {
        value: "< 150ms",
        label: {
          es: "Latencia Búsqueda Vectorial",
          en: "Vector Search Latency",
        },
      },
      {
        value: "80%+",
        label: {
          es: "Ahorro Tiempo Screening",
          en: "Screening Time Saved",
        },
      },
      {
        value: "98",
        label: { es: "Tests Automatizados", en: "Automated Tests" },
      },
      {
        value: "1024",
        label: { es: "Dimensiones Cohere v3", en: "Cohere v3 Dimensions" },
      },
    ],
  },
};

export default project;
