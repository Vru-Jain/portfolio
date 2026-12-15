import { describe, it, expect, vi, afterEach } from "vitest";
import { render } from "@testing-library/react";
import { InjectionStream } from "@/components/charts/injection-stream";
import { injectionSample } from "@/content/data";

// Browsers throw IndexSizeError from getImageData on a 0-wide canvas. jsdom
// has no canvas, so stand in one that behaves like Chrome on that edge.
function fakeContext() {
  return {
    font: "",
    textBaseline: "",
    fillStyle: "",
    globalAlpha: 1,
    fillText: () => {},
    fillRect: () => {},
    clearRect: () => {},
    setTransform: () => {},
    getImageData: (_x: number, _y: number, w: number, h: number) => {
      if (w === 0 || h === 0) throw new DOMException("The source width is 0.", "IndexSizeError");
      return { data: new Uint8ClampedArray(w * h * 4) };
    },
  };
}

afterEach(() => vi.restoreAllMocks());

describe("InjectionStream", () => {
  it("does not crash when its line is not laid out (display:none copy)", () => {
    vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockImplementation(
      () => fakeContext() as unknown as CanvasRenderingContext2D,
    );
    expect(() => render(<InjectionStream sample={injectionSample} progress={0.6} />)).not.toThrow();
  });
});
