import Link from "next/link";
import { Sidebar } from "@/components/case-study/sidebar";
import { flagships } from "@/content/data";

export function CaseStudyShell({
  slug,
  children,
}: {
  slug: "nautos" | "cgpo" | "parsel";
  children: React.ReactNode;
}) {
  const project = flagships.find((f) => f.slug === slug);
  if (!project) throw new Error(`Unknown case study slug: ${slug}`);
  const index = flagships.indexOf(project) + 1;

  return (
    <div className="mx-auto max-w-content px-6 py-16">
      <Link
        href="/#work"
        className="font-mono text-xs text-ink-muted underline decoration-hairline underline-offset-4 hover:text-navy"
      >
        ← Index
      </Link>
      <header className="mt-10 border-b border-hairline pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          Case study — {String(index).padStart(2, "0")}
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-tight">
          {project.name}
        </h1>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
          {project.dek}
        </p>
      </header>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
        <article className="case-prose pt-10">{children}</article>
        <div className="pt-10">
          <Sidebar project={project} />
        </div>
      </div>
    </div>
  );
}
