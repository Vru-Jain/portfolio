"use client";

import { BarsChart } from "@/components/charts/bars-chart";
import { UnitsGrid } from "@/components/charts/units-grid";
import { DurationBars } from "@/components/charts/duration-bars";
import { injectionSample, projects } from "@/content/data";
import { useScrollProgress } from "@/lib/use-scroll-stage";

const bySlug = (slug: string) => projects.find((p) => p.slug === slug)!;

/** A numbered figure that measures its own travel: its chart runs from the start to the result. */
function Figure({ n, caption, className, children }: {
  n: number;
  caption: string;
  className?: string;
  children: (progress: number) => React.ReactNode;
}) {
  const { ref, progress } = useScrollProgress<HTMLElement>(0.95, 0.55);
  return (
    <figure ref={ref} className={`flex flex-col rounded-xl bg-white p-6 shadow-[0_1px_2px_rgba(20,22,31,0.06),0_4px_8px_rgba(20,22,31,0.04)] sm:p-8 ${className ?? ""}`}>
      <div className="flex flex-1 flex-col justify-center">{children(progress)}</div>
      <figcaption className="mt-6 border-t border-hairline pt-4 font-data text-xs leading-relaxed text-ink-muted">
        <span className="text-ink">Fig. {n}</span> · {caption}
      </figcaption>
    </figure>
  );
}

/**
 * Measured results, set like a lab's figures (METR, Epoch): numbered, each
 * with its source in the caption. Server render and reduced motion show the
 * results; with scroll each figure travels from its starting value to them.
 */
export function Figures() {
  const inj = bySlug("injection-resistant-agent").result;
  const lean = bySlug("lean-audit").result;
  const parsel = bySlug("parsel").result;
  if (inj.kind !== "bars" || lean.kind !== "units" || parsel.kind !== "duration") return null;

  return (
    <section id="results" aria-labelledby="results-title" className="mx-auto max-w-content scroll-mt-6 px-6 pt-24">
      <h2 id="results-title" className="font-display text-[2rem] font-medium leading-tight">
        Measured results
      </h2>
      <p className="mt-2 max-w-[52ch] text-ink-muted">Each figure is reproducible from its repository, failures included.</p>
      <div className="mt-10 grid gap-6 lg:grid-cols-12">
        <Figure
          n={1}
          className="lg:col-span-7 lg:row-span-2"
          caption="Injection-resistant agent. Attack success under forced exposure, greedy decoding, base model against DPO; Tom's email is the README's sample task."
        >
          {(p) => <BarsChart result={inj} sample={injectionSample} progress={p} />}
        </Figure>
        <Figure n={2} className="lg:col-span-5" caption="lean-audit on Anthropic's AI-written VP ≠ VNP formalization, about 73,000 lines of Lean.">
          {(p) => <UnitsGrid result={lean} progress={p} />}
        </Figure>
        <Figure n={3} className="lg:col-span-5" caption="Parsel. Time to open a 492-page spare-parts manual, from the Parsel README.">
          {(p) => <DurationBars result={parsel} progress={p} />}
        </Figure>
      </div>
    </section>
  );
}
