import type { Result } from "@/content/data";

type Duration = Extract<Result, { kind: "duration" }>;

const formatSeconds = (s: number) => (s >= 60 ? `${Math.round(s / 60)} min` : `${s} s`);

/**
 * Speed as a long bar collapsing to a sliver: the fast run starts the same
 * length as the slow one and shrinks to scale with progress, never below 2px.
 */
export function DurationBars({ result, progress = 1 }: { result: Duration; progress?: number }) {
  const { before, after } = result;
  const seconds = before.seconds + (after.seconds - before.seconds) * progress;
  const width = (seconds / before.seconds) * 100;

  return (
    <div>
      <ul className="space-y-5">
        <li>
          <div className="flex items-baseline justify-between font-data text-sm">
            <span className="text-on-stage-muted">{before.label}</span>
            <span>{formatSeconds(before.seconds)}</span>
          </div>
          <span className="mt-1.5 block h-3.5 rounded-[3px] border-[1.5px] border-on-stage-muted" aria-hidden="true" />
        </li>
        <li>
          <div className="flex items-baseline justify-between font-data text-sm">
            <span className="text-on-stage-muted">{after.label}</span>
            <strong className="font-medium text-cobalt-lt">{formatSeconds(after.seconds)}</strong>
          </div>
          <span className="relative mt-1.5 block h-3.5" aria-hidden="true">
            <span data-fill="" style={{ width: `${width}%` }} className="absolute inset-y-0 left-0 min-w-[2px] rounded-[3px] bg-cobalt-lt" />
          </span>
        </li>
      </ul>
      <p className="mt-3 font-data text-xs text-on-stage-muted">{result.label}</p>
    </div>
  );
}
