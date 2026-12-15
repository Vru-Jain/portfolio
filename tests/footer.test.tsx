import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { formatIST } from "@/components/site/ist-clock";
import { Footer } from "@/components/site/footer";
import { site } from "@/content/data";

describe("formatIST", () => {
  it("formats UTC noon as 17:30 IST", () => {
    const d = new Date(Date.UTC(2026, 0, 1, 12, 0));
    expect(formatIST(d)).toBe("17:30 IST");
  });

  it("formats UTC 20:00 as 01:30 IST next day", () => {
    const d = new Date(Date.UTC(2026, 0, 1, 20, 0));
    expect(formatIST(d)).toBe("01:30 IST");
  });
});

describe("Footer", () => {
  it("closes the page with the email address as its main action", () => {
    render(<Footer />);
    expect(screen.getByRole("heading", { level: 2, name: "Get in touch" })).toBeInTheDocument();
    const email = screen.getByRole("link", { name: new RegExp(site.email) });
    expect(email).toHaveAttribute("href", `mailto:${site.email}`);
  });

  it("links the CV and every profile, profiles in a new tab", () => {
    render(<Footer />);
    expect(screen.getByRole("link", { name: /CV \(PDF\)/ })).toHaveAttribute("href", "/cv.pdf");
    for (const l of site.links) {
      const a = screen.getByRole("link", { name: new RegExp(l.label) });
      expect(a).toHaveAttribute("href", l.href);
      expect(a).toHaveAttribute("target", "_blank");
    }
  });

  it("drops the lines that repeat the hero", () => {
    render(<Footer />);
    expect(screen.queryByText("Built in Mumbai.")).toBeNull();
    expect(screen.queryByText(/AI\/ML Engineer at Martech Systems/)).toBeNull();
  });
});
