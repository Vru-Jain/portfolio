import { describe, it, expect, vi } from "vitest";
import { render } from "@testing-library/react";
import MapScene from "@/components/site/map-scene";

describe("MapScene", () => {
  it("leaves the page standing when WebGL cannot start (the SVG map stays)", () => {
    // jsdom has no WebGL, like a blocklisted GPU or a lost context.
    vi.spyOn(console, "error").mockImplementation(() => {});
    const onReady = vi.fn();
    let container!: HTMLElement;
    expect(() => {
      ({ container } = render(<MapScene focus={null} onToggle={() => {}} onReady={onReady} />));
    }).not.toThrow();
    expect(onReady).not.toHaveBeenCalled();
    // Its overlay links must not sit stacked over the SVG map: hidden until live.
    expect(container.querySelector(".map-scene")).not.toHaveAttribute("data-live");
  });
});
