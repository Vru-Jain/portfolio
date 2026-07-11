import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";
import { About } from "@/components/site/about";

describe("Hero", () => {
  it("sets the thesis as the h1 with italic emphasis", () => {
    render(<Hero />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toContain("run in production");
    expect(h1.querySelector("em")?.textContent).toBe("run in production");
  });

  it("renders the byline and the four links", () => {
    render(<Hero />);
    expect(
      screen.getByText(/Vrushabh Jain\. AI & Quant Developer, Mumbai/),
    ).toBeInTheDocument();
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
    expect(screen.getByRole("link", { name: /email me/i })).toHaveAttribute(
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

  it("shows each flagship's data line", () => {
    render(<SelectedWork />);
    expect(screen.getByText("22 min → 40 sec per document")).toBeInTheDocument();
  });

  it("marks up the cards as a real list for assistive tech", () => {
    render(<SelectedWork />);
    expect(screen.getByRole("list")).toBeInTheDocument();
    expect(screen.getAllByRole("listitem")).toHaveLength(3);
  });
});

describe("About", () => {
  it("shows the three curated certifications", () => {
    render(<About />);
    expect(screen.getByText(/Financial Markets \(with honors\)/)).toBeInTheDocument();
    expect(screen.getByText(/Career Essentials in Data Analysis/)).toBeInTheDocument();
    expect(screen.getByText(/Robotic Process Automation/)).toBeInTheDocument();
  });

  it("never uses student framing", () => {
    const { container } = render(<About />);
    expect(container.textContent!.toLowerCase()).not.toContain("student");
  });

  it("shows the three certificate scans as framed images", () => {
    render(<About />);
    expect(screen.getByAltText(/Financial Markets/)).toBeInTheDocument();
    expect(screen.getByAltText(/Data Analysis/)).toBeInTheDocument();
    expect(screen.getByAltText(/Robotic Process Automation/)).toBeInTheDocument();
  });

  it("has the bootcamp portrait with a meaningful alt", () => {
    render(<About />);
    expect(
      screen.getByAltText(/UK-India Advanced AI Bootcamp/i),
    ).toBeInTheDocument();
  });
});
