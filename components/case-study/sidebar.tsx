import type { Flagship } from "@/content/data";

export function Sidebar({ project }: { project: Flagship }) {
  return (
    <aside className="mt-14 self-start font-mono text-sm lg:sticky lg:top-24 lg:mt-0">
      <dl className="space-y-7 border-t border-hairline pt-6">
        <div>
          <dt className="text-xs uppercase tracking-[0.15em] text-ink-muted">Role</dt>
          <dd className="mt-1.5">{project.role}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.15em] text-ink-muted">Timeline</dt>
          <dd className="mt-1.5">{project.timeline}</dd>
        </div>
        {project.stack.length > 0 ? (
          <div>
            <dt className="text-xs uppercase tracking-[0.15em] text-ink-muted">Stack</dt>
            <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-ink-muted">
              {project.stack.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </dd>
          </div>
        ) : null}
        {project.links.length > 0 ? (
          <div>
            <dt className="text-xs uppercase tracking-[0.15em] text-ink-muted">Links</dt>
            <dd className="mt-1.5 space-y-1.5">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block underline decoration-hairline underline-offset-4 transition-colors hover:text-navy hover:decoration-navy"
                >
                  {l.label} ↗
                </a>
              ))}
            </dd>
          </div>
        ) : null}
      </dl>
    </aside>
  );
}
