"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as React from "react";
import { FolderKanban, Lightbulb, MessageSquareQuote, Mail } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { siteConfig } from "@/lib/site";
import { contentTop } from "@/lib/scroll";
import { useLocale, useT } from "./locale-provider";
import { useLenis } from "./lenis-provider";

const items: { id: string; icon: LucideIcon; label: { es: string; en: string } }[] = [
  { id: siteConfig.sections.projects.id, icon: FolderKanban, label: siteConfig.sections.projects.nav },
  { id: siteConfig.sections.solutions.id, icon: Lightbulb, label: siteConfig.sections.solutions.nav },
  { id: siteConfig.sections.testimonials.id, icon: MessageSquareQuote, label: siteConfig.sections.testimonials.nav },
  { id: siteConfig.sections.contact.id, icon: Mail, label: siteConfig.sections.contact.nav },
];

export function MobileBottomNav() {
  const pathname = usePathname();
  const lenis = useLenis();
  const { locale } = useLocale();
  const mobileNavigationLabel = useT(siteConfig.labels.mobileNavigation);

  if (
    pathname?.startsWith("/demo") ||
    pathname === "/cv" ||
    pathname === "/certifications" ||
    pathname === "/recommendation"
  ) {
    return null;
  }

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!lenis) return;
    event.preventDefault();
    const el = document.querySelector<HTMLElement>(href);
    if (!el) return;
    lenis.scrollTo(contentTop(el) - 72, { duration: 1.2 });
  };

  return (
    <>
      <nav
        aria-label={mobileNavigationLabel}
        className="fixed inset-x-0 bottom-0 z-40 border-t border-border/60 bg-background/85 backdrop-blur-xl pb-[env(safe-area-inset-bottom)] md:hidden"
      >
        <div className="grid grid-cols-4">
          {items.map((item) => {
            const href = `#${item.id}`;
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={href}
                onClick={(event) => handleClick(event, href)}
                className="flex min-h-14 flex-col items-center justify-center gap-1 px-1 py-2 text-muted-foreground transition-colors hover:text-accent-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:text-accent-teal"
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="w-full truncate text-center text-[10px] font-medium leading-none">
                  {item.label[locale]}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
      <div
        aria-hidden="true"
        className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden"
      />
    </>
  );
}
