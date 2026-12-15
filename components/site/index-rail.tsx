"use client";

import { useEffect, useState } from "react";
import { projects } from "@/content/data";

const SHORT: Record<string, string> = {
  "injection-resistant-agent": "Injection",
  "lean-audit": "lean-audit",
  parsel: "Parsel",
  cgpo: "CGPO",
};

/**
 * A small fixed index beside the result rows on wide screens: the map, shrunk
 * to where you are. Same encoding as the proof grid, filled = here, open = not.
 * Hidden until a row crosses mid-screen, and below 1280px.
 */
export function IndexRail() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const rows = projects.map((p) => document.getElementById(p.slug)).filter(Boolean) as HTMLElement[];
    const work = document.getElementById("work");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    rows.forEach((r) => io.observe(r));
    const out = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) setActive(null);
    });
    if (work) out.observe(work);
    return () => {
      io.disconnect();
      out.disconnect();
    };
  }, []);

  return (
    <nav
      aria-label="Results"
      className={`fixed left-5 top-1/2 z-10 hidden -translate-y-1/2 transition-opacity duration-300 xl:block ${
        active ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ul className="space-y-1 font-data text-xs">
        {projects.map((p) => {
          const on = p.slug === active;
          return (
            <li key={p.slug}>
              <a
                href={`#${p.slug}`}
                aria-current={on ? "location" : undefined}
                className={`flex items-center gap-2 py-1.5 transition-colors ${on ? "text-ink" : "text-ink-muted hover:text-ink"}`}
              >
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 rounded-[1px] ${on ? "bg-ink" : "border border-ink-muted"}`}
                />
                {SHORT[p.slug]}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
