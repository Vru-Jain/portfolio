import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { formatIST } from "@/components/site/ist-clock";
import { Footer } from "@/components/site/footer";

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

describe("Footer colophon", () => {
  it("credits the typefaces and shows the status line", () => {
    render(<Footer />);
    expect(screen.getByText(/Set in/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Charter" })).toHaveAttribute(
      "href",
      "https://practicaltypography.com/charter.html",
    );
    expect(screen.getByText(/building NAUTOS at Martech/)).toBeInTheDocument();
  });
});
