import Link from "next/link";
import { Section } from "@/components/section";
import { BlurFade } from "@/components/fx/blur-fade";
import { flagships } from "@/content/data";

export function SelectedWork() {
  return (
    <Section number="01" title="Selected Work" id="work">
      <div>
        {flagships.map((f, i) => (
          <BlurFade key={f.slug} delay={i * 0.05}>
            <Link
              href={`/work/${f.slug}`}
              className="group grid gap-6 border-t border-hairline py-14 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-12"
            >
              <div>
                <span className="font-mono text-xs text-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-4xl transition-colors group-hover:text-navy md:text-5xl">
                  {f.name}
                </h3>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.15em] text-ink-muted">
                  {f.role} · {f.timeline}
                </p>
              </div>
              <div className="flex flex-col justify-between gap-6">
                <p className="leading-7 text-ink-muted">{f.tagline}</p>
                <span className="font-mono text-sm underline decoration-hairline underline-offset-4 transition-colors group-hover:text-navy group-hover:decoration-navy">
                  Read the case study →
                </span>
              </div>
            </Link>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}
