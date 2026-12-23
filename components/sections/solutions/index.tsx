"use client";

import { useReducedMotion, motion } from "framer-motion";
import { Bot, Globe, Zap } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { useLocale, useT } from "@/components/shared/locale-provider";
import SectionDivider from "@/components/shared/section-divider";
import { fadeUp } from "@/lib/motion";
import type { LucideIcon } from "lucide-react";

interface Service {
  id: string;
  Icon: LucideIcon;
  title: { es: string; en: string };
  description: { es: string; en: string };
  tags: readonly { es: string; en: string }[];
}

const SERVICES: Service[] = [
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

export function Solutions() {
  const { locale } = useLocale();
  const shouldReduceMotion = useReducedMotion();
  const sectionBadge = useT(siteConfig.sections.solutions.badge);
  const sectionTitle = useT(siteConfig.sections.solutions.title);
  const sectionSubtitle =
    siteConfig.sections.solutions.subtitle?.[locale] ?? "";

  return (
    <section
      id={siteConfig.sections.solutions.id}
      className="scroll-mt-20 px-4 pb-10 pt-24 md:px-6"
    >
      <SectionDivider variant="terminal" label={sectionBadge.toLowerCase()} />
      <div className="mx-auto mt-8 w-full max-w-6xl">
        <motion.div
          className="mb-10 space-y-3"
          variants={!shouldReduceMotion ? fadeUp : undefined}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            {sectionBadge}
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight text-gradient md:text-4xl">
            {sectionTitle}
          </h2>
          {sectionSubtitle ? (
            <p className="max-w-2xl text-muted-foreground">{sectionSubtitle}</p>
          ) : null}
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-5 md:grid-cols-3"
          variants={!shouldReduceMotion ? fadeUp : undefined}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {SERVICES.map(({ id, Icon, title, description, tags }) => (
            <div
              key={id}
              className="group flex flex-col gap-4 rounded-2xl border border-border/60 bg-card/50 p-6 backdrop-blur-md transition-colors duration-300 hover:border-accent-teal/30 hover:bg-card/80 hover:shadow-[0_0_28px_color-mix(in_oklch,var(--accent-teal)_8%,transparent)]"
            >
              {/* Icon + Title */}
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-teal/20 bg-accent-teal/10 text-accent-teal transition-colors duration-300 group-hover:border-accent-teal/40 group-hover:bg-accent-teal/15">
                  <Icon className="h-5 w-5" />
                </span>
                <h3 className="mt-1 text-base font-bold leading-tight tracking-tight text-foreground">
                  {title[locale]}
                </h3>
              </div>

              {/* Description */}
              <p className="text-sm leading-relaxed text-muted-foreground">
                {description[locale]}
              </p>

              {/* Problem tags */}
              <div className="mt-auto flex flex-wrap gap-1.5 pt-1">
                {tags.map((tag) => (
                  <span
                    key={tag.en}
                    className="inline-flex items-center rounded-full border border-primary/20 bg-primary/8 px-2.5 py-0.5 text-[10px] font-medium text-primary"
                  >
                    {tag[locale]}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
