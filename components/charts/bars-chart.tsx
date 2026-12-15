import type { Result } from "@/content/data";
import { injectionSample as Sample } from "@/content/data";
import { InjectionStream } from "@/components/charts/injection-stream";

type Bars = Extract<Result, { kind: "bars" }>;

/** Axis ceiling: the largest starting value rounded up to a tick, so short bars stay readable. */
const axisMax = (rows: Bars["rows"]) => Math.ceil(Math.max(...rows.map((r) => r.before)) / 10) * 10;

/**
 * Before vs after: the base model's value is a red outline (hostile input got
 * through), the measured value a cobalt fill that travels from the start to
 * the result with `progress`. The uncovered outline is the improvement.
 * Labels are static text; numbers never count. Progress 1 is the result.
 */
export function BarsChart({ result, sample, progress = 1 }: { result: Bars; sample?: typeof Sample; progress?: number }) {
  const max = axisMax(result.rows);

  return (
    <div className="space-y-7">
      {sample ? <InjectionStream sample={sample} progress={progress} /> : null}
      <div>
        <ul className="space-y-4">
          {result.rows.map((row) => {
            const value = row.before + (row.after - row.before) * progress;
            return (
              <li key={row.label}>
                <div className="flex items-baseline justify-between gap-4 font-data text-sm">
                  <span className="text-ink-muted">{row.label}</span>
                  <span>
                    <span className="text-red-ink">{row.before}%</span> →{" "}
                    <strong className="font-medium text-cobalt">{row.after}%</strong>
                  </span>
                </div>
                <div className="relative mt-1.5 h-3.5" aria-hidden="true">
                  <span
                    className="absolute inset-y-0 left-0 rounded-[3px] border-[1.5px] border-red"
                    style={{ width: `${(row.before / max) * 100}%` }}
                  />
                  <span data-fill="" style={{ width: `${(value / max) * 100}%` }} className="absolute inset-y-0 left-0 rounded-[3px] bg-cobalt" />
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 flex justify-between font-data text-xs text-ink-muted" aria-hidden="true">
          {Array.from({ length: max / 10 + 1 }, (_, i) => (
            <span key={i}>{i * 10}%</span>
          ))}
        </div>
        <p className="mt-3 font-data text-xs text-ink-muted">attack success: red outline = base model, cobalt = after DPO</p>
      </div>
      <p className="text-sm text-ink-muted">{result.ci}</p>
      <p className="-mt-4 text-sm">
        <a
          href={result.note.href}
          target="_blank"
          rel="noreferrer"
          className="text-red-ink underline decoration-red-ink/40 underline-offset-4 transition-colors hover:decoration-red-ink"
        >
          {result.note.text}
        </a>
      </p>
    </div>
  );
}
