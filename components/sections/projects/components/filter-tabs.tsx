"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Blocks, Bot, Globe, Layers } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { useLocale } from "@/components/shared/locale-provider";
import { fadeUp } from "@/lib/motion";
import type { LocalizedText } from "@/lib/types";

export type ProjectFilterTab =
  | "ai-automation"
  | "web-saas"
  | "extensions-tools"
  | "all";

interface TabConfig {
  id: ProjectFilterTab;
  label: LocalizedText;
  icon: typeof Bot;
}

const FILTER_TABS: TabConfig[] = [
  {
    id: "ai-automation",
    label: siteConfig.labels.filterAiAutomation,
    icon: Bot,
  },
  {
    id: "web-saas",
    label: siteConfig.labels.filterWebSaas,
    icon: Globe,
  },
  {
    id: "extensions-tools",
    label: siteConfig.labels.filterExtensionsTools,
    icon: Blocks,
  },
  {
    id: "all",
    label: siteConfig.labels.filterAll,
    icon: Layers,
  },
];

interface ProjectFilterTabsProps {
  activeFilter: ProjectFilterTab;
  counts: Record<ProjectFilterTab, number>;
  onChange: (tab: ProjectFilterTab) => void;
}

export function ProjectFilterTabs({
  activeFilter,
  counts,
  onChange,
}: ProjectFilterTabsProps) {
  const { locale } = useLocale();
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="flex flex-wrap items-center gap-1.5 rounded-full border border-border/60 bg-background/60 p-1 backdrop-blur-md"
      variants={!shouldReduceMotion ? fadeUp : undefined}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      {FILTER_TABS.map((tab) => {
        const isSelected = activeFilter === tab.id;
        const count = counts[tab.id] ?? 0;
        const TabIcon = tab.icon;

        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
              isSelected
                ? "border border-primary/45 bg-primary/15 font-semibold text-primary shadow-[0_0_14px_color-mix(in_oklch,var(--primary)_20%,transparent)]"
                : "border border-transparent text-muted-foreground hover:bg-muted/40 hover:text-foreground"
            }`}
          >
            <TabIcon className="h-3.5 w-3.5" />
            <span>{tab.label[locale]}</span>
            <span
              className={`rounded-full px-1.5 py-0.2 font-mono text-[10px] ${
                isSelected
                  ? "bg-primary/25 font-bold text-primary"
                  : "bg-muted/60 text-muted-foreground"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </motion.div>
  );
}
