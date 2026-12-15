import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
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
  const plate = { still: "/plates/demo.webp", clip: "/plates/demo.mp4", width: 1600, height: 1200, alt: "A stack of printed emails" };

  it("says it is generated and reserves its box", () => {
    const { container } = render(<Plate plate={plate} />);
    expect(screen.getByText("Illustration, generated with Weave.")).toBeInTheDocument();
    const media = container.querySelector("video")!;
    expect(media).toHaveAttribute("width", "1600");
    expect(media).toHaveAttribute("height", "1200");
    expect(media).toHaveAttribute("poster", "/plates/demo.webp");
    expect(media).toHaveAttribute("aria-label", "A stack of printed emails");
  });

  it("never downloads the clip on its own", () => {
    const { container } = render(<Plate plate={plate} />);
    expect(container.querySelector("video")).toHaveAttribute("preload", "none");
  });

  it("falls back to the still when there is no clip", () => {
    render(<Plate plate={{ ...plate, clip: undefined }} />);
    expect(screen.getByAltText("A stack of printed emails")).toBeInTheDocument();
  });
});
