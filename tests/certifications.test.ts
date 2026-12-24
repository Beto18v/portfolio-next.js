import path from "node:path";
import { beforeEach, describe, expect, it, vi } from "vitest";

const fsMock = vi.hoisted(() => ({
  readFileSync: vi.fn(),
  readdirSync: vi.fn(),
  existsSync: vi.fn(),
}));

vi.mock("fs", () => ({ default: fsMock }));

import { getCertificationGroups, getCertifications } from "@/lib/get-certifications";

const CERTS_DIR = path.join(process.cwd(), "public", "certifications");
const ORDER_FILE = path.join(CERTS_DIR, "order.json");
const LOGOS_DIR = path.join(CERTS_DIR, "logos");

type FakeTree = {
  /** Parsed order.json; "missing" and "invalid" simulate a broken file. */
  order?: Record<string, unknown> | "missing" | "invalid";
  /** Institution folder name → file names inside it. */
  folders: Record<string, string[]>;
  /** Logo file names inside public/certifications/logos. */
  logos?: string[];
};

function isSamePath(a: string, b: string): boolean {
  return path.normalize(a) === path.normalize(b);
}

/** Point the fs mock at a fake certifications folder. */
function setupFs(tree: FakeTree): void {
  const folderNames = Object.keys(tree.folders);
  const logoFiles = tree.logos ?? [];

  fsMock.readFileSync.mockImplementation((file: string) => {
    if (!isSamePath(file, ORDER_FILE)) throw new Error("ENOENT");
    if (tree.order === "missing") throw new Error("ENOENT");
    if (tree.order === "invalid") return "{ not valid json";
    return JSON.stringify(tree.order ?? {});
  });

  fsMock.existsSync.mockImplementation((file: string) =>
    logoFiles.some((name) => isSamePath(path.join(LOGOS_DIR, name), file)),
  );

  fsMock.readdirSync.mockImplementation(
    (dir: string, options?: { withFileTypes?: boolean }) => {
      if (options?.withFileTypes) {
        if (!isSamePath(dir, CERTS_DIR)) throw new Error("ENOENT");
        return [
          { name: "order.json", isDirectory: () => false },
          { name: "logos", isDirectory: () => false },
          ...folderNames.map((name) => ({ name, isDirectory: () => true })),
        ];
      }
      const folder = folderNames.find((name) =>
        isSamePath(path.join(CERTS_DIR, name), dir),
      );
      if (!folder) throw new Error("ENOENT");
      return tree.folders[folder];
    },
  );
}

beforeEach(() => {
  vi.clearAllMocks();
});

describe("getCertificationGroups", () => {
  it("orders groups by order.json and puts unlisted folders last, alphabetically", () => {
    setupFs({
      order: { order: ["Zeta", "Alfa"] },
      folders: { Zeta: [], Alfa: [], Bravo: [], Charlie: [] },
    });

    expect(getCertificationGroups().map((g) => g.name)).toEqual([
      "Zeta",
      "Alfa",
      "Bravo",
      "Charlie",
    ]);
  });

  it("does not treat order.json or logos as certification groups", () => {
    setupFs({ folders: { Alfa: [] }, logos: ["alfa-logo.png"] });

    expect(getCertificationGroups().map((g) => g.name)).toEqual(["Alfa"]);
  });

  it.each(["missing", "invalid"] as const)(
    "falls back to alphabetical groups when order.json is %s",
    (state) => {
      setupFs({ order: state, folders: { Zeta: [], Alfa: [], Bravo: [] } });

      expect(getCertificationGroups().map((g) => g.name)).toEqual([
        "Alfa",
        "Bravo",
        "Zeta",
      ]);
    },
  );

  it("returns an empty list when the certifications folder cannot be read", () => {
    fsMock.readFileSync.mockReturnValue("{}");
    fsMock.readdirSync.mockImplementation(() => {
      throw new Error("EACCES");
    });

    expect(getCertificationGroups()).toEqual([]);
  });
});

