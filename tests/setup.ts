import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";
import React from "react";

// vitest.config.ts doesn't set `test.globals: true`, so `afterEach` isn't a
// real global and @testing-library/react's own auto-cleanup detection (which
// checks for one) never registers. Without this, DOM trees from every
// render() in a file pile up in document.body and later whole-document
// queries (screen.*) can match stale nodes from earlier tests.
afterEach(() => {
  cleanup();
});

// jsdom lacks browser APIs that `motion` and next/image rely on.
class MockIntersectionObserver {
  root = null;
  rootMargin = "";
  thresholds = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}
Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: MockIntersectionObserver,
});
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { fill, priority, ...rest } = props;
    void fill; void priority;
    return React.createElement("img", rest);
  },
}));
