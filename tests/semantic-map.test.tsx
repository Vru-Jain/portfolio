import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Hero } from "@/components/site/hero";
import { SemanticMap } from "@/components/site/semantic-map";
import { concepts, mapNodes, site } from "@/content/data";

describe("Hero", () => {
  it("sets the headline as the only h1", () => {
    render(<Hero />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 }).textContent!.replace(/\u00a0/g, " ")).toBe(site.headline);
  });

  it("offers one action: the CV", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Download CV (PDF)" })).toHaveAttribute("href", "/cv.pdf");
  });
});

describe("SemanticMap", () => {
  it("links every node to its row or section", () => {
    const { container } = render(<SemanticMap layout="wide" />);
    const hrefs = Array.from(container.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"));
    expect(hrefs.sort()).toEqual(mapNodes.map((n) => n.href).sort());
  });

  it("makes each idea a toggle, all off at first", () => {
    render(<SemanticMap layout="wide" />);
    for (const c of concepts) {
      expect(screen.getByRole("button", { name: c.label })).toHaveAttribute("aria-pressed", "false");
    }
  });

  it("lights only the nodes that carry the pressed idea", () => {
    const { container } = render(<SemanticMap layout="wide" />);
    fireEvent.click(screen.getByRole("button", { name: "market data" }));
    expect(screen.getByRole("button", { name: "market data" })).toHaveAttribute("aria-pressed", "true");
    const lit = Array.from(container.querySelectorAll("[data-node][data-lit]")).map((n) => n.getAttribute("data-node"));
    const expected = mapNodes.filter((n) => n.concepts.includes("market-data")).map((n) => n.id);
    expect(lit.sort()).toEqual(expected.sort());
  });

  it("toggles from the keyboard and releases on a second press", () => {
    render(<SemanticMap layout="wide" />);
    const idea = screen.getByRole("button", { name: "hostile input" });
    fireEvent.keyDown(idea, { key: "Enter" });
    expect(idea).toHaveAttribute("aria-pressed", "true");
    fireEvent.keyDown(idea, { key: " " });
    expect(idea).toHaveAttribute("aria-pressed", "false");
  });

  it("places every node and idea in both layouts", () => {
    for (const layout of ["wide", "narrow"] as const) {
      const { container, unmount } = render(<SemanticMap layout={layout} />);
      expect(container.querySelectorAll("[data-node]").length).toBe(mapNodes.length);
      expect(container.querySelectorAll("[data-idea]").length).toBe(concepts.length);
      unmount();
    }
  });
});
