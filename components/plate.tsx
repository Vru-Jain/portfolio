"use client";

import Image from "next/image";
import type { Plate as PlateData } from "@/content/data";
import { useScrollProgress } from "@/lib/use-scroll-stage";

/**
 * An AI-generated still-life plate. It settles as the row passes: a slight
 * zoom eases out to rest with scroll, the same "lands flat" language as the
 * certificate scans had. At rest by default, so no-JS and reduced motion see
 * the plain image.
 */
export function Plate({ plate }: { plate: PlateData }) {
  const { ref, progress } = useScrollProgress<HTMLElement>(1, 0.35);
  const scale = 1 + 0.06 * (1 - progress);

  return (
    <figure ref={ref} className="mt-8">
      <div className="overflow-hidden rounded-md">
        <Image
          src={plate.still}
          alt={plate.alt}
          width={plate.width}
          height={plate.height}
          sizes="(min-width: 1024px) 420px, 100vw"
          className="h-auto w-full will-change-transform"
          style={{ transform: `scale(${Number(scale.toFixed(4))})` }}
        />
      </div>
      <figcaption className="mt-2 font-data text-xs text-ink-muted">Illustration, AI-generated.</figcaption>
    </figure>
  );
}
