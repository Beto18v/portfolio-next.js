import type { Locale } from "../types";

export interface TickerEvent {
  project: string;
  action: Record<Locale, string>;
  result: string;
}

/**
 * Events reflect the REAL infrastructure behind the portfolio:
 * - cloudflare — edge routing for this site (nival.is-a.dev)
 * - azure — Dinerance backend
 * - supabase — Dinerance database
 * - vercel — Dinerance frontend
 * - hetzner — nunca-cierro environment
 * - github — Actions CI
 * - n8n — LinkedIn automation
 */
export const tickerEvents: TickerEvent[] = [
  {
    project: "cloudflare",
    action: { es: "nival.is-a.dev", en: "nival.is-a.dev" },
    result: "✓ 99.98%",
  },
  {
    project: "azure",
    action: { es: "back de dinerance", en: "dinerance backend" },
    result: "✓",
  },
  {
    project: "supabase",
    action: { es: "db de dinerance", en: "dinerance database" },
    result: "✓",
  },
  {
    project: "vercel",
    action: { es: "front de dinerance", en: "dinerance frontend" },
    result: "✓",
  },
  {
    project: "hetzner",
    action: { es: "entorno de nunca-cierro", en: "nunca-cierro environment" },
    result: "✓ 24/7",
  },
  {
    project: "github",
    action: { es: "actions · CI", en: "actions · CI" },
    result: "✓",
  },
  {
    project: "n8n",
    action: { es: "automatización · linkedin", en: "linkedin automation" },
    result: "✓",
  },
];
