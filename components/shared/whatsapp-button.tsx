"use client";

import { FaWhatsapp } from "react-icons/fa";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/site";
import { useT } from "./locale-provider";

export function WhatsAppButton() {
  const pathname = usePathname();
  if (pathname?.startsWith("/demo")) {
    return null;
  }
  return <WhatsAppButtonContent pathname={pathname} />;
}

function WhatsAppButtonContent({ pathname }: { pathname: string | null }) {
  const isSpecialPage =
    pathname === "/cv" ||
    pathname === "/certifications" ||
    pathname === "/recommendation";
  const { countryCode, number } = siteConfig.contact.whatsapp;
  const defaultMessage = useT(siteConfig.contact.whatsapp.defaultMessage);
  const aria = useT(siteConfig.labels.contactWhatsapp);
  const encodedMessage = encodeURIComponent(defaultMessage);
  const url = `https://wa.me/${countryCode}${number}?text=${encodedMessage}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={
        isSpecialPage
          ? "fixed right-4 z-60 bottom-[max(1rem,env(safe-area-inset-bottom))] sm:bottom-5 sm:right-5"
          : "fixed right-4 z-60 bottom-[calc(4.5rem+env(safe-area-inset-bottom))] md:bottom-5 sm:right-5"
      }
      aria-label={aria}
    >
      <span className="flex h-12 w-12 items-center justify-center rounded-full border border-border/70 bg-primary text-primary-foreground shadow-[0_0_18px_color-mix(in_oklch,var(--accent-teal)_18%,transparent)] transition-all duration-200 hover:scale-110 hover:border-accent/40 hover:shadow-[0_0_18px_color-mix(in_oklch,var(--accent)_18%,transparent)] sm:h-14 sm:w-14">
        <FaWhatsapp className="h-8 w-8 transition-colors duration-200" />
      </span>
    </a>
  );
}
