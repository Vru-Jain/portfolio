import Link from "next/link";
import { projects } from "@/content/data";
import { ExternalLinkHint } from "@/components/external-link-hint";

const link =
  "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

export function CaseStudyShell({
  slug,
  children,
}: {
  slug: "cgpo" | "parsel";
  children: React.ReactNode;
}) {
  const found = projects.find((p) => p.slug === slug);
  if (!found?.caseStudy) throw new Error(`No case study for slug: ${slug}`);
  const project = { ...found, ...found.caseStudy };

  return (
    <div className="mx-auto max-w-content px-6 py-14">
      <Link href={`/#${slug}`} className={`text-sm text-ink-muted ${link}`}>
        ← Back to results
      </Link>
      <header className="mt-8 border-b border-hairline pb-8">
        <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight [font-stretch:112%]">
          {project.name}
        </h1>
        <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
          {project.dek}
        </p>
        <dl className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 font-data text-sm">
          <div className="flex gap-2">
            <dt className="text-ink-muted">role</dt>
            <dd>{project.role}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-ink-muted">timeline</dt>
            <dd>{project.timeline}</dd>
          </div>
          {project.stack.length > 0 ? (
            <div className="flex gap-2">
              <dt className="text-ink-muted">stack</dt>
              <dd>{project.stack.join(" · ")}</dd>
            </div>
          ) : null}
          {project.links.filter((l) => l.href.startsWith("https://")).map((l) => (
            <div key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className={link}>
                {l.label} ↗
                <ExternalLinkHint />
              </a>
            </div>
          ))}
        </dl>
      </header>
      <article className="case-prose pt-8">{children}</article>
    </div>
  );
}
