import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Footer } from "@/components/site/footer";
import { Header } from "@/components/site/header";
import { Contributions } from "@/components/site/contributions";

// v3.1 colour rule: cobalt means checked, red means hostile; nothing else is
// chromatic. GitHub greens and the retired v3 yellow must not come back.
const GREENS = ["#9be9a8", "#40c463", "#30a14e", "#216e39", "rgb(64, 196, 99)", "#f2ed2b"];

describe("v3 chrome", () => {
  it("draws the contribution graph in a grey ramp", () => {
    const { container } = render(<Contributions />);
    const html = container.innerHTML.toLowerCase();
    for (const g of GREENS) expect(html).not.toContain(g);
    expect(html).toContain("#14161f");
  });

  it("gives the footer status dot no green", () => {
    const { container } = render(<Footer />);
    const html = container.innerHTML.toLowerCase();
    for (const g of GREENS) expect(html).not.toContain(g);
  });

  it("puts Work, Results, Recognition, About and CV in the header", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation", { name: "Main" });
    const labels = Array.from(nav.querySelectorAll("a")).map((a) => a.textContent);
    expect(labels).toEqual(["Work", "Results", "Recognition", "About", "CV"]);
  });
});
