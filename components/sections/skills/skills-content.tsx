"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useReducedMotion } from "framer-motion";
import { siteConfig } from "@/lib/site";
import { useLocale, useT } from "@/components/shared/locale-provider";
import { SkillIcon } from "@/components/sections/skills/components/skill-icons";
import type { SkillCategory, Skill } from "@/lib/types";

function SkillCard({ skill }: { skill: Skill }) {
  const skillDocsLabel = useT(siteConfig.labels.skillDocs);
  const sharedClasses =
    "group flex min-h-16 w-full flex-col items-center justify-center gap-1 rounded-xl border border-accent-teal/20 bg-card/40 px-1 py-1.5 transition-[translate,border-color,background-color,box-shadow] duration-200 hover:-translate-y-1 hover:border-accent-teal/40 hover:bg-card/80 hover:shadow-[0_0_20px_color-mix(in_oklch,var(--accent-teal)_20%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  const content = (
    <>
      {skill.icon ? (
        <SkillIcon
          name={skill.icon}
          className="h-6 w-6 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:scale-115"
        />
      ) : (
        <div className="flex h-6 w-6 shrink-0 items-center justify-center">
          <span className="text-xs font-bold text-muted-foreground/40">◆</span>
        </div>
      )}
      {/* Una sola línea: el nombre completo cabe gracias al tamaño reducido */}
      <span className="w-full whitespace-nowrap text-center text-[9px] font-medium leading-tight tracking-tight text-foreground/75 transition-colors duration-200 group-hover:text-foreground lg:text-[10px]">
        {skill.name}
      </span>
    </>
  );

  if (skill.docsUrl) {
    return (
      <a
        href={skill.docsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={sharedClasses}
        aria-label={`${skillDocsLabel} ${skill.name}`}
      >
        {content}
      </a>
    );
  }

  return <div className={sharedClasses}>{content}</div>;
}

export function SkillsContent() {
  const { locale } = useLocale();
  const categories = siteConfig.skills;
  const coreExpertiseTitle = useT(siteConfig.coreExpertise.title);
  const coreExpertiseDesc = useT(siteConfig.coreExpertise.description);
  const coreExpertiseSkills = siteConfig.coreExpertise.skills;
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (shouldReduceMotion) return;

    const cards = Array.from(
      container.querySelectorAll<HTMLElement>(".skill-grid > *"),
    );
    const sidebar = container.querySelector<HTMLElement>(
      ".core-expertise-panel",
    );
    if (cards.length === 0) return;

    let entered = false;

    // ── Entrada: reveal escalonado al entrar en viewport (corre 1 sola vez) ──
    // Solo anima opacity/y y limpia el transform al terminar para mantener
    // el texto nítido (un transform residual lo rasteriza borroso).
    const entrance = gsap.fromTo(
      cards,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: 0.5,
        ease: "power2.out",
        stagger: 0.025,
        paused: true,
        onComplete: () => {
          gsap.set(cards, { clearProps: "transform,opacity" });
        },
      },
    );

    const sidebarEntrance = sidebar
      ? gsap.fromTo(
          sidebar,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out",
            paused: true,
            onComplete: () => {
              gsap.set(sidebar, { clearProps: "transform,opacity" });
            },
          },
        )
      : null;

    const entranceIo = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !entered) {
          entered = true;
          entrance.play();
          sidebarEntrance?.play();
          entranceIo.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    entranceIo.observe(container);

    return () => {
      entrance.kill();
      sidebarEntrance?.kill();
      gsap.set(cards, { clearProps: "opacity,transform" });
      if (sidebar) gsap.set(sidebar, { clearProps: "opacity,transform" });
      entranceIo.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <div ref={containerRef} className="flex flex-col gap-8 lg:flex-row">
      {/* ─── Category Grids (Left) ─── */}
      <div className="flex-1 space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {categories.map((category: SkillCategory) => {
            if (category.skills.length === 0) return null;

            return (
              <div key={category.id}>
                <h3 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground/80">
                  {category.title[locale]}
                </h3>
                <div className="skill-grid grid grid-cols-4 gap-2 sm:grid-cols-4 md:grid-cols-4">
                  {category.skills.map((skill) => (
                    <SkillCard key={skill.name} skill={skill} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ─── AI Engineering Sidebar (Right) ─── */}
      <div className="w-full shrink-0 lg:w-64">
        <div className="core-expertise-panel sticky top-24 rounded-2xl border border-accent-teal/25 bg-linear-to-br from-accent-teal/10 to-accent-teal/5 p-5 shadow-[0_0_24px_color-mix(in_oklch,var(--accent-teal)_8%,transparent)]">
          <div className="mb-1 inline-block rounded-full border border-accent-teal/30 bg-accent-teal/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-widest text-accent-teal">
            {coreExpertiseTitle}
          </div>
          <p className="mb-4 mt-2 text-xs leading-relaxed text-muted-foreground">
            {coreExpertiseDesc}
          </p>
          <div className="flex flex-wrap gap-2">
            {coreExpertiseSkills.map((skill) => (
              <span
                key={skill.en}
                className="inline-flex items-center gap-1.5 rounded-lg border border-accent-teal/20 bg-accent-teal/10 px-2.5 py-1.5 text-xs font-medium text-accent-teal"
              >
                {skill[locale]}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
