"use client";

import { useEffect } from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { Cpu, X } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { useLocale } from "@/components/shared/locale-provider";
import { useLenis } from "@/components/shared/lenis-provider";
import { SkillsContent } from "@/components/sections/skills/skills-content";

interface SkillsModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SkillsModal({ open, onOpenChange }: SkillsModalProps) {
  const { locale } = useLocale();
  const lenis = useLenis();
  const isEs = locale === "es";
  const badge = siteConfig.sections.skills.badge[locale];
  const title = siteConfig.sections.skills.title[locale];
  const subtitle = siteConfig.sections.skills.subtitle?.[locale] ?? "";

  // Stop Lenis background scroll while the modal is open
  useEffect(() => {
    if (!open) return;
    lenis?.stop();
    return () => {
      lenis?.start();
    };
  }, [open, lenis]);

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-[#0c0d10]/85 backdrop-blur-md data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          className="fixed inset-0 z-50 m-auto flex h-fit max-h-[90vh] w-[95vw] max-w-5xl flex-col overflow-hidden rounded-2xl border border-accent-teal/30 bg-[#12141a] p-0 shadow-[0_0_50px_rgba(232,163,61,0.16)] data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          {/* Window header */}
          <div className="flex items-center justify-between gap-4 border-b border-border/70 bg-[#161820]/90 px-4 py-3 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <Cpu className="h-4 w-4 shrink-0 text-primary" />
              <span className="truncate font-mono text-xs font-semibold text-foreground/90">
                {badge}
              </span>
            </div>

            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="group relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-red-400/40 bg-red-500/80 shadow-[0_0_8px_rgba(239,68,68,0.5)] transition-all hover:scale-110 hover:bg-red-400"
              title={isEs ? "Cerrar" : "Close"}
              aria-label={isEs ? "Cerrar" : "Close"}
            >
              <X className="h-2.5 w-2.5 text-white/90" />
            </button>
          </div>

          {/* Scrollable body */}
          <div className="min-h-0 overflow-y-auto p-5 sm:p-6">
            <div className="mb-6 space-y-2">
              <DialogPrimitive.Title className="font-display text-2xl font-bold tracking-tight text-gradient sm:text-3xl">
                {title}
              </DialogPrimitive.Title>
              {subtitle ? (
                <DialogPrimitive.Description className="max-w-2xl text-sm text-muted-foreground">
                  {subtitle}
                </DialogPrimitive.Description>
              ) : null}
            </div>

            <SkillsContent />
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
