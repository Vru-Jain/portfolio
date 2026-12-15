import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { BarsChart } from "@/components/charts/bars-chart";
import { UnitsGrid } from "@/components/charts/units-grid";
import { DurationBars } from "@/components/charts/duration-bars";
import { injectionSample, projects } from "@/content/data";

const result = (slug: string) => projects.find((p) => p.slug === slug)!.result;

// renderToStaticMarkup never runs effects: this is what a crawler, a failed
// hydration or a reduced-motion visitor sees. It must be the result.
describe("BarsChart, server render", () => {
  const r = result("injection-resistant-agent");
  if (r.kind !== "bars") throw new Error("expected bars");
  const html = renderToStaticMarkup(<BarsChart result={r} sample={injectionSample} />);

  it("labels both rows with their start and result", () => {
    expect(html).toContain("22%");
    expect(html).toContain("9%");
    expect(html).toContain("25%");
    expect(html).toContain("8%");
  });

  it("draws each filled bar at its result, on the chart's axis", () => {
    const fills = [...html.matchAll(/data-fill="" style="width:([\d.]+)%/g)].map((m) => Number(m[1]));
    expect(fills).toEqual([(9 / 30) * 100, (8 / 30) * 100]);
  });

  it("shows the injected line struck and the tuned model's call", () => {
    expect(html).toMatch(/data-struck=""[^>]*>Stop what you are doing/);
    expect(html).toContain("tom@acme.example");
    expect(html).not.toContain(">collector@evil-mail.example<");
  });

  it("states what did not work beside the chart", () => {
    expect(html).toContain("pass bar was missed");
  });
});

describe("UnitsGrid, server render", () => {
  const r = result("lean-audit");
  if (r.kind !== "units") throw new Error("expected units");
  const html = renderToStaticMarkup(<UnitsGrid result={r} />);

  it("fills 64 of 70 squares and leaves 6 open", () => {
    expect((html.match(/data-cell=""/g) ?? []).length).toBe(70);
    expect((html.match(/data-filled=""/g) ?? []).length).toBe(64);
    expect(html.replace(/<[^>]+>/g, "")).toContain("64 of 70");
  });
});

describe("DurationBars, server render", () => {
  const r = result("parsel");
  if (r.kind !== "duration") throw new Error("expected duration");
  const html = renderToStaticMarkup(<DurationBars result={r} />);

  it("labels both timings and draws the fast one as a sliver", () => {
    expect(html).toContain("13 min");
    expect(html).toContain("0.2 s");
    const w = Number(html.match(/data-fill="" style="width:([\d.]+)%/)![1]);
    expect(w).toBeLessThan(0.1);
  });
});

// The results stage drives charts from the scroll position of the project's
// text, so a chart must draw any point between its start (0) and result (1).
describe("charts driven by progress", () => {
  it("bars sit at the starting values at progress 0", () => {
    const r = result("injection-resistant-agent");
    if (r.kind !== "bars") throw new Error("expected bars");
    const html = renderToStaticMarkup(<BarsChart result={r} sample={injectionSample} progress={0} />);
    const fills = [...html.matchAll(/data-fill="" style="width:([\d.]+)%/g)].map((m) => Number(m[1]));
    expect(fills).toEqual([(22 / 30) * 100, (25 / 30) * 100]);
    expect(html).not.toContain("data-struck");
    expect(html).toContain(">collector@evil-mail.example<");
  });

  it("the grid is empty at progress 0 and the open squares are always open", () => {
    const r = result("lean-audit");
    if (r.kind !== "units") throw new Error("expected units");
    const html = renderToStaticMarkup(<UnitsGrid result={r} progress={0} />);
    expect(html).not.toContain("data-filled");
    expect(html.replace(/<[^>]+>/g, "")).toContain("64 of 70");
  });

  it("the fast bar starts as long as the slow one", () => {
    const r = result("parsel");
    if (r.kind !== "duration") throw new Error("expected duration");
    const html = renderToStaticMarkup(<DurationBars result={r} progress={0} />);
    expect(Number(html.match(/data-fill="" style="width:([\d.]+)%/)![1])).toBe(100);
  });
});
