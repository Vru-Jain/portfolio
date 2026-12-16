import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, within, fireEvent } from "@testing-library/react";
import { Hero } from "@/components/site/hero";
import { Featured } from "@/components/site/featured";
import { Figures } from "@/components/site/figures";
import { Recognition } from "@/components/site/recognition";
import { OpenSource } from "@/components/site/open-source";
import { About } from "@/components/site/about";
import Home from "@/app/page";
import { heroImage, moreWork, projects, site } from "@/content/data";

const text = (html: string) => html.replace(/<[^>]+>/g, "");

describe("Hero", () => {
  it("sets the headline as the only h1", () => {
    render(<Hero />);
    expect(screen.getAllByRole("heading", { level: 1 })).toHaveLength(1);
    expect(screen.getByRole("heading", { level: 1 }).textContent!.replace(/ /g, " ")).toBe(site.headline);
  });

  it("offers one action, the CV, and shows the hero collage", () => {
    render(<Hero />);
    expect(screen.getByRole("link", { name: "Download CV (PDF)" })).toHaveAttribute("href", "/cv.pdf");
    expect(screen.getByAltText(heroImage.alt)).toBeInTheDocument();
  });
});

describe("Featured", () => {
  const all = projects.length + moreWork.length;

  it("shows every card, each with its name and data line", () => {
    render(<Featured />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(all);
    for (const p of [...projects, ...moreWork]) expect(screen.getByText(p.dataLine)).toBeInTheDocument();
  });

  it("filters by topic with real toggle buttons and returns to all", () => {
    render(<Featured />);
    const quant = screen.getByRole("button", { name: "Quant" });
    expect(screen.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(quant);
    expect(quant).toHaveAttribute("aria-pressed", "true");
    const expected = [...projects, ...moreWork].filter((c) => c.topics.includes("Quant")).length;
    expect(screen.getAllByRole("listitem")).toHaveLength(expected);
    fireEvent.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(all);
  });

  it("shows both merged upstream projects under Open source", () => {
    render(<Featured />);
    fireEvent.click(screen.getByRole("button", { name: "Open source" }));
    expect(screen.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual([
      "#open-source",
      "https://github.com/QuantEcon/QuantEcon.py/pull/995",
    ]);
  });

  it("links case studies in the tab and code in a new tab", () => {
    render(<Featured />);
    const parsel = screen.getByRole("link", { name: /Parsel/ });
    expect(parsel).toHaveAttribute("href", "/work/parsel");
    expect(parsel).not.toHaveAttribute("target");
    const orderbook = screen.getByRole("link", { name: /orderbook-engine/ });
    expect(orderbook).toHaveAttribute("target", "_blank");
    expect(orderbook.getAttribute("rel")).toContain("noreferrer");
  });
});

describe("Figures", () => {
  it("numbers three figures and server-renders each at its result", () => {
    const html = renderToStaticMarkup(<Figures />);
    for (const n of [1, 2, 3]) expect(text(html)).toContain(`Fig. ${n}`);
    expect(text(html)).toContain("9%");
    expect(text(html)).toContain("64 of 70");
    expect(text(html)).toContain("0.2 s");
    expect(html).toContain("data-struck");
  });
});

describe("Recognition", () => {
  it("lists the badges and talks with verify links where they exist", () => {
    render(<Recognition />);
    const items = screen.getAllByRole("listitem");
    expect(items.length).toBe(6);
    const rust = items.find((li) => li.textContent?.includes("Rust"))!;
    expect(within(rust).getByRole("link")).toHaveAttribute(
      "href",
      "https://www.credly.com/badges/915075fa-4783-496d-acb5-980ce942e6b2",
    );
  });
});

describe("OpenSource", () => {
  it("lists the four merged pull requests with dates and links", () => {
    render(<OpenSource />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(4);
    expect(within(items[0]).getByRole("link", { name: /reana-server#819/ })).toHaveAttribute(
      "href",
      "https://github.com/reanahub/reana-server/pull/819",
    );
    expect(within(items[2]).getByText(/15 Dec 2026/)).toBeInTheDocument();
    expect(within(items[3]).getByRole("link", { name: /QuantEcon\.py#995/ })).toHaveAttribute(
      "href",
      "https://github.com/QuantEcon/QuantEcon.py/pull/995",
    );
  });

  it("draws every branch merged in the server render", () => {
    const html = renderToStaticMarkup(<OpenSource />);
    expect((html.match(/data-merged=""/g) ?? []).length).toBe(4);
  });
});

describe("About", () => {
  it("never uses student framing and keeps the bootcamp portrait", () => {
    const { container } = render(<About />);
    expect(container.textContent!.toLowerCase()).not.toContain("student");
    expect(screen.getByAltText(/UK-India Advanced AI Bootcamp/i)).toBeInTheDocument();
  });
});

describe("Home", () => {
  it("has every anchor the header points at", () => {
    const { container } = render(<Home />);
    for (const id of ["work", "results", "open-source", "recognition", "about"]) {
      expect(container.querySelector(`#${id}`), id).not.toBeNull();
    }
  });

  it("keeps headings in order: one h1, then h2 sections", () => {
    const { container } = render(<Home />);
    const levels = Array.from(container.querySelectorAll("h1, h2, h3")).map((h) => Number(h.tagName[1]));
    expect(levels[0]).toBe(1);
    expect(levels.filter((l) => l === 1)).toHaveLength(1);
    for (let i = 1; i < levels.length; i++) expect(levels[i] - levels[i - 1]).toBeLessThanOrEqual(1);
  });
});
