import { SiteConfig } from "./types";

export const siteConfig: SiteConfig = {
  locales: ["es", "en"],
  defaultLocale: "en",
  seo: {
    title: {
      es: "Nicolas Valenzuela | AI Engineer & Full Stack Developer",
      en: "Nicolas Valenzuela | AI Engineer & Full Stack Developer",
    },
    description: {
      es: "Asistentes de IA, aplicaciones web, SaaS y automatizaciones que resuelven problemas reales y ahorran tiempo.",
      en: "AI assistants, web apps, SaaS, and automations that solve real problems and save time.",
    },
  },
  profile: {
    name: "Nicolas",
    status: {
      es: "en linea",
      en: "online",
    },
    role: {
      es: "AI & Full-Stack Software Engineer",
      en: "AI & Full-Stack Software Engineer",
    },
    tagline: {
      es: "Diseño y construyo asistentes de IA, aplicaciones web, SaaS y automatizaciones. Resuelvo problemas reales con soluciones prácticas que ahorran tiempo, dinero y reducen trabajo manual.",
      en: "I design and build AI assistants, web apps, SaaS, and automations. I solve real problems with practical solutions that save time, money, and reduce manual work.",
    },
    location: {
      es: "Colombia",
      en: "Colombia",
    },
    links: {
      github: "https://github.com/beto18v",
      linkedin: "https://www.linkedin.com/in/beto18v/",
    },
  },
  hero: {
    title: {
      es: "Nicolas Valenzuela",
      en: "Nicolas Valenzuela",
    },
    subtitle: {
      es: "Diseño y construyo asistentes de IA, aplicaciones web, SaaS y automatizaciones. Resuelvo problemas reales con soluciones prácticas que ahorran tiempo, dinero y reducen trabajo manual.",
      en: "I design and build AI assistants, web apps, SaaS, and automations. I solve real problems with practical solutions that save time, money, and reduce manual work.",
    },
    badge: {
      es: "IA, Web, SaaS & Automatización",
      en: "AI, Web, SaaS & Automation",
    },
    proof: [
      { es: "Asistentes de IA", en: "AI Assistants" },
      { es: "Aplicaciones web y SaaS", en: "Web Apps & SaaS" },
      { es: "Automatización de procesos", en: "Process Automation" },
      { es: "Integración con tus herramientas", en: "Tool Integrations" },
    ],
    primaryCTA: {
      label: {
        es: "Agendar llamada",
        en: "Book a call",
      },
      href: "https://calendly.com/nicolasalbertov18/discovery-call",
    },
    secondaryCTA: {
      label: {
        es: "GitHub",
        en: "GitHub",
      },
      href: "https://github.com/beto18v",
    },
  },
  sections: {
    skills: {
      id: "skills",
      nav: {
        es: "Especialización",
        en: "Expertise",
      },
      badge: {
        es: "Especialización",
        en: "Expertise",
      },
      title: {
        es: "Tecnologías y especialización",
        en: "Technologies & expertise",
      },
      subtitle: {
        es: "Las herramientas con las que construyo y las áreas en las que trabajo todos los días.",
        en: "The tools I build with and the areas I work in every day.",
      },
    },
    projects: {
      id: "projects",
      nav: {
        es: "Proyectos",
        en: "Projects",
      },
      badge: {
        es: "Proyectos",
        en: "Projects",
      },
      title: {
        es: "Proyectos en producción",
        en: "Production projects",
      },
      subtitle: {
        es: "Productos reales enfocados en UX, rendimiento y escalabilidad.",
        en: "Real products focused on UX, performance and scalability.",
      },
    },
    solutions: {
      id: "solutions",
      nav: {
        es: "Soluciones",
        en: "Solutions",
      },
      badge: {
        es: "Soluciones",
        en: "Solutions",
      },
      title: {
        es: "Qué puedo construir",
        en: "What I can build",
      },
      subtitle: {
        es: "Soluciones prácticas y escalables adaptadas a lo que realmente necesitas.",
        en: "Practical, scalable solutions tailored to what you actually need.",
      },
    },
    testimonials: {
      id: "testimonials",
      nav: {
        es: "Testimonios",
        en: "Testimonials",
      },
      badge: {
        es: "Testimonios",
        en: "Testimonials",
      },
      title: {
        es: "Lo que dicen quienes han trabajado conmigo",
        en: "What people say about working with me",
      },
      subtitle: {
        es: "Experiencias reales sobre ejecución, claridad técnica y entrega de soluciones funcionales.",
        en: "Real experiences on execution, technical clarity, and delivering functional solutions.",
      },
    },
    contact: {
      id: "contact",
      nav: {
        es: "Contacto",
        en: "Contact",
      },
      badge: {
        es: "Contacto",
        en: "Contact",
      },
      title: {
        es: "Construyamos algo que funcione de verdad",
        en: "Let's build something that truly works",
      },
      subtitle: {
        es: "¿Tienes una idea, una web o SaaS por lanzar, un agente de IA o un proceso repetitivo que automatizar? Hablemos en 15 minutos y revisamos cómo llevarlo a cabo.",
        en: "Have an idea, a web app or SaaS to launch, an AI agent, or a repetitive process to automate? Let's talk for 15 minutes and explore how to make it happen.",
      },
    },
    stats: {
      id: "stats",
      nav: {
        es: "Estadísticas",
        en: "Stats",
      },
      badge: {
        es: "Métricas",
        en: "Metrics",
      },
      title: {
        es: "En números",
        en: "By the numbers",
      },
    },
  },
  coreExpertise: {
    title: {
      es: "IA aplicada",
      en: "Applied AI",
    },
    description: {
      es: "Resuelvo problemas con IA, automatización e integraciones.",
      en: "I solve problems with AI, automation, and integrations.",
    },
    skills: [
      { es: "Agentes de IA", en: "AI agents" },
      { es: "Integración de IA", en: "AI integration" },
      { es: "Asistentes con tu información", en: "Knowledge assistants" },
      { es: "Automatización de flujos", en: "Workflow automation" },
      { es: "Conexión de herramientas", en: "Tool integration" },
      { es: "Diseño de APIs", en: "API design" },
      { es: "MCP", en: "MCP" },
      { es: "Automatización de procesos", en: "Process automation" },
    ],
  },
  stats: [
    {
      value: 2,
      suffix: "+",
      since: { year: 2024, month: 6 },
      dynamic: "experience",
      label: {
        es: "Años de experiencia",
        en: "Years of experience",
      },
      icon: "Briefcase",
    },
    {
      value: 4,
      suffix: "+",
      dynamic: "production_projects",
      label: {
        es: "Proyectos en producción",
        en: "Projects in production",
      },
      icon: "Rocket",
    },
    {
      value: 30,
      suffix: "+",
      dynamic: "skills_count",
      label: {
        es: "Tecnologías dominadas",
        en: "Technologies mastered",
      },
      icon: "Code2",
    },
    {
      value: 8,
      suffix: "+",
      dynamic: "total_projects",
      label: {
        es: "Proyectos completados",
        en: "Completed projects",
      },
      icon: "CheckCircle2",
    },
  ],
  skills: [
    {
      id: "frontend",
      title: {
        es: "Frontend",
        en: "Frontend",
      },
      skills: [
        { name: "React", icon: "FaReact", docsUrl: "https://react.dev" },
        {
          name: "Next.js",
          icon: "SiNextdotjs",
          docsUrl: "https://nextjs.org/docs",
          isFavorite: true,
        },
        {
          name: "TypeScript",
          icon: "SiTypescript",
          docsUrl: "https://www.typescriptlang.org/docs/",
        },
        {
          name: "Tailwind CSS",
          icon: "SiTailwindcss",
          docsUrl: "https://tailwindcss.com/docs",
        },
        {
          name: "shadcn/ui",
          icon: "SiShadcnui",
          docsUrl: "https://ui.shadcn.com/docs",
        },
        {
          name: "Framer Motion",
          icon: "SiFramer",
          docsUrl: "https://motion.dev",
        },
        {
          name: "JavaScript",
          icon: "SiJavascript",
          docsUrl: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
        },
        {
          name: "CSS3",
          icon: "SiCss3",
          docsUrl: "https://developer.mozilla.org/en-US/docs/Web/CSS",
        },
      ],
    },
    {
      id: "backend",
      title: {
        es: "Backend",
        en: "Backend",
      },
      skills: [
        {
          name: "FastAPI",
          icon: "SiFastapi",
          docsUrl: "https://fastapi.tiangolo.com/",
        },
        {
          name: "Python",
          icon: "SiPython",
          docsUrl: "https://docs.python.org/3/",
          isFavorite: true,
        },
        {
          name: "Node.js",
          icon: "SiNodedotjs",
          docsUrl: "https://nodejs.org/docs",
        },
        {
          name: "Java",
          icon: "FaCode",
          docsUrl: "https://docs.oracle.com/en/java/",
        },
        {
          name: "Spring Boot",
          icon: "SiSpringboot",
          docsUrl: "https://spring.io/projects/spring-boot#learn",
        },
        {
          name: "Laravel",
          icon: "SiLaravel",
          docsUrl: "https://laravel.com/docs",
        },
        {
          name: "REST APIs",
          icon: "FaNetworkWired",
          docsUrl: "https://restfulapi.net",
        },
        {
          name: "WebSockets",
          icon: "FaGlobe",
          docsUrl:
            "https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",
        },
      ],
    },
    {
      id: "ai-llm",
      title: {
        es: "IA aplicada",
        en: "Applied AI",
      },
      skills: [
        {
          name: "AI Agents",
          icon: "FaBrain",
          docsUrl: "https://platform.openai.com/docs/guides/agents",
        },
        {
          name: "LangGraph",
          icon: "FaCodeBranch",
          docsUrl: "https://langchain-ai.github.io/langgraph/",
        },
        {
          name: "RAG",
          icon: "FaDatabase",
          docsUrl: "https://python.langchain.com/docs/concepts/rag/",
        },
        {
          name: "LangChain",
          icon: "SiLangchain",
          docsUrl: "https://python.langchain.com/docs",
        },
        {
          name: "OpenAI API",
          icon: "SiOpenai",
          docsUrl: "https://platform.openai.com/docs",
        },
        {
          name: "Anthropic API",
          icon: "SiAnthropic",
          docsUrl: "https://docs.anthropic.com",
        },
        {
          name: "Tool Use",
          icon: "FaCogs",
          docsUrl: "https://platform.openai.com/docs/guides/function-calling",
        },
        {
          name: "MCP",
          icon: "FaExchangeAlt",
          docsUrl: "https://modelcontextprotocol.io/",
        },
      ],
    },
    {
      id: "databases",
      title: {
        es: "Bases de datos",
        en: "Databases",
      },
      skills: [
        {
          name: "PostgreSQL",
          icon: "SiPostgresql",
          docsUrl: "https://www.postgresql.org/docs/",
          isFavorite: true,
        },
        {
          name: "Supabase",
          icon: "SiSupabase",
          docsUrl: "https://supabase.com/docs",
        },
        { name: "Redis", icon: "SiRedis", docsUrl: "https://redis.io/docs" },
        {
          name: "Qdrant",
          icon: "FaDatabase",
          docsUrl: "https://qdrant.tech/documentation/",
        },
        {
          name: "MySQL",
          icon: "SiMysql",
          docsUrl: "https://dev.mysql.com/doc/",
        },
        {
          name: "SQLite",
          icon: "SiSqlite",
          docsUrl: "https://www.sqlite.org/docs.html",
        },
      ],
    },
    {
      id: "devops-cloud",
      title: {
        es: "DevOps y nube",
        en: "DevOps & cloud",
      },
      skills: [
        {
          name: "Docker",
          icon: "SiDocker",
          docsUrl: "https://docs.docker.com/",
        },
        { name: "Git", icon: "SiGit", docsUrl: "https://git-scm.com/doc" },
        {
          name: "GitHub",
          icon: "SiGithub",
          docsUrl: "https://docs.github.com",
        },
        {
          name: "GCP",
          icon: "SiGooglecloud",
          docsUrl: "https://cloud.google.com/docs",
        },
        { name: "Linux", icon: "SiLinux", docsUrl: "https://linux.org" },
        {
          name: "Vercel",
          icon: "SiVercel",
          docsUrl: "https://vercel.com/docs",
        },
        {
          name: "Cloudflare",
          icon: "SiCloudflare",
          docsUrl: "https://developers.cloudflare.com",
        },
        {
          name: "Hetzner",
          icon: "SiHetzner",
          docsUrl: "https://docs.hetzner.com",
        },
      ],
    },
    {
      id: "automation-data",
      title: {
        es: "Automatización & Datos",
        en: "Automation & Data",
      },
      skills: [
        { name: "n8n", icon: "SiN8N", docsUrl: "https://docs.n8n.io" },
        {
          name: "Playwright",
          icon: "FaGlobe",
          docsUrl: "https://playwright.dev/docs",
        },
        {
          name: "Selenium",
          icon: "SiSelenium",
          docsUrl: "https://www.selenium.dev/documentation",
        },
        {
          name: "Web Scraping",
          icon: "FaDatabase",
          docsUrl: "https://scrapy.org/",
        },
        {
          name: "UptimeRobot",
          icon: "FaHeartbeat",
          docsUrl: "https://uptimerobot.com",
        },
      ],
    },
  ],
  projects: [
    {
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
    },

    {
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
    },

    {
      id: "n8n-pipelines",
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
        es: "Flujos n8n",
        en: "Workflows n8n",
      },
      description: {
        es: "Automatizaciones que trabajan solas a diario. Encuentran y filtran clientes potenciales, crean y programan publicaciones en LinkedIn y envían alertas inmediatas por Telegram ante cualquier error.",
        en: "Autonomous automations working daily: finds and filters potential leads, creates and schedules LinkedIn posts, and dispatches instant Telegram alerts upon errors.",
      },
      image: "/projects/n8n-pipelines.svg",
      imageAlt: {
        es: "Diagrama de nodos de flujos de automatización en n8n",
        en: "n8n automation workflow nodes diagram",
      },
      tags: [
        "n8n (Self-Hosted)",
        "JavaScript",
        "Gemini API",
        "Google Places API",
        "Google Sheets",
        "LinkedIn API",
        "Telegram Bot",
        "Google Drive",
      ],
      links: {},
      featured: false,
      isProduction: true,
      category: "production",
    },

    {
      id: "dinerance",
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
        es: "Dinerance",
        en: "Dinerance",
      },
      description: {
        es: "Control financiero personal sin complicaciones. Registra gastos e ingresos, organiza presupuestos por categorías, proyecta tu saldo futuro a 30, 60 y 90 días e importa extractos bancarios en CSV con total privacidad.",
        en: "Hassle-free personal finance. Easily logs income and expenses, organizes budgets by category, forecasts 30, 60, and 90-day cashflow, and imports bank CSV statements with total privacy.",
      },
      image: "/projects/dinerance.jpg",
      imageAlt: {
        es: "Vista previa de Dinerance",
        en: "Preview of the Dinerance",
      },
      tags: [
        "Next.js",
        "FastAPI",
        "Python",
        "Azure",
        "PostgreSQL",
        "Supabase",
        "TypeScript",
        "React 19",
        "Tailwind CSS v4",
        "SQLAlchemy",
      ],
      links: {
        code: {
          frontend: "https://github.com/Beto18v/dinerance-dashboard.git",
          backend: "https://github.com/Beto18v/dinerance-api.git",
        },
        demo: "https://dinerance.vercel.app/",
      },
      demoLabel: {
        es: "Ver sitio",
        en: "Visit Site",
      },
      featured: true,
      isStar: true,
      isProduction: true,
      category: "production",
      technicalDetails: {
        commercialImpact: {
          problem: {
            es: "Las finanzas personales suelen gestionarse en hojas de cálculo desarticuladas o apps que mezclan transferencias con gastos reales, carecen de proyecciones a futuro y exponen la privacidad.",
            en: "Personal finances are often managed in disconnected spreadsheets or apps that conflate internal transfers with real expenses, lack forward projections, and risk user privacy.",
          },
          solution: {
            es: "Plataforma desacoplada con ledger operativo (separa transferencias y ajustes de ingresos/gastos), proyecciones de flujo de caja (safe-to-spend a 30/60/90 días), gestión atómica de obligaciones e ingesta de extractos CSV.",
            en: "Decoupled platform featuring an operational ledger (separating transfers and adjustments from real expenses), 30/60/90-day cashflow forecasts (safe-to-spend), atomic obligations, and CSV statement intake.",
          },
          valueProposition: {
            es: "Claridad financiera integral entre lo observado y lo proyectado, importación conciliada de extractos bancarios y confidencialidad garantizada mediante Row Level Security (RLS).",
            en: "Comprehensive financial clarity comparing observed ledger vs projected cashflow, reconciled bank statement imports, and guaranteed privacy via Row Level Security (RLS).",
          },
        },
        technicalArchitecture: {
          description: {
            es: "Arquitectura desacoplada en dos repositorios: frontend en Next.js 16 (React 19, Tailwind CSS v4) desplegado en Vercel, backend REST en FastAPI desplegado en Microsoft Azure, y base de datos relacional PostgreSQL con RLS en Supabase.",
            en: "Decoupled architecture across two repositories: Next.js 16 frontend (React 19, Tailwind CSS v4) deployed on Vercel, FastAPI REST backend deployed on Microsoft Azure, and PostgreSQL relational database with RLS on Supabase.",
          },
          components: [
            {
              name: "Backend REST en Microsoft Azure",
              role: {
                es: "API asíncrona en FastAPI alojada en Azure con contratos Pydantic, migraciones Alembic y lógica de dominio estricta para ledger operativo y forecast.",
                en: "FastAPI async REST API hosted on Microsoft Azure with Pydantic contracts, Alembic migrations, and strict domain logic for operational ledger and cashflow forecasting.",
              },
            },
            {
              name: "Dashboard en Next.js 16",
              role: {
                es: "Frontend reactivo en React 19 con layout protegido, vistas de ledger, analytics mensual, caja futura y reconciliación CSV.",
                en: "Reactive React 19 frontend with protected layouts, ledger views, monthly analytics, future cashflow, and CSV modal.",
              },
            },
            {
              name: "Supabase & PostgreSQL RLS",
              role: {
                es: "Autenticación segura por JWT y políticas estrictas de Row Level Security garantizando aislamiento de datos por usuario en base de datos.",
                en: "Secure JWT authentication and strict Row Level Security policies guaranteeing tenant data isolation directly at the database level.",
              },
            },
            {
              name: "Ingesta & Conciliación CSV",
              role: {
                es: "Pipeline transaccional en dos fases (sesión de importación con vista previa, deduplicación básica y commit atómico al ledger).",
                en: "Two-phase transactional pipeline (import session with live preview, basic deduplication, and atomic ledger commit).",
              },
            },
          ],
        },
        metrics: [
          {
            value: "< 100ms",
            label: { es: "Latencia de Consulta", en: "Query Latency" },
          },
          {
            value: "100%",
            label: { es: "Aislamiento por RLS", en: "Row Level Security" },
          },
        ],
      },
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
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
    },

    {
      title: {
        es: "Adoptafacil",
        en: "Adoptafacil",
      },
      description: {
        es: "Plataforma full-stack para conectar personas con mascotas en adopción, flujo asistido por un chatbot de IA, búsqueda de refugios por geolocalización, gestión de solicitudes y procesamiento de pagos integrado con Wompi.",
        en: "Full-stack platform connecting people with pets available for adoption, AI chatbot-guided flow, shelter search by geolocation, adoption request management, and integrated payment processing with Wompi.",
      },
      image: "/projects/legacy/adoptafacil.jpg",
      imageAlt: {
        es: "Vista previa del proyecto Adoptafacil",
        en: "Preview of Adoptafacil project",
      },
      tags: [
        "FastAPI",
        "React",
        "PostgreSQL",
        "Docker",
        "Groq",
        "Laravel",
        "TypeScript",
        "Tailwind",
        "Wompi",
      ],
      links: {
        code: {
          frontend: "https://github.com/Beto18v/AdoptaFacil-Deploy.git",
          backend: "https://github.com/Beto18v/Chatbot-service-Prod.git",
        },
      },
      featured: true,
      category: "academic",
    },

    {
      title: {
        es: "Canva App",
        en: "Canva App",
      },
      description: {
        es: "Editaste un diseño en Canva y necesitás aplicar el mismo cambio a 50 más. Esta herramienta conecta Canva con Google Drive y Sheets para procesar diseños en lote — lo que tomaba horas ahora toma minutos. Ideal para equipos de marketing que manejan volumen.",
        en: "You edited one design in Canva and need the same change across 50 more. This tool connects Canva with Google Drive and Sheets to batch process designs — what took hours now takes minutes. Built for marketing teams handling volume.",
      },
      image: "/projects/legacy/canva-app.jpg",
      imageAlt: {
        es: "Vista previa del proyecto Canva App",
        en: "Preview of Canva App project",
      },
      tags: [
        "React",
        "TypeScript",
        "Node.js",
        "Webpack",
        "Canva API",
        "Cloudinary",
        "Google Drive API",
        "Google Sheets API",
        "Google Apps Script",
      ],
      links: {
        code: "https://github.com/Beto18v/Canva-app",
      },
      featured: true,
      category: "academic",
    },

    {
      title: {
        es: "Video Programador",
        en: "Video Programmer",
      },
      description: {
        es: "Subir, programar y organizar videos en múltiples canales de YouTube desde un solo lugar. Video Programador automatiza todo el pipeline — sube contenido, lo programa en el momento óptimo y mantiene todo organizado. Escala con la cantidad de canales que manejes.",
        en: "Upload, schedule and organize videos across multiple YouTube channels from one place. Video Programmer automates the entire pipeline — uploads content, schedules it at the right time and keeps everything organized. Scales with however many channels you run.",
      },
      image: "/projects/legacy/video-programmer.jpg",
      imageAlt: {
        es: "Vista previa del proyecto Video Programador",
        en: "Preview of Video Programmer project",
      },
      tags: [
        "Laravel",
        "React",
        "TypeScript",
        "Shadcn/ui",
        "Tailwind",
        "Zod",
        "YouTube API v3",
      ],
      links: {
        code: "https://github.com/Beto18v/Video-Programmer",
      },
      featured: true,
      category: "academic",
    },
  ],
  testimonials: [
    {
      id: "rec-1",
      author: "Punto frío m&c",
      role: {
        es: "Gerente",
        en: "Manager",
      },
      quote: {
        es: "Nos realizó la aplicación para llevar todas las cuentas , inventarios y gastos del negocio , es excelente la aplicación , tiene todo lo que necesitas , modificas inventario , consumes los productos en tiempo real , te avisa cuando el stock ya está próximo a quedar en 0 la verdad es excelente el trabajo.",
        en: "He developed an excellent application for managing all the accounts, inventaries, and expenses of the business. It has everything you need, allows you to update inventory in real-time, consume products as they are used, and alerts you when the stock is about to run out. The work is truly outstanding.",
      },
      source: "direct",
    },
    {
      id: "rec-2",
      author: "Cristian Fitata",
      role: {
        es: "Ingeniero de software",
        en: "Software Engineer",
      },
      quote: {
        es: "Tuve el gusto de liderar directamente a Nicolas Valenzuela en proyectos de desarrollo e implementación de soluciones tecnológicas y agentes de IA en ITS Solutions. Durante nuestro trabajo conjunto, demostró un sólido dominio en el desarrollo backend y el despliegue de servicios en producción, asegurando arquitecturas estables, seguras y bien estructuradas. Es un profesional comprometido, propositivo y con gran capacidad para trabajar en equipo y llevar iniciativas técnicas de principio a fin. Lo recomiendo ampliamente para cualquier rol técnico o de ingeniería donde se busque rigor, autonomía y enfoque en resultados.",
        en: "I had the pleasure of directly leading Nicolas Valenzuela on technology solution and AI agent implementation projects at ITS Solutions. Throughout our time working together, he demonstrated strong command of backend development and production service deployments, ensuring stable, secure, and well-structured architectures. He is a committed, proactive professional with a great ability to collaborate and drive technical initiatives from start to finish. I highly recommend him for any technical or engineering role that values rigor, autonomy, and a results-oriented mindset.",
      },
      source: "linkedin",
      verifiedUrl: "https://www.linkedin.com/in/cristianfitatadev/",
    },
    {
      id: "rec-3",
      author: "Jhon Alexis Mendoza Rojas",
      role: {
        es: "Desarrollador de software",
        en: "Software Developer",
      },
      quote: {
        es: "Desde que estudiamos juntos hace un par de años, he tenido la oportunidad de conocer a Nicolás, colaborar en algunos proyectos y puedo ser testigo de su compromiso y calidad humana. Es una persona sumamente proactiva, con gran capacidad para adaptarse a los retos en poco tiempo y aportar ideas que suman valor real a cualquier equipo o proyecto.",
        en: "Since studying together a couple of years ago, I've had the opportunity to know Nicolás, collaborate on several projects, and witness firsthand his commitment and strong character. He is an exceptionally proactive professional with a remarkable ability to adapt quickly to new challenges and bring ideas that add real, tangible value to any team or project.",
      },
      source: "linkedin",
      verifiedUrl: "https://www.linkedin.com/in/jhon-alexis-mendoza/",
    },
  ],
  contact: {
    email: "nicolasalbertov18@gmail.com",
    whatsapp: {
      countryCode: "57",
      number: "3124932822",
      defaultMessage: {
        es: "Vi tu portafolio y me interesa trabajar contigo",
        en: "I saw your portfolio and I am interested in working with you",
      },
    },
    booking: {
      label: {
        es: "Agenda una llamada de 15 min",
        en: "Book a 15-min call",
      },
      url: "https://calendly.com/nicolasalbertov18/discovery-call",
    },
  },
  footer: {
    copyright: {
      es: "Todos los derechos reservados.",
      en: "All rights reserved.",
    },
    links: {
      github: {
        es: "GitHub",
        en: "GitHub",
      },
      linkedin: {
        es: "LinkedIn",
        en: "LinkedIn",
      },
    },
  },
  labels: {
    code: {
      es: "Código",
      en: "Code",
    },
    frontend: {
      es: "Frontend",
      en: "Frontend",
    },
    backend: {
      es: "Backend",
      en: "Backend",
    },
    liveDemo: {
      es: "Demo",
      en: "Live Demo",
    },
    averageByCategory: {
      es: "Promedio por categoría",
      en: "Average by category",
    },
    topSkills: {
      es: "Top skills",
      en: "Top skills",
    },
    toggleTheme: {
      es: "Cambiar tema",
      en: "Toggle theme",
    },
    toggleLanguage: {
      es: "Cambiar idioma",
      en: "Toggle language",
    },
    contactEmail: {
      es: "Enviar correo",
      en: "Send email",
    },
    openGithub: {
      es: "Abrir perfil de GitHub",
      en: "Open GitHub profile",
    },
    openLinkedin: {
      es: "Abrir perfil de LinkedIn",
      en: "Open LinkedIn profile",
    },
    viewProjects: {
      es: "Ver sección de proyectos",
      en: "View projects section",
    },
    openCode: {
      es: "Ver código de",
      en: "Open source code for",
    },
    openDemo: {
      es: "Ver demo de",
      en: "Open live demo for",
    },
    contactWhatsapp: {
      es: "Contactar por WhatsApp",
      en: "Contact on WhatsApp",
    },
    whatsappLabel: {
      es: "WhatsApp",
      en: "WhatsApp",
    },
    whatsappInline: {
      es: "WhatsApp",
      en: "WhatsApp",
    },
    statsExperience: {
      es: "Experiencia",
      en: "Experience",
    },
    statsProjects: {
      es: "Proyectos",
      en: "Projects",
    },
    statsTechnologies: {
      es: "Tecnologías",
      en: "Technologies",
    },
    statsClients: {
      es: "Clientes",
      en: "Clients",
    },
    viewDetails: {
      es: "Visitar",
      en: "Visit",
    },
    features: {
      es: "Características",
      en: "Features",
    },
    technologies: {
      es: "Tecnologías",
      en: "Technologies",
    },
    coreStackTitle: {
      es: "Stack Principal",
      en: "Core Stack",
    },
    coreStackDesc: {
      es: "Tecnologías que uso en el día a día para construir productos en producción.",
      en: "Technologies I use daily to build production-grade products.",
    },
    inProduction: {
      es: "En producción",
      en: "In production",
    },
    otherProjects: {
      es: "Otros proyectos",
      en: "Other projects",
    },
    prevProject: {
      es: "Anterior",
      en: "Previous",
    },
    nextProject: {
      es: "Siguiente",
      en: "Next",
    },
  },
};
