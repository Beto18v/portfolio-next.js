import type { Project } from "../../../types";

const project: Project = {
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
};

export default project;
