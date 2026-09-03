import Link from "next/link";
import { Section } from "@/components/section";
import { WorkSequence } from "@/components/work-sequence";
import { WorkPipeline } from "@/components/work-pipeline";
import { flagships } from "@/content/data";

export function SelectedWork() {
  return (
    <Section title="Selected work" id="work">
      <ul className="space-y-14">
        {flagships.map((f, i) => (
          <li key={f.slug} className="reveal-item" style={{ transitionDelay: `${i * 80}ms` }}>
            <Link href={`/work/${f.slug}`} className="group block">
              {f.sequence ? <WorkSequence frames={f.sequence} name={f.name} /> : null}
              {f.pipeline ? <WorkPipeline stages={f.pipeline} /> : null}
              <span className="mt-4 block font-bold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink">
                {f.name}
              </span>
              <span className="mt-1 block text-ink-muted">{f.dek}</span>
              <span className="mt-2 block font-data text-sm text-ink-muted">
                {f.dataLine}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Section>
  );
}
