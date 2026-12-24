import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { siteConfig } from "@/lib/site";
import { pageMetadata } from "@/lib/site/pages";
import type { ProjectSectionId } from "@/lib/types";

type LocalizedEntry = { path: string; es: unknown; en: unknown };

/** Collect every object shaped like { es, en } with a readable path. */
function collectLocalized(value: unknown, pathPrefix = ""): LocalizedEntry[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) =>
      collectLocalized(item, `${pathPrefix}[${i}]`),
    );
  }
  if (!value || typeof value !== "object") return [];

  const record = value as Record<string, unknown>;
  const entries: LocalizedEntry[] = [];

  if ("es" in record && "en" in record) {
    entries.push({ path: pathPrefix, es: record.es, en: record.en });
  }

  for (const [key, child] of Object.entries(record)) {
    entries.push(
      ...collectLocalized(child, pathPrefix ? `${pathPrefix}.${key}` : key),
    );
  }
  return entries;
}

describe("i18n data completeness", () => {
  const localized = collectLocalized(siteConfig, "siteConfig");
  const pageLocalized = collectLocalized(pageMetadata, "pageMetadata");

  it("finds localized content in siteConfig and page metadata", () => {
    expect(localized.length).toBeGreaterThan(0);
    expect(pageLocalized.length).toBeGreaterThan(0);
  });

  it("gives every siteConfig entry a non-empty es and en string", () => {
    const broken = localized.filter(
      ({ es, en }) =>
        typeof es !== "string" ||
        typeof en !== "string" ||
        es.trim() === "" ||
        en.trim() === "",
    );

    expect(broken.map((entry) => entry.path)).toEqual([]);
  });

  it("gives every page metadata entry a non-empty es and en string", () => {
    const broken = pageLocalized.filter(
      ({ es, en }) =>
        typeof es !== "string" ||
        typeof en !== "string" ||
        es.trim() === "" ||
        en.trim() === "",
    );

    expect(broken.map((entry) => entry.path)).toEqual([]);
  });
});

describe("project data integrity", () => {
  const validSectionIds: ProjectSectionId[] = [
    "ai-automation",
    "web-saas",
    "extensions-tools",
  ];

  it("has unique project ids", () => {
    const ids = siteConfig.projects
      .map((project) => project.id)
      .filter((id): id is string => Boolean(id));

    expect(new Set(ids).size).toBe(ids.length);
  });

  it("uses valid section ids", () => {
    const invalid = siteConfig.projects
      .filter(
        (project) =>
          project.sectionId !== undefined &&
          !validSectionIds.includes(project.sectionId),
      )
      .map((project) => project.id ?? project.title.en);

    expect(invalid).toEqual([]);
  });

  it("points every project image to an existing file in public/", () => {
    const missing = siteConfig.projects
      .filter(
        (project) =>
          !fs.existsSync(
            path.join(process.cwd(), "public", project.image),
          ),
      )
      .map((project) => `${project.id ?? project.title.en}: ${project.image}`);

    expect(missing).toEqual([]);
  });
});
