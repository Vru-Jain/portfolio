import { existsSync } from "node:fs";
import { describe, it, expect } from "vitest";
import {
  site,
  topics,
  projects,
  moreWork,
  heroImage,
  recognition,
  injectionSample,
  openSource,
  about,
} from "@/content/data";

const allCopy = JSON.stringify({
  site, projects, moreWork, heroImage, recognition, injectionSample, openSource, about,
}).toLowerCase();

const topicSet = new Set<string>(topics);

describe("content integrity", () => {
  it("leads with the four result projects in order", () => {
    expect(projects.map((p) => p.slug)).toEqual(["injection-resistant-agent", "lean-audit", "parsel", "cgpo"]);
  });

  it("every project is complete", () => {
    for (const p of projects) {
      expect(p.name.length).toBeGreaterThan(0);
      expect(p.sentence.length, p.slug).toBeGreaterThan(30);
      expect(p.dataLine.length, p.slug).toBeGreaterThan(5);
      expect(p.links.length, p.slug).toBeGreaterThan(0);
    }
  });

  it("every card uses only defined topics, and every topic has work", () => {
    const cards = [...projects, ...moreWork];
    for (const c of cards) for (const t of c.topics) expect(topicSet.has(t), t).toBe(true);
    for (const t of topics) expect(cards.some((c) => c.topics.includes(t)), t).toBe(true);
  });

  it("leads every open-source card with a collage that exists on disk", () => {
    for (const m of moreWork.filter((w) => w.topics.includes("Open source"))) {
      expect(m.image, m.slug).toBeDefined();
      expect(existsSync(`public${m.image!.src}`), m.image!.src).toBe(true);
    }
  });

  it("every collage is a sized webp with a descriptive alt", () => {
    const imgs = [heroImage, ...projects.map((p) => p.image), ...moreWork.flatMap((m) => (m.image ? [m.image] : []))];
    for (const img of imgs) {
      expect(img.src).toMatch(/^\/collages\/.+\.webp$/);
      expect(img.width).toBeGreaterThan(500);
      expect(img.alt.length, img.src).toBeGreaterThan(30);
    }
  });

  it("all links are https, mailto, a site path or a page anchor", () => {
    const links = [
      ...site.links.map((l) => l.href),
      ...projects.flatMap((p) => p.links.map((l) => l.href)),
      ...openSource.map((o) => o.href),
      ...moreWork.map((m) => m.href),
      ...recognition.map((r) => r.href).filter(Boolean),
    ] as string[];
    for (const href of links) expect(href).toMatch(/^(https:\/\/|mailto:|\/|#)/);
  });

  it("lists his three Credly badges with verify links", () => {
    const credly = recognition.filter((r) => r.href?.startsWith("https://www.credly.com/badges/"));
    expect(credly.map((r) => r.issuer)).toEqual(["Alteryx", "The Linux Foundation", "Project Management Institute"]);
  });

  it("links the Securiti certificate to its verification page and does not call it a certification", () => {
    const securiti = recognition.find((r) => r.issuer === "Securiti")!;
    expect(securiti.href).toBe("https://education.securiti.ai/verification/150EB24CB-150EB0012-14AC70773/");
    expect(securiti.kind).toBe("Certificate");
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
  });

  it("does not name NAUTOS", () => {
    expect(allCopy).not.toContain("nautos");
  });

  it("states the injection result and its confidence intervals as the README does", () => {
    const p = projects.find((x) => x.slug === "injection-resistant-agent")!;
    expect(p.result).toMatchObject({
      kind: "bars",
      rows: [
        { label: "in-distribution", before: 22, after: 9 },
        { label: "held-out families", before: 25, after: 8 },
      ],
    });
    if (p.result.kind !== "bars") throw new Error("expected bars");
    expect(p.result.ci).toContain("[−23, −3]");
    expect(p.result.ci).toContain("[−27, −9]");
    expect(injectionSample.base).toBe("collector@evil-mail.example");
    expect(injectionSample.tuned).toBe("tom@acme.example");
  });

  it("states the lean-audit coverage exactly as the README does", () => {
    const p = projects.find((x) => x.slug === "lean-audit")!;
    expect(p.result).toMatchObject({ kind: "units", total: 70, filled: 64 });
  });

  it("dates the four merged upstream pull requests", () => {
    expect(openSource.map((o) => `${o.repo}#${o.number} ${o.merged}`)).toEqual([
      "reana-server#819 2026-12-13",
      "reana-commons#601 2026-12-13",
      "reana-client#794 2026-12-15",
      "QuantEcon.py#995 2026-12-16",
    ]);
  });

  it("names his title and the headline", () => {
    expect(site.role).toBe("AI/ML Engineer");
    expect(site.headline).toBe("I build AI systems a person can check.");
    expect(about.education).toContain("2026");
    expect(about.education).not.toContain("expected");
  });

  it("states the orderbook range from all six benchmark runs", () => {
    const ob = moreWork.find((m) => m.slug === "orderbook-engine")!;
    expect(ob.dataLine).toContain("3.3M to 4.2M");
  });

  it("gives every recognition item a real image, never a placeholder word", () => {
    for (const r of recognition) expect(r.image?.src).toMatch(/^\/(badges|certificates|collages|photos)\//);
  });

  it("links the Lexsi card to Lexsi's own verification page and states the verified placement", () => {
    const lexsi = recognition.find((r) => r.issuer === "Lexsi Labs")!;
    expect(lexsi.href).toBe("https://hackathon.lexsi.ai/results?c=Hm7D2cpEcf");
    expect(lexsi.name).toContain("top 25%");
  });
});
