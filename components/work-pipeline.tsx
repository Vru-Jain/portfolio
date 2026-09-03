"use client";

import type { PipelineStage } from "@/content/data";
import { useScrollStage } from "@/lib/use-scroll-stage";

const ROWS = 6;
const COLS = 7;

/**
 * Parsel's card. The dashboard only ever runs against client manuals, so
 * instead of a screenshot the card draws what the engine actually does: a page
 * of ragged text resolving into an aligned table as the document advances
 * through the real pipeline stages.
 *
 * The cells are not decoration. Early stages show few, uneven columns (text
 * blocks off a scanned page); later ones show the full width, squared up and
 * inked (a mapped, QC'd 15-column row set). Same scroll contract as
 * WorkSequence, so the two card types read as one system, and before JS arms
 * it, or under `prefers-reduced-motion`, this sits legibly on stage 0.
 */
export function WorkPipeline({ stages }: { stages: PipelineStage[] }) {
  const { ref, stage } = useScrollStage<HTMLSpanElement>(stages.length);
  const progress = stages.length > 1 ? stage / (stages.length - 1) : 0;
  // Columns arrive as the mapping resolves; widths square up as they do.
  const shown = Math.round(2 + progress * (COLS - 2));

  return (
    <>
      <span
        ref={ref}
        className="card-lift flex flex-col justify-between gap-6 overflow-hidden rounded-md border border-hairline bg-white px-5 py-6 shadow-[0_1px_3px_rgba(26,26,26,0.06)] sm:aspect-[800/380] sm:px-8 sm:py-7"
      >
        <span className="pipe-sheet" aria-hidden="true">
          {Array.from({ length: ROWS }, (_, r) => (
            <span key={r} className="pipe-row">
              {Array.from({ length: COLS }, (_, c) => {
                // Deterministic raggedness, so the "scanned page" state looks
                // uneven without differing between server and client renders.
                const rag = (((r * COLS + c) * 37) % 42) / 100;
                // Ragged off the page, mostly squared up once mapped. It never
                // reaches a perfect block: real rows still hold text of
                // different lengths, and solid bars read as a barcode.
                const loose = 0.55 + rag;
                const tidy = Math.min(1, 0.85 + rag * 0.35);
                const width = loose * (1 - progress) + tidy * progress;
                return (
                  <span
                    key={c}
                    className="pipe-cell"
                    style={{
                      transform: `scaleX(${width.toFixed(3)})`,
                      opacity: c < shown ? 0.18 + progress * 0.54 : 0,
                    }}
                  />
                );
              })}
            </span>
          ))}
        </span>

        <span className="pipe">
          {stages.map((s, i) => (
            <span key={s.label} className="pipe-stage" data-on={i <= stage ? "" : undefined}>
              <span className="pipe-node" aria-hidden="true" />
              <span className="pipe-label font-data">{s.label}</span>
            </span>
          ))}
        </span>
      </span>
      <span className="seq-caption mt-3 block font-data text-sm text-ink-muted">
        {stages[stage].detail}
      </span>
    </>
  );
}
