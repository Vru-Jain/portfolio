import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { VerticalCutReveal } from "@/components/fx/vertical-cut-reveal";
import { TextEffect } from "@/components/fx/text-effect";
import { LetterSwapHover } from "@/components/fx/letter-swap-hover";
import { ScrambleHover } from "@/components/fx/scramble-hover";

describe("fx text components accessibility", () => {
  it("VerticalCutReveal exposes the full string to AT", () => {
    render(<VerticalCutReveal text="Vrushabh Jain" />);
    expect(screen.getByLabelText("Vrushabh Jain")).toBeInTheDocument();
  });

  it("TextEffect exposes the full string to AT", () => {
    render(<TextEffect text="reads documents and models markets" />);
    expect(
      screen.getByLabelText("reads documents and models markets"),
    ).toBeInTheDocument();
  });

  it("LetterSwapHover renders every letter", () => {
    const { container } = render(<LetterSwapHover text="work" />);
    expect(container.textContent).toContain("w");
    expect(container.textContent).toContain("k");
    expect(screen.getByLabelText("work")).toBeInTheDocument();
  });

  it("ScrambleHover shows real text at rest", () => {
    const { container } = render(<ScrambleHover text="01" />);
    expect(container.textContent).toBe("01");
  });
});
