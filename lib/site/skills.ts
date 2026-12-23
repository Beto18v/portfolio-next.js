import type { CoreExpertise, SkillCategory } from "../types";


export const coreExpertise: CoreExpertise = {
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
};

export const skills: SkillCategory[] = [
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
];
