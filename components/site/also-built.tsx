import { Section } from "@/components/section";
import { alsoBuilt } from "@/content/data";
import { ExternalLinkHint } from "@/components/external-link-hint";

export function AlsoBuilt() {
  return (
    <Section title="Also built" id="also-built">
      <ul className="space-y-8">
        {alsoBuilt.map((p, i) => (
          <li key={p.name} className="reveal-item" style={{ transitionDelay: `${i * 70}ms` }}>
            {p.href ? (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="-my-2 inline-block py-2 font-bold underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
              >
                {p.name} ↗
                <ExternalLinkHint />
              </a>
            ) : (
              <span className="font-bold">{p.name}</span>
            )}
            <p className="mt-1 text-ink-muted">{p.description}</p>
            {p.dataLine ? <p className="mt-1 font-data text-sm">{p.dataLine}</p> : null}
          </li>
        ))}
      </ul>
    </Section>
  );
}
