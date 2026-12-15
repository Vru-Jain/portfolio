import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render } from "@testing-library/react";
import { useScrollProgress } from "@/lib/use-scroll-stage";

function Probe() {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  return <div ref={ref} data-progress={progress} />;
}

describe("useScrollProgress", () => {
  it("starts at the final state (1) so server markup shows the result", () => {
    expect(renderToStaticMarkup(<Probe />)).toContain('data-progress="1"');
  });

  it("stays at 1 after mount when no observer ever fires", () => {
    const { container } = render(<Probe />);
    expect(container.firstElementChild?.getAttribute("data-progress")).toBe("1");
  });

  it("stays at 1 under reduced motion", () => {
    const original = window.matchMedia;
    window.matchMedia = ((q: string) => ({ ...original(q), matches: true })) as typeof window.matchMedia;
    try {
      const { container } = render(<Probe />);
      expect(container.firstElementChild?.getAttribute("data-progress")).toBe("1");
    } finally {
      window.matchMedia = original;
    }
  });
});
