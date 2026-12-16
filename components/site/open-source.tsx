"use client";

import { Section } from "@/components/section";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { openSource } from "@/content/data";
import { useScrollProgress } from "@/lib/use-scroll-stage";

const ROW = 120;
const BRANCH = "M12 6 C12 28 30 22 30 46 L30 78 C30 102 12 96 12 114";
const date = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

/**
 * Merged upstream, drawn as a git graph: main runs down the left edge and
 * each pull request branches off and draws back into it with scroll, one
 * after another. The server render is every branch merged.
 */
export function OpenSource() {
  const { ref, progress } = useScrollProgress<HTMLUListElement>(0.95, 0.45);
  const n = openSource.length;

  return (
    <Section title="Merged upstream" id="open-source">
      <p className="text-pretty">Three fixes merged into REANA, CERN&apos;s platform for reproducible analyses, and new tests into QuantEcon.</p>
      <div className="relative mt-8">
        <span aria-hidden="true" className="absolute bottom-3 left-[11.25px] top-1.5 w-[1.5px] bg-ink" />
        <ul ref={ref}>
          {openSource.map((pr, i) => {
            // Each branch owns an equal, overlapping slice of the scroll window.
            const p = Math.min(1, Math.max(0, (progress - i * (0.5 / n)) / 0.5));
            return (
              <li key={pr.href} className="relative pl-14" style={{ minHeight: ROW }}>
                <svg aria-hidden="true" viewBox={`0 0 40 ${ROW}`} width={40} height={ROW} className="absolute left-0 top-0">
                  <path
                    d={BRANCH}
                    pathLength={1}
                    fill="none"
                    stroke="var(--color-ink)"
                    strokeWidth={1.5}
                    strokeDasharray={1}
                    strokeDashoffset={1 - p}
                  />
                  <circle cx={30} cy={62} r={3.5} fill="var(--color-paper)" stroke="var(--color-ink)" strokeWidth={1.5} opacity={p > 0.5 ? 1 : 0} />
                  <circle cx={12} cy={114} r={4} fill="var(--color-ink)" opacity={p >= 1 ? 1 : 0} data-merged={p >= 1 ? "" : undefined} />
                </svg>
                <a
                  href={pr.href}
                  target="_blank"
                  rel="noreferrer"
                  className="-my-2 inline-block py-2 font-data text-sm underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
                >
                  {pr.repo}#{pr.number} ↗
                  <ExternalLinkHint />
                </a>
                <p className="mt-1">{pr.title}</p>
                <p className="mt-1 font-data text-xs text-ink-muted">merged {date(pr.merged)}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
