import fs from "fs";
import path from "path";

export interface CertificationBadge {
  /** Badge image (public path) shown instead of the generic icon. */
  image?: string;
  /** Optional external verification URL (e.g. Credly). */
  url?: string;
  /** Optional label/tag shown on the card (e.g. "Título Oficial"). */
  tag?: string;
  /** Whether this certification card should have distinctive highlighted styling. */
  highlight?: boolean;
}

export interface Certification {
  title: string;
  /** PDF path (public). Absent for badge-only credentials (no certificate file). */
  file?: string;
  badge?: CertificationBadge;
}

/**
 * Config-only credential defined in order.json `extras` (badge + URL, no PDF
 * in the folder). Rendered like any other certification card; its links point
 * at the verification URL instead of a certificate file. `url` is required —
 * an extra without a verification path cannot be validated by a visitor.
 */
export interface ExtraCredential {
  title: string;
  /** Badge image (public path). Omitted → linked generic Award icon. */
  image?: string;
  /** External verification URL (e.g. credential.net share link). Required. */
  url: string;
  /** Optional label/tag shown on the card. */
  tag?: string;
  /** Whether this card should have distinctive highlighted styling. */
  highlight?: boolean;
}

export interface CertificationGroup {
  name: string;
  certifications: Certification[];
  /** Institution logo (public path), shown in the group card when available. */
  logo?: string;
}

const CERTS_DIR = path.join(process.cwd(), "public", "certifications");
const ORDER_FILE = path.join(CERTS_DIR, "order.json");
const LOGOS_DIR = path.join(CERTS_DIR, "logos");

type OrderConfig = Record<string, unknown>;

/** Parse order.json once per call; null when missing or invalid. */
function readOrderConfig(): OrderConfig | null {
  try {
    const raw = JSON.parse(fs.readFileSync(ORDER_FILE, "utf8"));
    return raw && typeof raw === "object" ? (raw as OrderConfig) : null;
  } catch {
    // missing or invalid order.json → callers fall back
    return null;
  }
}

function readOrder(raw: OrderConfig | null): string[] {
  if (
    raw &&
    Array.isArray(raw.order) &&
    raw.order.every((name: unknown) => typeof name === "string")
  ) {
    return raw.order;
  }
  // missing or invalid order.json → alphabetical fallback
  return [];
}

/**
 * Badge per certification title (normalized key → badge). Accepts a string
 * shorthand (image path) or an object `{ image, url?, tag?, highlight? }`.
 */
function readBadges(
  raw: OrderConfig | null,
): Record<string, CertificationBadge> {
  if (raw && typeof raw.badges === "object" && raw.badges !== null) {
    const badges: Record<string, CertificationBadge> = {};
    for (const [title, value] of Object.entries(raw.badges)) {
      if (typeof value === "string") {
        badges[normalizeKey(title)] = { image: value };
      } else if (value && typeof value === "object") {
        const { image, url, tag, highlight } = value as {
          image?: unknown;
          url?: unknown;
          tag?: unknown;
          highlight?: unknown;
        };
        const img = typeof image === "string" ? image : undefined;
        const link = typeof url === "string" ? url : undefined;
        // Accept image-only, url-only (e.g. PDF cert with verification link) or both.
        if (img || link) {
          badges[normalizeKey(title)] = {
            image: img,
            url: link,
            tag: typeof tag === "string" ? tag : undefined,
            highlight: Boolean(highlight),
          };
        }
      }
    }
    return badges;
  }
  // missing or invalid → no badges
  return {};
}

/** Per-institution certification order mapping (group name -> ordered title list). */
function readItemsOrder(
  raw: OrderConfig | null,
): Record<string, string[]> {
  if (raw && typeof raw.items === "object" && raw.items !== null) {
    const result: Record<string, string[]> = {};
    for (const [group, list] of Object.entries(raw.items)) {
      if (Array.isArray(list)) {
        result[normalizeKey(group)] = list
          .filter((item): item is string => typeof item === "string")
          .map(normalizeKey);
      }
    }
    return result;
  }
  // missing or invalid → empty fallback
  return {};
}

/** Titles selected for the CV, in display order. Empty → show all. */
function readCvSelection(raw: OrderConfig | null): string[] {
  if (
    raw &&
    Array.isArray(raw.cv) &&
    raw.cv.every((name: unknown) => typeof name === "string")
  ) {
    return raw.cv;
  }
  // missing or invalid → fall back to all certifications
  return [];
}

