"use client";

import Image from "next/image";
import type { Plate as PlateData } from "@/content/data";
import { useScrollProgress } from "@/lib/use-scroll-stage";

/**
 * An AI-generated still-life plate. It opens like an aperture as the reader
 * scrolls to it (the reel's clip-path reveal, scrubbed rather than played).
 * Fully open by default, so no-JS and reduced motion see the whole image.
 */
export function Plate({ plate }: { plate: PlateData }) {
  const { ref, progress } = useScrollProgress<HTMLElement>(1, 0.5);
  const inset = Number((18 * (1 - progress)).toFixed(2));

  return (
    <figure ref={ref} className="mt-8">
      <Image
        src={plate.still}
        alt={plate.alt}
        width={plate.width}
        height={plate.height}
        sizes="(min-width: 1024px) 420px, 100vw"
        className="h-auto w-full rounded-xl will-change-[clip-path]"
        style={{ clipPath: `inset(${inset}% round 12px)` }}
      />
      <figcaption className="mt-2 font-data text-xs text-ink-muted">Illustration, AI-generated.</figcaption>
    </figure>
  );
}
