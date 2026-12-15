import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen, within } from "@testing-library/react";
import { OpenSource } from "@/components/site/open-source";
import { AlsoBuilt } from "@/components/site/also-built";
import { About } from "@/components/site/about";
import Home from "@/app/page";

describe("OpenSource", () => {
  it("lists the three merged pull requests with dates and links", () => {
    render(<OpenSource />);
    const items = screen.getAllByRole("listitem");
    expect(items).toHaveLength(3);
    expect(within(items[0]).getByRole("link", { name: /reana-server#819/ })).toHaveAttribute(
      "href",
      "https://github.com/reanahub/reana-server/pull/819",
    );
    expect(within(items[2]).getByText(/15 Dec 2026/)).toBeInTheDocument();
  });

  it("draws every branch merged in the server render", () => {
    const html = renderToStaticMarkup(<OpenSource />);
    expect((html.match(/data-merged=""/g) ?? []).length).toBe(3);
  });
});

describe("AlsoBuilt", () => {
  it("shows the orderbook throughput as a measured range", () => {
    render(<AlsoBuilt />);
    expect(screen.getByText("3.3M to 3.9M orders/s, three runs on a laptop")).toBeInTheDocument();
  });
});

describe("About", () => {
  it("lists the three certificates with a link to each scan", () => {
    const { container } = render(<About />);
    const rows = Array.from(container.querySelectorAll("li")).map((li) => li.textContent);
    for (const name of [/Financial Markets/, /Data Analysis/, /Robotic Process Automation/]) {
      expect(rows.some((r) => name.test(r ?? ""))).toBe(true);
    }
    expect(screen.getAllByRole("link", { name: /scan/ })).toHaveLength(3);
  });

  it("never uses student framing", () => {
    const { container } = render(<About />);
    expect(container.textContent!.toLowerCase()).not.toContain("student");
  });

  it("keeps the bootcamp portrait with a meaningful alt", () => {
    render(<About />);
    expect(screen.getByAltText(/UK-India Advanced AI Bootcamp/i)).toBeInTheDocument();
  });
});

describe("Home", () => {
  it("has every anchor the map and header point at", () => {
    const { container } = render(<Home />);
    for (const id of ["work", "open-source", "also-built", "about"]) {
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