/** Case- and accent-insensitive match key so typos in order.json are forgiven. */
function normalizeKey(s: string): string {
  return s
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Config-only credentials per group (order.json `extras`): badge + URL, no
 * PDF file on disk. Group name → credential definitions in display order
 * (final order is still driven by `items` like every other certification).
 */
function readExtras(
  raw: OrderConfig | null,
): Record<string, ExtraCredential[]> {
  if (raw && typeof raw.extras === "object" && raw.extras !== null) {
    const result: Record<string, ExtraCredential[]> = {};
    for (const [group, list] of Object.entries(raw.extras)) {
      if (!Array.isArray(list)) continue;
      const entries: ExtraCredential[] = [];
      for (const item of list) {
        if (!item || typeof item !== "object") continue;
        const { title, image, url, tag, highlight } = item as {
          title?: unknown;
          image?: unknown;
          url?: unknown;
          tag?: unknown;
          highlight?: unknown;
        };
        if (typeof title !== "string" || !title.trim()) continue;
        const link = typeof url === "string" ? url : undefined;
        // Every extra must be verifiable: URL required, image optional
        // (falls back to the linked generic Award icon in the UI).
        if (!link) continue;
        entries.push({
          title,
          image: typeof image === "string" ? image : undefined,
          url: link,
          tag: typeof tag === "string" ? tag : undefined,
          highlight: Boolean(highlight),
        });
      }
      if (entries.length > 0) result[normalizeKey(group)] = entries;
    }
    return result;
  }
  // missing or invalid → no extras
  return {};
}

/**
 * Logo slug from an institution folder name, matching the convention
 * `public/certifications/logos/{slug}-logo.png` ("Big School" → "bigschool").
 */
function logoSlug(groupName: string): string {
  return normalizeKey(groupName).replace(/\s+/g, "");
}

/** Resolve the logo for a group when `logos/{slug}-logo.png` exists. */
function readLogo(groupName: string): string | undefined {
  const fileName = `${logoSlug(groupName)}-logo.png`;
  try {
    if (fs.existsSync(path.join(LOGOS_DIR, fileName))) {
      return `/certifications/logos/${fileName}`;
    }
  } catch {
    // unreadable → no logo
  }
  return undefined;
}

function encodeSegment(segment: string): string {
  return encodeURI(segment).replace(/#/g, "%23");
}

/**
 * Badge for a PDF-backed cert that may also exist in `extras`: the PDF's own
 * badge config wins per field, the extra fills any gap (typically the
 * verification URL), so a title collision never silently drops data.
 */
function mergeExtraBadge(
  primary: CertificationBadge | undefined,
  fallback: ExtraCredential | undefined,
): CertificationBadge | undefined {
  if (!primary) {
    return fallback
      ? {
          image: fallback.image,
          url: fallback.url,
          tag: fallback.tag,
          highlight: fallback.highlight,
        }
      : undefined;
  }
  if (!fallback) return primary;
  return {
    image: primary.image ?? fallback.image,
    url: primary.url ?? fallback.url,
    tag: primary.tag ?? fallback.tag,
    highlight: primary.highlight || fallback.highlight,
  };
}

function readCertifications(
  folder: string,
  badges: Record<string, CertificationBadge>,
  itemsOrder: Record<string, string[]>,
  extras: Record<string, ExtraCredential[]>,
): Certification[] {
  const folderPath = path.join(CERTS_DIR, folder);
  const preferred = itemsOrder[normalizeKey(folder)] ?? [];

  const extrasByKey = new Map(
    (extras[normalizeKey(folder)] ?? []).map((e) => [
      normalizeKey(e.title),
      e,
    ]),
  );

  const fromPdfs: Certification[] = fs
    .readdirSync(folderPath)
    .filter((f) => f.toLowerCase().endsWith(".pdf"))
    .map((f) => {
      const title = f.replace(/\.pdf$/i, "");
      return {
        title,
        file: `/certifications/${encodeSegment(folder)}/${encodeSegment(f)}`,
        badge: mergeExtraBadge(
          badges[normalizeKey(title)],
          extrasByKey.get(normalizeKey(title)),
        ),
      };
    });

  // Config-only credentials without a matching PDF on disk (the PDF path
  // above already absorbed any colliding extra via mergeExtraBadge).
  const pdfKeys = new Set(fromPdfs.map((c) => normalizeKey(c.title)));
  const fromExtras: Certification[] = [...extrasByKey.entries()]
    .filter(([key]) => !pdfKeys.has(key))
    .map(([, e]) => ({
      title: e.title,
      badge: {
        image: e.image,
        url: e.url,
        tag: e.tag,
        highlight: e.highlight,
      },
    }));

  return [...fromPdfs, ...fromExtras].sort((a, b) => {
    const normA = normalizeKey(a.title);
    const normB = normalizeKey(b.title);
    const indexA = preferred.indexOf(normA);
    const indexB = preferred.indexOf(normB);

    if (indexA !== -1 && indexB !== -1) return indexA - indexB;
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    return a.title.localeCompare(b.title, "es");
  });
}

function buildCertificationGroups(
  raw: OrderConfig | null,
): CertificationGroup[] {
  try {
    const folders = fs
      .readdirSync(CERTS_DIR, { withFileTypes: true })
      .filter(
        (entry) =>
          entry.isDirectory() &&
          entry.name !== "order.json" &&
          entry.name !== "logos",
      )
      .map((entry) => entry.name);

    const order = readOrder(raw);
    const badges = readBadges(raw);
    const itemsOrder = readItemsOrder(raw);
    const extras = readExtras(raw);
    const sortedFolders = [...folders].sort((a, b) => a.localeCompare(b, "es"));
    const ordered = order.filter((name) => folders.includes(name));
    const unlisted = sortedFolders.filter((name) => !ordered.includes(name));

    return [...ordered, ...unlisted].map((name) => ({
      name,
      certifications: readCertifications(name, badges, itemsOrder, extras),
      logo: readLogo(name),
    }));
  } catch {
    return [];
  }
}

export function getCertificationGroups(): CertificationGroup[] {
  return buildCertificationGroups(readOrderConfig());
}

export function getCertifications(): Certification[] {
  const raw = readOrderConfig();
  const all = buildCertificationGroups(raw).flatMap(
    (group) => group.certifications,
  );
  const cvSelection = readCvSelection(raw);
  if (cvSelection.length === 0) return all;

  const byKey = new Map(all.map((cert) => [normalizeKey(cert.title), cert]));
  const selected: Certification[] = [];
  for (const title of cvSelection) {
    const cert = byKey.get(normalizeKey(title));
    if (cert) selected.push(cert);
  }
  return selected;
}
