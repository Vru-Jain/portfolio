import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { WorkSequence } from "@/components/work-sequence";
import { WorkPipeline } from "@/components/work-pipeline";
import type { Frame, PipelineStage } from "@/content/data";

const frames: Frame[] = [
  { src: "/work/demo-1-800.webp", width: 800, height: 380, caption: "first state" },
  { src: "/work/demo-2-800.webp", width: 800, height: 380, caption: "second state" },
  { src: "/work/demo-3-800.webp", width: 800, height: 380, caption: "third state" },
];

const stages: PipelineStage[] = [
  { label: "PDF", detail: "the document arrives" },
  { label: "extract", detail: "tables are reconstructed" },
  { label: "Excel", detail: "one file per document" },
];

describe("WorkSequence", () => {
  it("renders a real screenshot before any JS runs", () => {
    // renderToStaticMarkup never runs effects, so this is what a crawler, a
    // failed hydration, or a reduced-motion visitor is left with. Frame 0 must
    // be the marked one, or the card is a blank box.
    const html = renderToStaticMarkup(<WorkSequence frames={frames} name="Demo" />);
    expect(html).toContain("demo-1-800.webp");
    expect(html).toContain("first state");
    expect(html).not.toContain("second state");
  });

  it("marks exactly one frame as the visible one", () => {
    // Every frame ships in the markup so they can cross-fade, but only the
    // current one carries data-on; the rest are held at opacity 0 by CSS.
    const html = renderToStaticMarkup(<WorkSequence frames={frames} name="Demo" />);
    expect(html).toContain("demo-3-800.webp");
    expect((html.match(/data-on=""/g) ?? []).length).toBe(1);
  });

  it("keeps the poster frame mounted when the observer never fires", () => {
    render(<WorkSequence frames={frames} name="Demo" />);
    expect(screen.getByAltText("Demo interface")).toBeInTheDocument();
    expect(screen.getByText("first state")).toBeInTheDocument();
  });

  it("gives only the poster frame alt text, so the stack is not read three times", () => {
    render(<WorkSequence frames={frames} name="Demo" />);
    expect(screen.getAllByAltText("Demo interface")).toHaveLength(1);
  });
});

describe("WorkPipeline", () => {
  it("renders every stage and the first detail before any JS runs", () => {
    const html = renderToStaticMarkup(<WorkPipeline stages={stages} />);
    for (const s of stages) expect(html).toContain(s.label);
    expect(html).toContain("the document arrives");
    expect(html).not.toContain("one file per document</span>");
  });

  it("lights only the first stage initially", () => {
    const html = renderToStaticMarkup(<WorkPipeline stages={stages} />);
    expect((html.match(/data-on=""/g) ?? []).length).toBe(1);
  });

  it("stays legible after mount with no scrolling", () => {
    render(<WorkPipeline stages={stages} />);
    expect(screen.getByText("extract")).toBeInTheDocument();
    expect(screen.getByText("the document arrives")).toBeInTheDocument();
  });
});
