import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";

describe("Hero", () => {
  it("renders name, role, and the four hero links", () => {
    render(<Hero />);
    expect(screen.getByLabelText("Vrushabh Jain")).toBeInTheDocument();
    expect(screen.getByText(/AI Engineer · Mumbai/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/Vru-Jain",
    );
    expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/vru-jain",
    );
    expect(screen.getByRole("link", { name: /CV/i })).toHaveAttribute(
      "href",
      "/cv.pdf",
    );
    expect(screen.getByRole("link", { name: /Email/i })).toHaveAttribute(
      "href",
      "mailto:vrushabhjain2016@gmail.com",
    );
  });
});

describe("SelectedWork", () => {
  it("links to all three case studies", () => {
    render(<SelectedWork />);
    for (const slug of ["nautos", "cgpo", "parsel"]) {
      expect(
        screen.getAllByRole("link").some(
          (a) => a.getAttribute("href") === `/work/${slug}`,
        ),
      ).toBe(true);
    }
  });
});
