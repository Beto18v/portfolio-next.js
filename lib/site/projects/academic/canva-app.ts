import type { Project } from "../../../types";

const project: Project = {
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
};

export default project;
