"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { concepts, site, type ConceptId } from "@/content/data";
import { IDEA_COLOR, SemanticMap } from "@/components/site/semantic-map";

// three.js loads only in browsers that will run it (code-split, never on the server).
const MapScene = dynamic(() => import("@/components/site/map-scene"), { ssr: false });

/** WebGL, room for the wide layout, and motion allowed: otherwise the SVG map stays. */
function canRun3D() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (!window.matchMedia("(min-width: 640px)").matches) return false;
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * Headline on the paper, then the dark stage holding the map of the work
 * (Lusion's page-and-stage). The idea buttons below the stage drive both the
 * SVG map and the 3D scene, so the controls are real buttons in every mode.
 */
export function Hero() {
  const [pressed, setPressed] = useState<ConceptId | null>(null);
  const [preview, setPreview] = useState<ConceptId | null>(null);
  const [use3D, setUse3D] = useState(false);
  const [ready, setReady] = useState(false);
  const focus = preview ?? pressed;
  const toggle = (id: ConceptId) => setPressed((p) => (p === id ? null : id));

  useEffect(() => {
    // A one-off capability check after hydration; the server always renders the SVG.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setUse3D(canRun3D());
  }, []);

  return (
    <section className="mx-auto max-w-content px-6 pb-16 pt-10 md:pt-14">
      <h1 className="rise-in font-display text-[clamp(2.4rem,6.6vw,4.6rem)] font-extrabold leading-[1.02] tracking-[-0.01em] text-balance [font-stretch:116%]">
        {/* Keep "a person" together so the line breaks before it. */}
        {site.headline.replace("a person", "a person")}
      </h1>
      <div className="mt-10 grid gap-x-12 gap-y-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="rise-in max-w-[36ch] text-pretty text-ink-muted" style={{ animationDelay: "80ms" }}>
            {site.subline}
          </p>
          <a
            href="/cv.pdf"
            className="rise-in mt-8 inline-flex min-h-11 items-center rounded-full bg-ink px-6 font-display text-sm font-semibold text-paper transition-transform duration-150 [font-stretch:110%] hover:-translate-y-px active:translate-y-0"
            style={{ animationDelay: "160ms" }}
          >
            Download CV (PDF)
          </a>
        </div>
        <div className="lg:col-span-8">
          <div className="relative overflow-hidden rounded-2xl bg-stage px-4 py-6 text-on-stage sm:aspect-[16/10] sm:px-6 sm:py-8">
            <div className={`h-full sm:flex sm:items-center ${ready ? "invisible" : ""}`}>
              <div className="hidden w-full sm:block">
                <SemanticMap layout="wide" focus={focus} />
              </div>
              <div className="sm:hidden">
                <SemanticMap layout="narrow" focus={focus} />
              </div>
            </div>
            {use3D ? <MapScene focus={focus} onToggle={toggle} onReady={() => setReady(true)} /> : null}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-2" role="group" aria-label="Ideas in the map">
            {concepts.map((c) => {
              const on = pressed === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c.id)}
                  onPointerEnter={() => setPreview(c.id)}
                  onPointerLeave={() => setPreview(null)}
                  onFocus={() => setPreview(c.id)}
                  onBlur={() => setPreview(null)}
                  className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 font-data text-[0.8125rem] transition-colors ${
                    on ? "border-ink bg-ink text-paper" : "border-hairline bg-white/60 text-ink hover:border-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2.5 w-2.5 rounded-[3px] border border-ink/20"
                    style={{ backgroundColor: IDEA_COLOR[c.id].base }}
                  />
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
