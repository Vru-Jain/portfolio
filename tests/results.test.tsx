import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { Results } from "@/components/site/results";
import { Plate } from "@/components/plate";
import { projects } from "@/content/data";

describe("Results", () => {
  it("renders one row per project, each addressable by its slug", () => {
    const { container } = render(<Results />);
    const ids = Array.from(container.querySelectorAll("article")).map((a) => a.id);
    expect(ids).toEqual(projects.map((p) => p.slug));
  });

  it("gives every row its name, sentence and data line", () => {
    render(<Results />);
    for (const p of projects) {
      const row = document.getElementById(p.slug)!;
      expect(within(row).getByRole("heading", { level: 3 }).textContent).toBe(p.name);
      expect(within(row).getByText(p.sentence)).toBeInTheDocument();
      expect(within(row).getByText(p.dataLine)).toBeInTheDocument();
    }
  });

  it("opens outside links in a new tab without a referrer, and keeps case studies in the tab", () => {
    render(<Results />);
    for (const a of screen.getAllByRole("link")) {
      const href = a.getAttribute("href")!;
      if (href.startsWith("https://")) {
        expect(a).toHaveAttribute("target", "_blank");
        expect(a.getAttribute("rel")).toContain("noreferrer");
      } else {
        expect(a).not.toHaveAttribute("target");
      }
    }
  });

  it("names each row's ideas, tying it back to the map", () => {
    render(<Results />);
    const row = document.getElementById("lean-audit")!;
    expect(within(row).getByText(/checkable output/)).toBeInTheDocument();
  });
});

describe("Plate", () => {
  const plate = { still: "/plates/demo.webp", width: 1200, height: 675, alt: "A stack of printed emails" };

  it("says it is AI-generated and reserves its box", () => {
    render(<Plate plate={plate} />);
    expect(screen.getByText("Illustration, AI-generated.")).toBeInTheDocument();
    const img = screen.getByAltText("A stack of printed emails");
    expect(img).toHaveAttribute("width", "1200");
    expect(img).toHaveAttribute("height", "675");
  });

  it("renders fully open (no clip) before any scroll", () => {
    const html = renderToStaticMarkup(<Plate plate={plate} />);
    expect(html).toContain("clip-path:inset(0% round 12px)");
  });
});

describe("Results with plates", () => {
  it("gives every project a plate", () => {
    render(<Results />);
    expect(screen.getAllByText("Illustration, AI-generated.")).toHaveLength(projects.length);
  });
});
