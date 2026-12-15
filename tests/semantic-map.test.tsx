import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Hero } from "@/components/site/hero";
import { SemanticMap } from "@/components/site/semantic-map";
import { concepts, mapNodes, site } from "@/content/data";

describe("Hero", () => {
  it("sets the headline as the only h1", () => {
    render(<Hero />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 }).textContent!.replace(/ /g, " ")).toBe(site.headline);
  });

  it("offers one action: the CV", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Download CV (PDF)" })).toHaveAttribute("href", "/cv.pdf");
  });

  it("makes each idea a real toggle button, all off at first", () => {
    render(<Hero />);
    for (const c of concepts) {
      const b = screen.getByRole("button", { name: c.label });
      expect(b.tagName).toBe("BUTTON");
      expect(b).toHaveAttribute("aria-pressed", "false");
    }
  });

  it("pressing an idea lights only the work that carries it, and pressing again clears it", () => {
    const { container } = render(<Hero />);
    const idea = screen.getByRole("button", { name: "market data" });
    fireEvent.click(idea);
    expect(idea).toHaveAttribute("aria-pressed", "true");
    const svg = container.querySelector("svg.semantic-map")!;
    const lit = Array.from(svg.querySelectorAll("[data-node][data-lit]")).map((n) => n.getAttribute("data-node"));
    expect(lit.sort()).toEqual(mapNodes.filter((n) => n.concepts.includes("market-data")).map((n) => n.id).sort());
    fireEvent.click(idea);
    expect(idea).toHaveAttribute("aria-pressed", "false");
    expect(svg.querySelectorAll("[data-node][data-lit]")).toHaveLength(0);
  });

  it("server-renders the SVG map as the stage's content (the 3D scene only mounts in a browser)", () => {
    const { container } = render(<Hero />);
    expect(container.querySelector("svg.semantic-map")).not.toBeNull();
    expect(container.querySelector("canvas")).toBeNull();
  });
});

describe("SemanticMap", () => {
  it("links every node to its row or section", () => {
    const { container } = render(<SemanticMap layout="wide" focus={null} />);
    const hrefs = Array.from(container.querySelectorAll("a[href]")).map((a) => a.getAttribute("href"));
    expect(hrefs.sort()).toEqual(mapNodes.map((n) => n.href).sort());
  });

  it("places every node and idea in both layouts", () => {
    for (const layout of ["wide", "narrow"] as const) {
      const { container, unmount } = render(<SemanticMap layout={layout} focus={null} />);
      expect(container.querySelectorAll("[data-node]").length).toBe(mapNodes.length);
      expect(container.querySelectorAll("[data-idea]").length).toBe(concepts.length);
      unmount();
    }
  });
});
