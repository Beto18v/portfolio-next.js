import { cn } from "@/lib/utils";

type FlagLocale = "es" | "en";

/**
 * Small SVG flags (no emoji). `es` = Spain, `en` = United Kingdom.
 */
export function FlagIcon({
  locale,
  className,
}: {
  locale: FlagLocale;
  className?: string;
}) {
  if (locale === "es") {
    return (
      <svg
        viewBox="0 0 24 16"
        className={cn("h-3.5 w-5 shrink-0 rounded-[2px]", className)}
        aria-hidden="true"
        focusable="false"
      >
        <rect width="24" height="16" fill="#AA151B" />
        <rect y="4" width="24" height="8" fill="#F1BF00" />
        <rect x="6" y="6.5" width="2.5" height="3.5" rx="0.4" fill="#AA151B" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 16"
      className={cn("h-3.5 w-5 shrink-0 rounded-[2px]", className)}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="24" height="16" fill="#012169" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
      <path d="M0 0l24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
      <path d="M12 0v16M0 8h24" stroke="#FFFFFF" strokeWidth="5.2" />
      <path d="M12 0v16M0 8h24" stroke="#C8102E" strokeWidth="3" />
    </svg>
  );
}
