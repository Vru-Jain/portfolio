"use client";

import type { Result } from "@/content/data";
import { useScrollProgress } from "@/lib/use-scroll-stage";

type Duration = Extract<Result, { kind: "duration" }>;

const formatSeconds = (s: number) => (s >= 60 ? `${Math.round(s / 60)} min` : `${s} s`);

/**
 * Speed as a long bar collapsing to a sliver: the fast run starts the same
 * length as the slow one and shrinks to scale, never below 2px so it stays
 * visible.
 */
export function DurationBars({ result }: { result: Duration }) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const { before, after } = result;
  const seconds = before.seconds + (after.seconds - before.seconds) * progress;
  const width = (seconds / before.seconds) * 100;

  return (
    <div ref={ref}>
      <ul className="space-y-5">
        <li>
          <div className="flex items-baseline justify-between font-data text-sm">
            <span className="text-ink-2">{before.label}</span>
            <span>{formatSeconds(before.seconds)}</span>
          </div>
          <span className="mt-1.5 block h-3.5 rounded-[2px] border-[1.5px] border-ink-2" aria-hidden="true" />
        </li>
        <li>
          <div className="flex items-baseline justify-between font-data text-sm">
            <span className="text-ink-2">{after.label}</span>
            <strong className="font-medium">{formatSeconds(after.seconds)}</strong>
          </div>
          <span className="relative mt-1.5 block h-3.5" aria-hidden="true">
            <span
              data-fill=""
              style={{ width: `${width}%` }}
              className="absolute inset-y-0 left-0 min-w-[2px] rounded-[2px] bg-ink"
            />
          </span>
        </li>
      </ul>
      <p className="mt-3 font-data text-xs text-ink-2">{result.label}</p>
    </div>
  );
}
