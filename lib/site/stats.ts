import type { StatsMetric } from "../types";


export const stats: StatsMetric[] = [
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
];
