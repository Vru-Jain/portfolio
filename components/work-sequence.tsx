"use client";

import Image from "next/image";
import type { Frame } from "@/content/data";
import { useScrollStage } from "@/lib/use-scroll-stage";

/**
 * A work card's screenshot, stepped through the product's real states as the
 * card crosses the viewport, with an Iosevka line naming the state on screen.
 *
 * Frame 0 renders in normal flow and sets the box height; later frames stack
 * on top and cross-fade. Opacity is the only animated property, so the whole
 * thing stays on the compositor. Stills rather than video because the small UI
 * text in these dashboards *is* the evidence, and video compression softens
 * exactly that.
 */
export function WorkSequence({ frames, name }: { frames: Frame[]; name: string }) {
  const { ref, stage } = useScrollStage<HTMLSpanElement>(frames.length);

  return (
    <>
      <span
        ref={ref}
        className="card-lift relative block overflow-hidden rounded-md border border-hairline bg-white shadow-[0_1px_3px_rgba(26,26,26,0.06)]"
      >
        {frames.map((frame, i) => (
          <Image
            key={frame.src}
            src={frame.src}
            alt={i === 0 ? `${name} interface` : ""}
            aria-hidden={i === 0 ? undefined : true}
            width={frame.width}
            height={frame.height}
            loading={i === 0 ? undefined : "lazy"}
            className={
              i === 0
                ? "seq-frame h-auto w-full"
                : "seq-frame absolute inset-0 h-full w-full"
            }
            data-on={i === stage ? "" : undefined}
          />
        ))}
      </span>
      <span className="seq-caption mt-3 block font-data text-sm text-ink-muted">
        {frames[stage].caption}
      </span>
    </>
  );
}
