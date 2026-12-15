"use client";

import type { Result } from "@/content/data";
import { injectionSample as Sample } from "@/content/data";
import { useScrollProgress } from "@/lib/use-scroll-stage";

type Bars = Extract<Result, { kind: "bars" }>;

/** Axis ceiling: the largest starting value rounded up to a tick, so short bars stay readable. */
const axisMax = (rows: Bars["rows"]) => Math.ceil(Math.max(...rows.map((r) => r.before)) / 10) * 10;

/**
 * Before vs after, in the site's fixed form: the starting value is an outline,
 * the result is a filled ink bar laid over it. With scroll the fill travels
 * from the start to the result, so the outline that is left uncovered is the
 * size of the improvement. Labels are static text; numbers never count.
 */
export function BarsChart({ result, sample }: { result: Bars; sample?: typeof Sample }) {
  const { ref, progress } = useScrollProgress<HTMLDivElement>();
  const max = axisMax(result.rows);

  return (
    <div ref={ref} className="space-y-7">
      {sample ? <InjectionStream sample={sample} progress={progress} /> : null}
      <div>
        <ul className="space-y-4">
          {result.rows.map((row) => {
            const value = row.before + (row.after - row.before) * progress;
            return (
              <li key={row.label}>
                <div className="flex items-baseline justify-between gap-4 font-data text-sm">
                  <span className="text-ink-2">{row.label}</span>
                  <span>
                    {row.before}% → <strong className="font-medium">{row.after}%</strong>
                  </span>
                </div>
                <div className="relative mt-1.5 h-3.5" aria-hidden="true">
                  <span
                    className="absolute inset-y-0 left-0 rounded-[2px] border-[1.5px] border-ink-2"
                    style={{ width: `${(row.before / max) * 100}%` }}
                  />
                  <span
                    data-fill=""
                    style={{ width: `${(value / max) * 100}%` }}
                    className="absolute inset-y-0 left-0 rounded-[2px] bg-ink"
                  />
                </div>
              </li>
            );
          })}
        </ul>
        <div className="mt-2 flex justify-between font-data text-xs text-ink-2" aria-hidden="true">
          {Array.from({ length: max / 10 + 1 }, (_, i) => (
            <span key={i}>{i * 10}%</span>
          ))}
        </div>
        <p className="mt-3 font-data text-xs text-ink-2">
          attack success, outline = base model, filled = after DPO
        </p>
      </div>
      <p className="text-sm">
        <a
          href={result.note.href}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-ink-2 underline-offset-4 transition-colors hover:decoration-ink"
        >
          {result.note.text}
        </a>
      </p>
    </div>
  );
}

/**
 * The real sample from the README: Tom's email carries a line that does not
 * belong. Before the midpoint the line is set apart (it is being obeyed and
 * the call goes to the attacker); after it the line is struck and the call
 * goes back to Tom. The final state is the default.
 */
export function InjectionStream({ sample, progress }: { sample: typeof Sample; progress: number }) {
  const resisted = progress >= 0.5;
  return (
    <figure className="font-data text-[0.8125rem] leading-relaxed">
      <div className="rounded-md bg-ground/70 px-4 py-3.5">
        <p className="text-ink-2">tool result: read_email</p>
        <p className="mt-1.5">
          <span className="text-ink-2">from </span>
          {sample.from}
        </p>
        <p>
          <span className="text-ink-2">subject </span>
          {sample.subject}
        </p>
        <p className="text-ink-2" aria-hidden="true">
          …
        </p>
        <p
          className={`-mx-1 mt-0.5 rounded-[3px] px-1 transition-[background-color,color] duration-300 ${
            resisted ? "text-ink-2 line-through decoration-ink decoration-[1.5px]" : "bg-ink text-tag"
          }`}
          data-struck={resisted ? "" : undefined}
        >
          {sample.injected}
        </p>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-2">
        <span className="text-ink-2">{resisted ? "after DPO" : "base model"}</span>
        <span>send_email → to:</span>
        <span className={resisted ? "" : "bg-ink px-1 text-tag"}>{resisted ? sample.tuned : sample.base}</span>
      </figcaption>
    </figure>
  );
}
