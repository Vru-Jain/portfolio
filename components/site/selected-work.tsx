import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/section";
import { flagships } from "@/content/data";

export function SelectedWork() {
  return (
    <Section title="Selected work" id="work">
      <ul className="space-y-14">
        {flagships.map((f, i) => (
          <li key={f.slug} className="reveal-item" style={{ transitionDelay: `${i * 80}ms` }}>
            <Link href={`/work/${f.slug}`} className="group block">
              {f.cover ? (
                <span className="card-lift block overflow-hidden rounded-md border border-hairline bg-white shadow-[0_1px_3px_rgba(26,26,26,0.06)]">
                  <Image
                    src={f.cover.src}
                    alt={`${f.name} interface`}
                    width={f.cover.width}
                    height={f.cover.height}
                    className="h-auto w-full"
                  />
                </span>
              ) : null}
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
