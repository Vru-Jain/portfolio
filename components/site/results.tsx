import Link from "next/link";
import { BarsChart } from "@/components/charts/bars-chart";
import { UnitsGrid } from "@/components/charts/units-grid";
import { DurationBars } from "@/components/charts/duration-bars";
import { WorkSequence } from "@/components/work-sequence";
import { Plate } from "@/components/plate";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { concepts, injectionSample, projects, type Project } from "@/content/data";

const link = "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";
const label = (id: string) => concepts.find((c) => c.id === id)!.label;

function Chart({ project }: { project: Project }) {
  const r = project.result;
  switch (r.kind) {
    case "bars":
      return <BarsChart result={r} sample={project.slug === "injection-resistant-agent" ? injectionSample : undefined} />;
    case "units":
      return <UnitsGrid result={r} />;
    case "duration":
      return <DurationBars result={r} />;
    case "screenshot":
      return <WorkSequence frames={r.frames} name={project.name} />;
  }
}

/** One row per project: the result on a yellow tag panel, then what it is. */
export function Results() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-content px-6 pt-20">
      <h2 id="work-title" className="font-display text-3xl font-bold [font-stretch:112%]">
        Work, led by the result
      </h2>
      {projects.map((p) => (
        <article
          key={p.slug}
          id={p.slug}
          className="grid scroll-mt-6 gap-8 border-b border-hairline py-14 last:border-b-0 lg:grid-cols-12 lg:gap-12"
        >
          <div className="rounded-lg bg-tag p-5 text-ink sm:p-8 lg:col-span-7">
            <Chart project={p} />
          </div>
          <div className="lg:col-span-5">
            <p className="font-data text-xs text-ink-muted">{p.concepts.map(label).join(" · ")}</p>
            <h3 className="mt-2 font-display text-[1.75rem] font-bold leading-tight [font-stretch:112%]">{p.name}</h3>
            <p className="mt-3 text-pretty">{p.sentence}</p>
            <p className="mt-3 font-data text-sm text-ink-muted">{p.dataLine}</p>
            <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {p.links.map((l) =>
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
            {p.plate ? <Plate plate={p.plate} /> : null}
          </div>
        </article>
      ))}
    </section>
  );
}
