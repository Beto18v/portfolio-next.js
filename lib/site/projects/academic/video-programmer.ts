import type { Project } from "../../../types";

const project: Project = {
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
};

export default project;
