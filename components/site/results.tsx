"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { BarsChart } from "@/components/charts/bars-chart";
import { UnitsGrid } from "@/components/charts/units-grid";
import { DurationBars } from "@/components/charts/duration-bars";
import { WorkSequence } from "@/components/work-sequence";
import { Plate } from "@/components/plate";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { concepts, injectionSample, projects, type Project } from "@/content/data";
import { IDEA_COLOR } from "@/components/site/semantic-map";
import { useScrollProgress } from "@/lib/use-scroll-stage";

const link = "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

function Chart({ project, progress }: { project: Project; progress: number }) {
  const r = project.result;
  switch (r.kind) {
    case "bars":
      return (
        <BarsChart
          result={r}
          progress={progress}
          sample={project.slug === "injection-resistant-agent" ? injectionSample : undefined}
        />
      );
    case "units":
      return <UnitsGrid result={r} progress={progress} />;
    case "duration":
      return <DurationBars result={r} progress={progress} />;
    case "screenshot":
      return <WorkSequence frames={r.frames} name={project.name} />;
  }
}

/**
 * One project's text. Its travel through the viewport drives its chart: the
 * chart runs from the start to the result while the step rises from the
 * bottom of the screen to the middle, so a centred step shows the result.
 * Below lg the chart sits inline above the text.
 */
function Step({
  project,
  index,
  onProgress,
  onActive,
}: {
  project: Project;
  index: number;
  onProgress: (i: number, p: number) => void;
  onActive: (i: number) => void;
}) {
  const { ref, progress: own } = useScrollProgress<HTMLElement>(0.9, 0.5);
  // Phones: the chart sits above a long article, so it measures itself and
  // reaches its result while it is still on screen. Hidden at lg, where the
  // observer never fires and this stays at 1.
  const { ref: inlineRef, progress: inlineProgress } = useScrollProgress<HTMLDivElement>(0.95, 0.55);
  const article = useRef<HTMLElement | null>(null);

  useEffect(() => onProgress(index, own), [index, own, onProgress]);
  useEffect(() => {
    const el = article.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && onActive(index), {
      rootMargin: "-50% 0px -50% 0px",
    });
    io.observe(el);
    return () => io.disconnect();
  }, [index, onActive]);

  return (
    <article
      id={project.slug}
      ref={(n) => {
        article.current = n;
        ref.current = n;
      }}
      className="scroll-mt-6 border-b border-hairline py-14 last:border-b-0 lg:flex lg:min-h-[88vh] lg:flex-col lg:justify-center lg:border-0 lg:py-10"
    >
      <div ref={inlineRef} className="mb-8 rounded-2xl bg-stage p-5 text-on-stage sm:p-8 lg:hidden">
        <Chart project={project} progress={inlineProgress} />
      </div>
      <p className="flex flex-wrap gap-x-3 gap-y-1 font-data text-xs text-ink-muted">
        {project.concepts.map((id) => (
          <span key={id} className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className="h-2 w-2 rounded-[2px] ring-1 ring-ink/30" style={{ backgroundColor: IDEA_COLOR[id].base }} />
            {concepts.find((c) => c.id === id)!.label}
          </span>
        ))}
      </p>
      <h3 className="mt-3 font-display text-[1.9rem] font-bold leading-tight [font-stretch:112%]">{project.name}</h3>
      <p className="mt-3 max-w-[46ch] text-pretty">{project.sentence}</p>
      <p className="mt-3 font-data text-sm text-ink-muted">{project.dataLine}</p>
      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {project.links.map((l) =>
          l.href.startsWith("https://") ? (
            <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={`${link} -my-3 py-3`}>
              {l.label} ↗
              <ExternalLinkHint />
            </a>
          ) : (
            <Link key={l.label} href={l.href} className={`${link} -my-3 py-3`}>
              {l.label}
            </Link>
          ),
        )}
      </p>
      {project.plate ? <Plate plate={project.plate} /> : null}
    </article>
  );
}

/**
 * Results as a pinned stage (a lighter take on Shopify Editions' flythrough):
 * on wide screens the dark stage stays put on the left and crossfades to the
 * chart of whichever project's text is at the middle of the screen.
 */
export function Results() {
  const [progress, setProgress] = useState<number[]>(() => projects.map(() => 1));
  const [active, setActive] = useState(0);
  const onProgress = useCallback(
    (i: number, p: number) => setProgress((prev) => (prev[i] === p ? prev : prev.map((v, j) => (j === i ? p : v)))),
    [],
  );

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-content px-6 pt-20">
      <h2 id="work-title" className="font-display text-3xl font-bold [font-stretch:112%]">
        Work, led by the result
      </h2>
      <div className="lg:grid lg:grid-cols-12 lg:gap-12">
        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-0 flex h-screen items-center py-8">
            <div className="relative h-[min(40rem,calc(100vh-4rem))] w-full overflow-hidden rounded-2xl bg-stage text-on-stage">
              {projects.map((p, i) => (
                <div
                  key={p.slug}
                  inert={i !== active}
                  className={`absolute inset-0 flex flex-col justify-center p-10 transition-[opacity,transform] ease-[var(--ease-out-strong)] ${
                    i === active ? "opacity-100 delay-150 duration-500" : "translate-y-4 opacity-0 duration-150"
                  }`}
                >
                  <Chart project={p} progress={progress[i]} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="lg:col-span-5">
          {projects.map((p, i) => (
            <Step key={p.slug} project={p} index={i} onProgress={onProgress} onActive={setActive} />
          ))}
        </div>
      </div>
    </section>
  );
}
