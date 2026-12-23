"use client";

import { useMemo, useRef, useState } from "react";
import type { TouchEventHandler } from "react";
import { siteConfig } from "@/lib/site";
import { useLocale, useT } from "@/components/shared/locale-provider";
import SectionDivider from "@/components/shared/section-divider";
import dynamic from "next/dynamic";
import { Card } from "./components/card";
import { ProjectCard } from "./components/project-card";
import { ProjectInfo } from "./components/project-info";
import {
  ProjectFilterTabs,
  type ProjectFilterTab,
} from "./components/filter-tabs";

const CardSwap = dynamic(() => import("./components/card-swap"), {
  ssr: false,
  loading: () => <div className="h-130 w-full" />,
});

const N8nWorkflowsModal = dynamic(
  () =>
    import("./components/n8n-workflows-modal").then(
      (mod) => mod.N8nWorkflowsModal,
    ),
  { ssr: false },
);

const ProjectDetailModal = dynamic(
  () =>
    import("./components/project-detail-modal").then(
      (mod) => mod.ProjectDetailModal,
    ),
  { ssr: false },
);

import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/types";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { fadeUp } from "@/lib/motion";

export function Projects() {
  const { locale } = useLocale();
  const badge = useT(siteConfig.sections.projects.badge);
  const title = useT(siteConfig.sections.projects.title);
  const subtitle = siteConfig.sections.projects.subtitle?.[locale] ?? "";
  const inProductionLabel = useT(siteConfig.labels.inProduction);
  const prevLabel = useT(siteConfig.labels.prevProject);
  const nextLabel = useT(siteConfig.labels.nextProject);
  const activeLabel = useT(siteConfig.labels.active);
  const shouldReduceMotion = useReducedMotion();

  const [activeFilter, setActiveFilter] =
    useState<ProjectFilterTab>("ai-automation");
  const [activeIndex, setActiveIndex] = useState(0);
  const [isStackHovered, setIsStackHovered] = useState(false);
  const [isWorkflowsModalOpen, setIsWorkflowsModalOpen] = useState(false);
  const [selectedDetailProject, setSelectedDetailProject] =
    useState<Project | null>(null);

  // Grouped project mapping by tab
  const projectsByTab = useMemo<Record<ProjectFilterTab, Project[]>>(() => {
    const production = siteConfig.projects.filter(
      (p) => p.category === "production",
    );

    return {
      "ai-automation": production.filter((p) => p.sectionId === "ai-automation"),
      "web-saas": production.filter((p) => p.sectionId === "web-saas"),
      "extensions-tools": production.filter(
        (p) => p.sectionId === "extensions-tools",
      ),
      all: production,
    };
  }, []);

  const projectsToRender = projectsByTab[activeFilter] ?? [];
  const activeProject = projectsToRender[activeIndex] ?? projectsToRender[0] ?? null;

  const handleTabChange = (tabId: ProjectFilterTab) => {
    setActiveFilter(tabId);
    setActiveIndex(0);
  };

  const goPrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + projectsToRender.length) % projectsToRender.length,
    );
  };
  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % projectsToRender.length);
  };

  const touchStartRef = useRef<{ x: number; y: number; t: number } | null>(
    null,
  );
  const onTouchStart: TouchEventHandler<HTMLDivElement> = (e) => {
    if (e.touches.length !== 1) return;
    const touch = e.touches[0];
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      t: Date.now(),
    };
  };
  const onTouchEnd: TouchEventHandler<HTMLDivElement> = (e) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start) return;
    const touch = e.changedTouches[0];
    if (!touch) return;

    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    const dt = Date.now() - start.t;

    if (dt > 650) return;
    if (Math.abs(dy) < 60) return;
    if (Math.abs(dy) < Math.abs(dx) * 1.2) return;

    if (dy < 0) goNext();
    else goPrev();
  };

  if (projectsToRender.length === 0) return null;

  return (
    <section
      id={siteConfig.sections.projects.id}
      className="scroll-mt-20 px-4 pb-10 pt-24 md:px-6"
    >
      <SectionDivider variant="terminal" label={badge.toLowerCase()} />
      <div className="mx-auto mt-8 w-full max-w-6xl">
        {/* ─── Section Header + Filter Tabs in Header ─── */}
        <div className="mb-10 flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <motion.div
            className="space-y-2 text-left"
            variants={!shouldReduceMotion ? fadeUp : undefined}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              {badge}
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-gradient md:text-4xl">
              {title}
            </h2>
            {subtitle ? (
              <p className="max-w-xl text-xs text-muted-foreground md:text-sm">
                {subtitle}
              </p>
            ) : null}
          </motion.div>

          {/* Minimalist Filter Tabs in the Header */}
          <ProjectFilterTabs
            activeFilter={activeFilter}
            counts={{
              "ai-automation": projectsByTab["ai-automation"].length,
              "web-saas": projectsByTab["web-saas"].length,
              "extensions-tools": projectsByTab["extensions-tools"].length,
              all: projectsByTab.all.length,
            }}
            onChange={handleTabChange}
          />
        </div>

        {/* ─── Interactive Stacked View (Left Info + Right CardSwap) ─── */}
        <motion.div
          key={activeFilter}
          className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:items-center lg:gap-16"
          variants={!shouldReduceMotion ? fadeUp : undefined}
          initial="hidden"
          animate="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {/* Text + Navigation (Left) */}
          <div className="relative z-10 flex h-full flex-col justify-center lg:col-span-5 lg:min-h-115">
            <AnimatePresence mode="wait" initial={false}>
              {activeProject ? (
                <motion.div
                  key={`${activeFilter}-${activeProject.id ?? activeProject.title.en}`}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 6 }
                  }
                  animate={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }
                  }
                  exit={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -6 }
                  }
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="text-left"
                >
                  <ProjectInfo
                    project={activeProject}
                    onOpenWorkflows={() => setIsWorkflowsModalOpen(true)}
                    onOpenDetail={(proj) => setSelectedDetailProject(proj)}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>

            {/* Navigation arrows */}
            <div className="mt-6 flex items-center justify-start gap-3">
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="group rounded-full border border-border/70 bg-background/60 text-muted-foreground backdrop-blur-md transition-all duration-200 hover:border-accent-teal/40 hover:bg-accent-teal/10 hover:text-accent-teal hover:shadow-[0_0_18px_color-mix(in_oklch,var(--accent-teal)_18%,transparent)]"
                onClick={goPrev}
                aria-label={prevLabel}
              >
                <ChevronLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5" />
              </Button>
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="group rounded-full border border-border/70 bg-background/60 text-muted-foreground backdrop-blur-md transition-all duration-200 hover:border-accent-teal/40 hover:bg-accent-teal/10 hover:text-accent-teal hover:shadow-[0_0_18px_color-mix(in_oklch,var(--accent-teal)_18%,transparent)]"
                onClick={goNext}
                aria-label={nextLabel}
              >
                <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Button>
              <span className="ml-2 font-mono text-xs text-muted-foreground">
                {activeIndex + 1} / {projectsToRender.length}
              </span>
            </div>
          </div>

          {/* Card Swap Stack Area (Desktop + Mobile) */}
          <div
            className="relative z-0 lg:col-span-7 lg:w-130.5 lg:self-center lg:justify-self-end"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            {/* Desktop CardSwap Stack */}
            <div
              className="hidden h-115 w-full overflow-visible md:block"
              onMouseEnter={() => setIsStackHovered(true)}
              onMouseLeave={() => setIsStackHovered(false)}
            >
              <CardSwap
                key={activeFilter}
                width={390}
                height={330}
                cardDistance={62}
                verticalDistance={34}
                maxVisibleCards={5}
                delay={5000}
                pauseOnHover
                skewAmount={0}
                easing="linear"
                anchor="left"
                stackDirection="right"
                controlledDuration={0.38}
                controlledEase="power3.inOut"
                hovered={isStackHovered}
                activeIndex={activeIndex}
                onCardClick={(idx) => setActiveIndex(idx)}
                onActiveIndexChange={(idx) =>
                  setActiveIndex((curr) => (curr === idx ? curr : idx))
                }
              >
                {projectsToRender.map((project, index) => {
                  const isFront = index === activeIndex;
                  const isProduction =
                    project.statusBadge?.es.toLowerCase().includes("producción") ||
                    project.statusBadge?.en.toLowerCase().includes("production") ||
                    project.isProduction;

                  const statusLabel =
                    project.statusBadge?.[locale] ?? inProductionLabel;

                  return (
                    <Card key={`${activeFilter}-${project.id ?? project.title.en}`}>
                      <ProjectCard
                        project={project}
                        isProduction={!!isProduction}
                        statusLabel={statusLabel}
                        priority={index === 0}
                        sizes="(max-width: 1024px) 320px, 400px"
                        className={
                          `relative flex h-full flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/90 backdrop-blur-[28px] ` +
                          `${isFront ? "shadow-[0_28px_80px_color-mix(in_oklch,var(--primary)_16%,transparent)]" : "shadow-[0_18px_50px_rgba(23,21,15,0.18)]"}`
                        }
                      />
                    </Card>
                  );
                })}
              </CardSwap>
            </div>

            {/* Mobile single card view */}
            <div className="block w-full md:hidden">
              <AnimatePresence mode="wait" initial={false}>
                {activeProject ? (
                  <motion.div
                    key={`${activeFilter}-${activeProject.id ?? activeProject.title.en}`}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: 40 }
                    }
                    animate={
                      shouldReduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }
                    }
                    exit={
                      shouldReduceMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: -40 }
                    }
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="mx-auto w-full max-w-sm"
                  >
                    <ProjectCard
                      project={activeProject}
                      isProduction={!!activeProject.isProduction}
                      statusLabel={
                        activeProject.statusBadge?.[locale] ??
                        (activeProject.isProduction
                          ? inProductionLabel
                          : activeLabel)
                      }
                      priority={activeIndex === 0}
                      sizes="(max-width: 768px) 90vw, 400px"
                      className="relative flex h-90 flex-col overflow-hidden rounded-2xl border border-border/60 bg-card/90 shadow-[0_28px_80px_color-mix(in_oklch,var(--primary)_16%,transparent)] backdrop-blur-[28px]"
                    />
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>

      <N8nWorkflowsModal
        open={isWorkflowsModalOpen}
        onOpenChange={setIsWorkflowsModalOpen}
      />

      <ProjectDetailModal
        project={selectedDetailProject}
        open={!!selectedDetailProject}
        onOpenChange={(open) => {
          if (!open) setSelectedDetailProject(null);
        }}
      />
    </section>
  );
}
