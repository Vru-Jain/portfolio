import { Section } from "@/components/section";
import { alsoBuilt } from "@/content/data";

export function AlsoBuilt() {
  return (
    <Section number="02" title="Also Built" id="also-built">
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {alsoBuilt.map((p) => (
          <li key={p.name}>
            {p.href ? (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline decoration-hairline underline-offset-4 transition-colors hover:text-navy hover:decoration-navy"
              >
                {p.name} ↗
              </a>
            ) : (
              <span className="font-medium">{p.name}</span>
            )}
            <p className="mt-2 text-sm leading-6 text-ink-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
