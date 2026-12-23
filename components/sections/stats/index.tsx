"use client";

import { useState, useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Rocket,
  Code2,
  CheckCircle2,
} from "lucide-react";
import { siteConfig } from "@/lib/site";
import SectionDivider from "@/components/shared/section-divider";
import { useLocale } from "@/components/shared/locale-provider";
import { ActivityTicker } from "@/components/shared/activity-ticker";
import { SkillsModal } from "@/components/sections/skills/skills-modal";

function StatIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Briefcase":
      return <Briefcase className={className} />;
    case "Rocket":
      return <Rocket className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "CheckCircle2":
      return <CheckCircle2 className={className} />;
    default:
      return null;
  }
}

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}

function AnimatedValue({
  value,
  suffix = "",
}: {
  value: number;
  suffix?: string;
}) {
  const [count, setCount] = useState(value);
  const ref = useRef<HTMLSpanElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) {
      const id = requestAnimationFrame(() => setCount(value));
      return () => cancelAnimationFrame(id);
    }

    const duration = 1500;
    const start = performance.now();
    let rafId: number;

    function tick(now: number) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeOutCubic(progress);

      setCount(Math.round(eased * value));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    }

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [value, shouldReduceMotion]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function Stats() {
  const { locale } = useLocale();
  const sectionBadge = siteConfig.sections.stats.badge[locale];
  const sectionTitle = siteConfig.sections.stats.title[locale];
  const [now, setNow] = useState<number | null>(null);
  const [skillsOpen, setSkillsOpen] = useState(false);

  useEffect(() => {
    Promise.resolve().then(() => setNow(Date.now()));
  }, []);

  return (
    <section
      className="scroll-mt-20 px-4 pb-10 pt-24 md:px-6"
    >
      <SectionDivider variant="glow" label={sectionBadge.toLowerCase()} />
      <div className="mx-auto mt-8 w-full max-w-6xl space-y-10">
        <div className="space-y-3">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">
            {sectionBadge}
          </p>
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            {sectionTitle}
          </h2>
        </div>

        <div className="stat-grid grid grid-cols-2 gap-4 md:grid-cols-4">
          {siteConfig.stats.map((stat) => {
            let displayValue = stat.value;

            if (stat.dynamic === "experience" && stat.since && now) {
              displayValue = Math.round(
                (now -
                  new Date(
                    stat.since.year,
                    stat.since.month - 1,
                  ).getTime()) /
                  (365.25 * 86400000),
              );
            } else if (stat.dynamic === "production_projects") {
              displayValue = siteConfig.projects.filter((p) => p.isProduction).length;
            } else if (stat.dynamic === "total_projects") {
              displayValue = siteConfig.projects.length;
            } else if (stat.dynamic === "skills_count") {
              displayValue = siteConfig.skills.reduce(
                (sum, cat) => sum + cat.skills.length,
                0,
              );
            } else if (stat.since && now) {
              displayValue = Math.round(
                (now -
                  new Date(
                    stat.since.year,
                    stat.since.month - 1,
                  ).getTime()) /
                  (365.25 * 86400000),
              );
            }

            const isSkillsCard = stat.dynamic === "skills_count";
            const cardClasses =
              "stat-card rounded-2xl border border-accent-teal/20 bg-card/60 p-6 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent-teal/40 hover:shadow-[0_0_16px_color-mix(in_oklch,var(--accent-teal)_15%,transparent)]";
            const cardContent = (
              <>
                <StatIcon
                  name={stat.icon}
                  className="mx-auto h-8 w-8 text-primary"
                />
                <div className="mt-3 text-3xl font-bold md:text-4xl">
                  <AnimatedValue value={displayValue} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-sm text-muted-foreground">
                  {stat.label[locale]}
                </p>
              </>
            );

            if (isSkillsCard) {
              return (
                <button
                  key={stat.icon}
                  type="button"
                  onClick={() => setSkillsOpen(true)}
                  aria-haspopup="dialog"
                  aria-label={
                    locale === "es"
                      ? "Ver tecnologías dominadas"
                      : "View mastered technologies"
                  }
                  className={`${cardClasses} group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                >
                  {cardContent}
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary">
                    {locale === "es" ? "Ver tecnologías" : "View technologies"}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </span>
                </button>
              );
            }

            return (
              <div key={stat.icon} className={cardClasses}>
                {cardContent}
              </div>
            );
          })}
        </div>

        {/* Ticker de actividad en vivo, debajo de las cards de métricas */}
        <ActivityTicker />
      </div>
      <SkillsModal open={skillsOpen} onOpenChange={setSkillsOpen} />
    </section>
  );
}
