import { Section } from "@/components/section";
import { alsoBuilt } from "@/content/data";

export function AlsoBuilt() {
  return (
    <Section title="Also built" id="also-built">
      <ul className="space-y-8">
        {alsoBuilt.map((p) => (
          <li key={p.name}>
            {p.href ? (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="font-bold underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
              >
                {p.name} ↗
              </a>
            ) : (
              <span className="font-bold">{p.name}</span>
            )}
            <p className="mt-1 text-ink-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
