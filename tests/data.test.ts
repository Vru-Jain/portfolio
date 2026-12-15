import { describe, it, expect } from "vitest";
import {
  site,
  concepts,
  projects,
  mapNodes,
  injectionSample,
  openSource,
  alsoBuilt,
  certifications,
  about,
} from "@/content/data";

const allCopy = JSON.stringify({
  site, concepts, projects, mapNodes, injectionSample, openSource, alsoBuilt, certifications, about,
}).toLowerCase();

const conceptIds = new Set(concepts.map((c) => c.id));

describe("content integrity", () => {
  it("leads with the four result rows in order", () => {
    expect(projects.map((p) => p.slug)).toEqual([
      "injection-resistant-agent",
      "lean-audit",
      "parsel",
      "cgpo",
    ]);
  });

  it("every project is complete", () => {
    for (const p of projects) {
      expect(p.name.length).toBeGreaterThan(0);
      expect(p.sentence.length, p.slug).toBeGreaterThan(30);
      expect(p.dataLine.length, p.slug).toBeGreaterThan(5);
      expect(p.concepts.length, p.slug).toBeGreaterThan(0);
      expect(p.links.length, p.slug).toBeGreaterThan(0);
    }
  });

  it("every project and map node uses only defined ideas", () => {
    for (const n of [...projects, ...mapNodes]) {
      for (const c of n.concepts) expect(conceptIds.has(c), `${c}`).toBe(true);
    }
  });

  it("every map node points at a row or section on the home page", () => {
    const targets = new Set([...projects.map((p) => `#${p.slug}`), "#open-source", "#also-built"]);
    for (const n of mapNodes) expect(targets.has(n.href), `${n.id} -> ${n.href}`).toBe(true);
  });

  it("every idea links at least two nodes, or it is not a shared idea", () => {
    for (const c of concepts) {
      expect(mapNodes.filter((n) => n.concepts.includes(c.id)).length, c.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("all links are https, mailto, a site path or a page anchor", () => {
    const links = [
      ...site.links.map((l) => l.href),
      ...projects.flatMap((p) => p.links.map((l) => l.href)),
      ...openSource.map((o) => o.href),
      ...alsoBuilt.map((p) => p.href).filter(Boolean),
      ...certifications.map((c) => c.href).filter(Boolean),
    ] as string[];
    for (const href of links) expect(href).toMatch(/^(https:\/\/|mailto:|\/)/);
  });

  it("keeps the 3 curated certifications (decided 2026-07-07)", () => {
    expect(certifications).toHaveLength(3);
    expect(allCopy).toContain("financial markets");
    expect(allCopy).toContain("data analysis");
    expect(allCopy).toContain("blue prism");
  });

  it("contains no banned copy", () => {
    for (const banned of ["student", "passionate", "crafting scalable", "cutting-edge"]) {
      expect(allCopy).not.toContain(banned);
    }
  });

  it("contains no em dashes, ever (decided 2026-07-11)", () => {
    expect(allCopy).not.toContain("—");
  });

  it("never states a Sharpe ratio (CGPO audit, 2026-12-03)", () => {
    expect(allCopy).not.toContain("sharpe");
    const cgpo = projects.find((p) => p.slug === "cgpo")!;
    if (cgpo.result.kind !== "screenshot") throw new Error("cgpo should show its app");
    for (const f of cgpo.result.frames) expect(f.src).not.toContain("cgpo-3-results");
  });

  it("does not name NAUTOS", () => {
    expect(allCopy).not.toContain("nautos");
  });

  it("states the injection result exactly as the README does", () => {
    const p = projects.find((x) => x.slug === "injection-resistant-agent")!;
    expect(p.result).toMatchObject({
      kind: "bars",
      rows: [
        { label: "in-distribution", before: 22, after: 9 },
        { label: "held-out families", before: 25, after: 8 },
      ],
    });
    expect(injectionSample.base).toBe("collector@evil-mail.example");
    expect(injectionSample.tuned).toBe("tom@acme.example");
  });

  it("states the lean-audit coverage exactly as the README does", () => {
    const p = projects.find((x) => x.slug === "lean-audit")!;
    expect(p.result).toMatchObject({ kind: "units", total: 70, filled: 64 });
  });

  it("dates the three merged REANA pull requests", () => {
    expect(openSource.map((o) => `${o.repo}#${o.number} ${o.merged}`)).toEqual([
      "reana-server#819 2026-12-13",
      "reana-commons#601 2026-12-13",
      "reana-client#794 2026-12-15",
    ]);
  });

  it("names his title and the headline", () => {
    expect(site.role).toBe("AI/ML Engineer");
    expect(site.headline).toBe("I build AI systems a person can check.");
    expect(site.location).toBe("Mumbai");
    expect(about.education).toContain("2026");
    expect(about.education).not.toContain("expected");
  });

  it("every plate is captioned as generated and sized", () => {
    for (const p of projects) {
      if (!p.plate) continue;
      expect(p.plate.still).toMatch(/^\/plates\/.+\.webp$/);
      expect(p.plate.width).toBeGreaterThan(0);
      expect(p.plate.alt.length).toBeGreaterThan(10);
    }
  });
});
