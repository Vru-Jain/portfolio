import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { render, screen } from "@testing-library/react";
import { Reveal } from "@/components/reveal";

describe("Reveal", () => {
  it("renders content visibly before any JS runs (SSR / no hydration)", () => {
    // renderToStaticMarkup never runs effects, so this is the exact markup
    // a crawler or a page that fails to hydrate would be left with. It must
    // not carry the hidden-state attribute, or that content stays invisible
    // forever (the bug this component exists to avoid).
    const html = renderToStaticMarkup(
      <Reveal>
        <p>Selected work</p>
      </Reveal>,
    );
    expect(html).toContain("Selected work");
    expect(html).not.toContain("data-armed");
  });

  it("keeps children in the document after mount even if the observer never fires", () => {
    render(
      <Reveal>
        <p>Selected work</p>
      </Reveal>,
    );
    expect(screen.getByText("Selected work")).toBeInTheDocument();
  });
});
