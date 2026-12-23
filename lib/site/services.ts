import { Bot, Globe, Zap } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { LocalizedText } from "../types";

export interface Service {
  id: string;
  Icon: LucideIcon;
  title: LocalizedText;
  description: LocalizedText;
  tags: LocalizedText[];
}

export const services: Service[] = [
  {
    id: "ai-assistants",
    Icon: Bot,
    title: { es: "Asistentes y agentes de IA", en: "AI Assistants & Agents" },
    description: {
      es: "Asistentes que responden con tu información y atienden consultas en WhatsApp, web o donde las necesites. Resuelven dudas repetitivas y ahorran tiempo, dinero y trabajo manual.",
      en: "Assistants that answer with your own information and respond on WhatsApp, web, or wherever you need them. They handle repetitive questions and save time, money, and reduce manual work.",
    },
    tags: [
      { es: "Atención 24/7", en: "24/7 support" },
      { es: "Respuestas con tu información", en: "Answers from your data" },
      { es: "Menos preguntas repetidas", en: "Fewer repetitive questions" },
      { es: "Citas y pedidos automáticos", en: "Automatic bookings & orders" },
    ],
  },
  {
    id: "web-saas",
    Icon: Globe,
    title: {
      es: "SaaS, Backends e Interfaces",
      en: "SaaS, Backends & Interfaces",
    },
    description: {
      es: "Aplicaciones web y productos SaaS desde la idea hasta producción: cuentas de usuario, base de datos, pagos y despliegue en la nube.",
      en: "Web apps and SaaS products from idea to production: user accounts, database, payments, and cloud deployment.",
    },
    tags: [
      { es: "De la idea a producción", en: "Idea to production" },
      { es: "Pagos y suscripciones", en: "Payments & subscriptions" },
      { es: "Usuarios y roles", en: "Users & roles" },
      { es: "Lanzamiento rápido", en: "Fast launch" },
    ],
  },
  {
    id: "automation",
    Icon: Zap,
    title: { es: "Automatización de Procesos", en: "Process Automation" },
    description: {
      es: "Flujos que conectan tus herramientas y hacen solas las tareas repetitivas. Menos trabajo manual y menos errores.",
      en: "Workflows that connect your tools and handle repetitive tasks on their own. Less manual work and fewer errors.",
    },
    tags: [
      { es: "Tareas repetitivas fuera", en: "No more repetitive tasks" },
      { es: "Herramientas conectadas", en: "Connected tools" },
      { es: "Datos ordenados solos", en: "Data handled automatically" },
      { es: "Menos errores manuales", en: "Fewer manual errors" },
    ],
  },
];
