import { ISTClock } from "@/components/site/ist-clock";
import { site } from "@/content/data";

export function Footer() {
  return (
    <footer className="flex h-full flex-col justify-between bg-ink text-paper">
      <div className="mx-auto w-full max-w-content px-6 pt-16">
        <p className="font-display text-4xl md:text-5xl">Let’s talk.</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-4 inline-block font-mono text-sm underline underline-offset-4 hover:text-paper/70"
        >
          {site.email}
        </a>
      </div>
      <div className="mx-auto w-full max-w-content px-6 pb-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-paper/20 pt-6 font-mono text-xs text-paper/70">
          <span>now: {site.statusLine}</span>
          <span>
            <ISTClock /> · {site.location}
          </span>
          <span className="flex gap-5">
            {site.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-paper"
              >
                {l.label}
              </a>
            ))}
          </span>
          <span>© 2026 {site.name}</span>
        </div>
      </div>
    </footer>
  );
}
