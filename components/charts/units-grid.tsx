"use client";

import type { Result } from "@/content/data";
import { useScrollProgress } from "@/lib/use-scroll-stage";

type Units = Extract<Result, { kind: "units" }>;

/**
 * Proof coverage as countable squares: one per paper statement. With scroll
 * they fill in order up to the matched count; the rest stay open, because a
 * person still has to read those.
 */
export function UnitsGrid({ result }: { result: Units }) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const lit = Math.round(result.filled * progress);

  return (
    <div ref={ref}>
      <p className="font-data text-[clamp(2rem,6vw,2.75rem)] leading-none">
        {result.filled} of {result.total}
      </p>
      <p className="mt-2 max-w-[44ch] text-sm text-ink-2">{result.label}</p>
      <div className="mt-6 grid max-w-[22rem] grid-cols-10 gap-1.5" aria-hidden="true">
        {Array.from({ length: result.total }, (_, i) => {
          const filled = i < lit;
          return (
            <span
              key={i}
              data-cell=""
              data-filled={filled ? "" : undefined}
              className={`aspect-square rounded-[2px] transition-colors duration-200 ${
                filled ? "bg-ink" : "border-[1.5px] border-ink-2"
              }`}
            />
          );
        })}
      </div>
      <p className="mt-3 font-data text-xs text-ink-2">
        filled = matched by lean-audit, open = left for a person
      </p>
    </div>
  );
}
