"use client";

import { Button } from "@/components/ui/button";
import { Locale } from "@/lib/types";
import { siteConfig } from "@/lib/site";
import { useLocale, useT } from "./locale-provider";
import { FlagIcon } from "./flag-icon";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  const nextLocale = locale === "es" ? "en" : "es";
  const ariaLabel = useT(siteConfig.labels.switchLanguage);

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      className="h-9 w-9 rounded-full border-border/70 bg-background/70 p-0 backdrop-blur-md hover:border-primary/50 hover:text-primary"
      onClick={() => setLocale(nextLocale as Locale)}
      aria-label={ariaLabel}
      title={ariaLabel}
    >
      <FlagIcon locale={locale} />
    </Button>
  );
}
