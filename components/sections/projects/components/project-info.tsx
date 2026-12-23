"use client";

import Link from "next/link";
import { Download, ExternalLink, FileText, Store, Workflow } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { useLocale, useT } from "@/components/shared/locale-provider";
import { Button } from "@/components/ui/button";
import type { Project } from "@/lib/types";

export function ProjectInfo({
  project,
  onOpenWorkflows,
  onOpenDetail,
}: {
  project: Project;
  onOpenWorkflows?: () => void;
  onOpenDetail?: (project: Project) => void;
}) {
  const { locale } = useLocale();
  const liveDemoLabel = useT(siteConfig.labels.liveDemo);
  const technologiesLabel = useT(siteConfig.labels.technologies);
  const viewWorkflowsLabel = useT(siteConfig.labels.viewWorkflows);
  const viewDetailLabel = useT(siteConfig.labels.viewDetail);
  const demoLabel = project.demoLabel
    ? project.demoLabel[locale]
    : liveDemoLabel;

  const isStoreLink =
    project.demoLabel?.en.toLowerCase().includes("store") ||
    project.demoLabel?.en.toLowerCase().includes("add-ons") ||
    project.demoLabel?.es.toLowerCase().includes("store") ||
    project.demoLabel?.es.toLowerCase().includes("add-ons");

  const isDownloadLink =
    project.demoLabel?.en.toLowerCase().includes("download") ||
    project.demoLabel?.es.toLowerCase().includes("descargar");

  return (
    <div className="space-y-4 lg:max-w-prose">
      {/* Category Tag */}
      {project.sectionBadge ? (
        <span className="inline-flex items-center rounded-md border border-primary/30 bg-primary/10 px-2.5 py-0.5 text-xs font-semibold tracking-wide text-primary">
          {project.sectionBadge[locale]}
        </span>
      ) : null}

      {/* Project title */}
      <h3 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
        {project.title[locale]}
      </h3>

      {/* Description */}
      <p className="text-sm leading-relaxed text-muted-foreground">
        {project.description[locale]}
      </p>

      {/* Technologies (max 6-7 tags) */}
      <div>
        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground/90">
          {technologiesLabel}
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {project.tags.slice(0, 7).map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2.5 pt-2">
        {project.id === "n8n-pipelines" ? (
          <Button
            type="button"
            size="sm"
            className="neon-button rounded-full cursor-pointer"
            onClick={onOpenWorkflows}
          >
            <Workflow className="mr-1.5 h-3.5 w-3.5" />
            {viewWorkflowsLabel}
          </Button>
        ) : null}

        {project.links.demo ? (
          <Button asChild size="sm" className="neon-button rounded-full">
            <Link
              href={project.links.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${demoLabel}: ${project.title[locale]}`}
            >
              {isStoreLink && <Store className="h-3.5 w-3.5" />}
              {isDownloadLink && <Download className="h-3.5 w-3.5" />}
              {!isStoreLink && !isDownloadLink && (
                <ExternalLink className="h-3.5 w-3.5" />
              )}
              {demoLabel}
            </Link>
          </Button>
        ) : null}

        {project.technicalDetails ? (
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="rounded-full cursor-pointer border-border/80 bg-background/50 hover:border-primary/50 hover:text-primary transition-colors"
            onClick={() => onOpenDetail?.(project)}
          >
            <FileText className="mr-1.5 h-3.5 w-3.5 text-primary" />
            {viewDetailLabel}
          </Button>
        ) : null}
      </div>
    </div>
  );
}
