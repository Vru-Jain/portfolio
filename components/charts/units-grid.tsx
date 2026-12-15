import type { Result } from "@/content/data";

type Units = Extract<Result, { kind: "units" }>;

/**
 * Proof coverage as countable squares, one per paper statement. With progress
 * they fill in cobalt (checked by lean-audit) up to the matched count; the
 * rest stay open, because a person still has to read those.
 */
export function UnitsGrid({ result, progress = 1 }: { result: Units; progress?: number }) {
  const lit = Math.round(result.filled * progress);

  return (
    <div>
      <p className="font-data text-[clamp(2rem,6vw,2.75rem)] leading-none">
        <span className="text-cobalt-lt">{result.filled}</span> of {result.total}
      </p>
      <p className="mt-2 max-w-[44ch] text-sm text-on-stage-muted">{result.label}</p>
      <div className="mt-6 grid max-w-[22rem] grid-cols-10 gap-1.5" aria-hidden="true">
        {Array.from({ length: result.total }, (_, i) => {
          const filled = i < lit;
          return (
            <span
              key={i}
              data-cell=""
              data-filled={filled ? "" : undefined}
              className={`aspect-square rounded-[3px] transition-colors duration-200 ${
                filled ? "bg-cobalt-lt" : "border-[1.5px] border-on-stage-muted/70"
              }`}
            />
          );
        })}
      </div>
      <p className="mt-3 font-data text-xs text-on-stage-muted">cobalt = matched by lean-audit, open = left for a person</p>
    </div>
  );
}