describe("certification order inside a group", () => {
  it("uses items order and appends unlisted titles alphabetically", () => {
    setupFs({
      order: { items: { Alfa: ["Zulu", "alfa"] } },
      folders: { Alfa: ["zulu.pdf", "alfa.pdf", "mike.pdf"] },
    });

    const [group] = getCertificationGroups();
    expect(group.certifications.map((c) => c.title)).toEqual([
      "zulu",
      "alfa",
      "mike",
    ]);
  });

  it("ignores files that are not PDFs", () => {
    setupFs({ folders: { Alfa: ["one.pdf", "notes.txt", "cover.png"] } });

    const [group] = getCertificationGroups();
    expect(group.certifications.map((c) => c.title)).toEqual(["one"]);
  });

  it("matches titles regardless of case and accents", () => {
    setupFs({
      order: {
        items: { ALFA: ["PROGRAMACIÓN"] },
        badges: { Programacion: { url: "https://verify.example/p" } },
      },
      folders: { alfa: ["programacion.pdf"] },
    });

    const [cert] = getCertificationGroups()[0].certifications;
    expect(cert.badge?.url).toBe("https://verify.example/p");
  });

  it("encodes spaces and # in folder and file paths", () => {
    setupFs({ folders: { "Big School": ["Curso #1.pdf"] } });

    const [cert] = getCertificationGroups()[0].certifications;
    expect(cert.file).toBe("/certifications/Big%20School/Curso%20%231.pdf");
  });
});

describe("badges", () => {
  it("accepts a string shorthand and an object with only a url", () => {
    setupFs({
      order: {
        badges: {
          Uno: "/badges/uno.png",
          Dos: { url: "https://verify.example/dos" },
        },
      },
      folders: { Alfa: ["uno.pdf", "dos.pdf"] },
    });

    const certs = getCertificationGroups()[0].certifications;
    expect(certs.find((c) => c.title === "uno")?.badge?.image).toBe(
      "/badges/uno.png",
    );
    expect(certs.find((c) => c.title === "dos")?.badge?.url).toBe(
      "https://verify.example/dos",
    );
  });

  it("ignores badge entries without image or url", () => {
    setupFs({
      order: { badges: { Uno: { tag: "Título" }, Dos: { image: 42 } } },
      folders: { Alfa: ["uno.pdf", "dos.pdf"] },
    });

    const certs = getCertificationGroups()[0].certifications;
    expect(certs.every((c) => c.badge === undefined)).toBe(true);
  });
});

describe("extras", () => {
  it("drops extras without a verification url", () => {
    setupFs({
      order: { extras: { Alfa: [{ title: "Sin enlace", image: "/badges/x.png" }] } },
      folders: { Alfa: [] },
    });

    expect(getCertificationGroups()[0].certifications).toEqual([]);
  });

  it("adds badge-only credentials with no PDF", () => {
    setupFs({
      order: {
        extras: {
          Alfa: [
            {
              title: "Badge",
              image: "/badges/b.png",
              url: "https://verify.example/b",
              highlight: true,
            },
          ],
        },
      },
      folders: { Alfa: [] },
    });

    const [cert] = getCertificationGroups()[0].certifications;
    expect(cert.title).toBe("Badge");
    expect(cert.file).toBeUndefined();
    expect(cert.badge).toEqual({
      image: "/badges/b.png",
      url: "https://verify.example/b",
      tag: undefined,
      highlight: true,
    });
  });

  it("merges an extra into a PDF cert with the same title without duplicating it", () => {
    setupFs({
      order: {
        badges: { Dos: { image: "/badges/dos.png" } },
        extras: { Alfa: [{ title: "dos", url: "https://verify.example/dos" }] },
      },
      folders: { Alfa: ["Dos.pdf"] },
    });

    const certs = getCertificationGroups()[0].certifications;
    expect(certs).toHaveLength(1);
    expect(certs[0].file).toBe("/certifications/Alfa/Dos.pdf");
    expect(certs[0].badge).toEqual({
      image: "/badges/dos.png",
      url: "https://verify.example/dos",
      tag: undefined,
      highlight: false,
    });
  });
});

describe("institution logos", () => {
  it("links the logo when logos/{slug}-logo.png exists", () => {
    setupFs({ folders: { "Big School": [] }, logos: ["bigschool-logo.png"] });

    expect(getCertificationGroups()[0].logo).toBe(
      "/certifications/logos/bigschool-logo.png",
    );
  });

  it("omits the logo when the file is missing", () => {
    setupFs({ folders: { "Big School": [] } });

    expect(getCertificationGroups()[0].logo).toBeUndefined();
  });
});

describe("getCertifications", () => {
  it("returns every certification when order.json has no cv selection", () => {
    setupFs({ folders: { Alfa: ["uno.pdf", "dos.pdf"] } });

    expect(getCertifications().map((c) => c.title)).toEqual(["dos", "uno"]);
  });

  it("uses the cv list order and ignores unknown titles", () => {
    setupFs({
      order: { cv: ["Uno", "No existe", "Dos"] },
      folders: { Alfa: ["uno.pdf", "dos.pdf"] },
    });

    expect(getCertifications().map((c) => c.title)).toEqual(["uno", "dos"]);
  });
});
