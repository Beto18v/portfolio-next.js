"use client";

import Image from "next/image";
import { useLocale } from "@/components/shared/locale-provider";
import type { Project } from "@/lib/types";

interface ProjectCardProps {
  project: Project;
  isProduction: boolean;
  statusLabel: string;
  priority?: boolean;
  sizes: string;
  className: string;
}

export function ProjectCard({
  project,
  isProduction,
  statusLabel,
  priority,
  sizes,
  className,
}: ProjectCardProps) {
  const { locale } = useLocale();

  return (
    <div className={className}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border/60" />
      {/* File-tab header with project name & status */}
      <div className="flex items-center gap-2.5 border-b border-border/60 bg-background/70 px-4 py-2.5 backdrop-blur-sm">
        <div className="h-2.5 w-2.5 shrink-0 rounded-full bg-accent-teal shadow-[0_0_6px_color-mix(in_oklch,var(--accent-teal)_50%,transparent)]" />
        <span className="truncate text-sm font-semibold text-foreground">
          {project.title[locale]}
        </span>
        <span
          className={`ml-auto inline-flex items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
            isProduction
              ? "border-green/25 bg-green/10 text-green"
              : "border-accent-teal/30 bg-accent-teal/10 text-accent-teal"
          }`}
        >
          {statusLabel}
        </span>
      </div>
      {/* Card body */}
      <div className="relative flex-1">
        <Image
          src={project.image}
          alt={project.imageAlt?.[locale] ?? project.title[locale]}
          fill
          sizes={sizes}
          className="object-cover transition-opacity duration-300"
          priority={priority}
        />
        <div className="absolute inset-0 bg-linear-to-t from-background/95 via-background/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 bg-background/55 px-4 py-4 backdrop-blur-sm">
          <p className="line-clamp-3 text-center text-xs leading-relaxed text-muted-foreground">
            {project.description[locale]}
          </p>
        </div>
      </div>
    </div>
  );
}
