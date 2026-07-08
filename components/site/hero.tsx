import { VerticalCutReveal } from "@/components/fx/vertical-cut-reveal";
import { TextEffect } from "@/components/fx/text-effect";
import { site } from "@/content/data";

const heroLinks = [
  { label: "GitHub", href: site.links[0].href, external: true },
  { label: "LinkedIn", href: site.links[1].href, external: true },
  { label: "CV", href: "/cv.pdf", external: false },
  { label: "Email", href: `mailto:${site.email}`, external: false },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-content px-6 pb-24 pt-20 md:pt-28">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        {site.role} · {site.location}
      </p>
      <h1 className="mt-6 font-display text-[clamp(3.5rem,8vw,6rem)] leading-[1.02]">
        <VerticalCutReveal text={site.name} />
      </h1>
      <TextEffect
        text={site.thesis}
        delay={0.35}
        className="mt-8 max-w-[46ch] font-display text-xl italic leading-relaxed text-ink-muted md:text-2xl"
      />
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
        {heroLinks.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="underline decoration-hairline underline-offset-4 transition-colors hover:text-navy hover:decoration-navy"
              {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {l.label}
              {l.external ? " ↗" : ""}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
