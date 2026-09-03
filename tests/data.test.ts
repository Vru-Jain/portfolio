/**
 * Content interview — NOT YET CONDUCTED.
 *
 * Task 3 Step 1 (the live content interview with Vrushabh) was skipped for
 * this commit per explicit overnight-mode instruction — he was asleep and
 * several facts cannot be guessed responsibly. This comment block stands in
 * for the "record answers here" step the plan calls for; there are no real
 * answers yet, only the decisions made to unblock a local, unpublished commit.
 *
 * Still pending real interview (must be revisited before the site is ever
 * shared or deployed):
 *   - about.education — left as "" (empty string). Never invent a degree,
 *     institution, or year. See the skipped test below.
 *   - NAUTOS stack + links — left as [] (empty). Backend/frontend stack and
 *     whether any public link exists are unconfirmed. The flagship is
 *     exempted from the stack-length assertion below (// TODO(interview)).
 *   - NAUTOS metric label ("per-document processing time") — what exactly
 *     the "22 min -> 40 sec" figure measures is unconfirmed.
 *   - Sana & Co / Mahalaxmi Jewellers — committed with no href; confirm
 *     whether either business has a public link worth listing.
 *   - CGPO / Parsel role & timeline lines are the plan's approved draft
 *     values, carried over unconfirmed.
 *
 * Decided for this commit by explicit instruction (not interview, but
 * authoritative for now):
 *   - NAUTOS role: "Solo developer", timeline: "2025 - present".
 *   - site.statusLine: "building NAUTOS at Martech · training A2C agents on
 *     rented GPUs" (verbatim).
 *   - Sana & Co / Mahalaxmi Jewellers: no href.
 */

import { describe, it, expect } from "vitest";
import {
  site,
  flagships,
  alsoBuilt,
  certifications,
  about,
  pullQuote,
} from "@/content/data";

const allCopy = JSON.stringify({
  site, flagships, alsoBuilt, certifications, about, pullQuote,
}).toLowerCase();

describe("content integrity", () => {
  it("has exactly the three flagships in spec order", () => {
    expect(flagships.map((f) => f.slug)).toEqual(["nautos", "cgpo", "parsel"]);
  });

  it("every flagship is complete", () => {
    for (const f of flagships) {
      expect(f.name.length).toBeGreaterThan(0);
      expect(f.tagline.length).toBeGreaterThan(20);
      expect(f.dek.length).toBeGreaterThan(20);
      if (f.slug !== "nautos") {
        expect(f.stack.length).toBeGreaterThan(2);
      } // TODO(interview): NAUTOS stack is [] pending interview — exempted above
      expect(f.role.length).toBeGreaterThan(0);
      expect(f.timeline.length).toBeGreaterThan(0);
    }
  });

  it("all links are https, mailto, or site-relative", () => {
    const links = [
      ...site.links.map((l) => l.href),
      ...flagships.flatMap((f) => f.links.map((l) => l.href)),
      ...alsoBuilt.map((p) => p.href).filter(Boolean),
      ...certifications.map((c) => c.href).filter(Boolean),
    ] as string[];
    for (const href of links) {
      expect(href).toMatch(/^(https:\/\/|mailto:|\/)/);
    }
  });

  it("has exactly the 3 curated certifications (decided 2026-07-07)", () => {
    expect(certifications).toHaveLength(3);
    expect(allCopy).toContain("financial markets");
    expect(allCopy).toContain("data analysis");
    expect(allCopy).toContain("blue prism");
    expect(allCopy).not.toContain("crash course on python");
  });

  it("contains no banned copy", () => {
    for (const banned of ["student", "passionate", "crafting scalable", "cutting-edge"]) {
      expect(allCopy).not.toContain(banned);
    }
  });

  it("contains no em dashes, ever (decided 2026-07-11)", () => {
    expect(allCopy).not.toContain("—");
  });

  it("status line and location are set", () => {
    expect(site.statusLine).toContain("NAUTOS");
    expect(site.location).toBe("Mumbai");
    expect(about.bio.length).toBeGreaterThanOrEqual(2);
  });

  it("every flagship has a data line", () => {
    for (const f of flagships) {
      expect(f.dataLine.length).toBeGreaterThan(5);
    }
  });

  it("thesis contains the emphasis phrase verbatim", () => {
    expect(site.thesis).toContain(site.thesisEmphasis);
  });

  it("education line is set (from CV, 2026-07)", () => {
    expect(about.education.length).toBeGreaterThan(10);
  });

  it("every flagship has exactly one card visual", () => {
    // A card is either a screenshot sequence or a drawn pipeline, never both
    // and never neither, or SelectedWork renders an empty or doubled slot.
    for (const f of flagships) {
      const visuals = [f.sequence, f.pipeline].filter(Boolean);
      expect(visuals, `${f.slug} card visual`).toHaveLength(1);
    }
  });

  it("every sequence frame is complete and captioned", () => {
    for (const f of flagships) {
      if (!f.sequence) continue;
      // Fewer than two frames means useScrollStage never arms and the card is
      // just a static image wearing a sequence's clothes.
      expect(f.sequence.length, `${f.slug} frames`).toBeGreaterThanOrEqual(2);
      for (const frame of f.sequence) {
        expect(frame.src).toMatch(/^\/work\/.+\.webp$/);
        expect(frame.width).toBeGreaterThan(0);
        expect(frame.height).toBeGreaterThan(0);
        expect(frame.caption.length).toBeGreaterThan(5);
      }
      // Frames cross-fade in one box, so they must share a shape.
      const shapes = new Set(f.sequence.map((x) => `${x.width}x${x.height}`));
      expect(shapes.size, `${f.slug} frame dimensions`).toBe(1);
    }
  });

  it("every pipeline stage is labelled and explained", () => {
    for (const f of flagships) {
      if (!f.pipeline) continue;
      expect(f.pipeline.length).toBeGreaterThanOrEqual(2);
      for (const stage of f.pipeline) {
        expect(stage.label.length).toBeGreaterThan(1);
        expect(stage.detail.length).toBeGreaterThan(10);
      }
    }
  });

  it("NAUTOS shows only its public marketing site", () => {
    // The product itself runs on client vessel documentation. If a frame ever
    // points somewhere other than a nautos-* capture, someone has screenshotted
    // the application behind the login.
    const nautos = flagships.find((f) => f.slug === "nautos");
    for (const frame of nautos?.sequence ?? []) {
      expect(frame.src).toMatch(/^\/work\/nautos-/);
    }
  });
});
