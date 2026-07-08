import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";
import { About } from "@/components/site/about";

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

describe("About", () => {
  it("shows the three curated certifications", () => {
    render(<About />);
    expect(screen.getByText(/Financial Markets — with honors/)).toBeInTheDocument();
    expect(screen.getByText(/Career Essentials in Data Analysis/)).toBeInTheDocument();
    expect(screen.getByText(/Robotic Process Automation/)).toBeInTheDocument();
  });

  it("never uses student framing", () => {
    const { container } = render(<About />);
    expect(container.textContent!.toLowerCase()).not.toContain("student");
  });

  it("has the bootcamp portrait with a meaningful alt", () => {
    render(<About />);
    expect(
      screen.getByAltText(/UK-India Advanced AI Bootcamp/i),
    ).toBeInTheDocument();
  });
});
