"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { Plate as PlateData } from "@/content/data";
import { useScrollProgress } from "@/lib/use-scroll-stage";

/**
 * A generated still-life plate. With a clip, the video is scrubbed by scroll
 * rather than played, so the object moves only as fast as the reader does.
 * The clip is never fetched until the first scrubbed seek (preload="none"),
 * so reduced-motion and no-JS visitors only ever load the poster, which is
 * the clip's last frame: the same final state every chart defaults to.
 */
export function Plate({ plate }: { plate: PlateData }) {
  const { ref, progress } = useScrollProgress<HTMLElement>(1, 0.2);
  const video = useRef<HTMLVideoElement>(null);
  const mounted = useRef(false);

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    // The mount run is the server state: poster only. Any later change means
    // the observer armed and the reader is scrolling, so fetch the clip.
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    if (v.preload === "none") {
      v.preload = "auto";
      v.load();
    }
    if (Number.isFinite(v.duration)) v.currentTime = progress * Math.max(0, v.duration - 0.05);
  }, [progress]);

  return (
    <figure ref={ref} className="mt-8">
      <div className="overflow-hidden rounded-md bg-tag">
        {plate.clip ? (
          <video
            ref={video}
            src={plate.clip}
            poster={plate.still}
            width={plate.width}
            height={plate.height}
            muted
            playsInline
            preload="none"
            role="img"
            aria-label={plate.alt}
            className="block h-auto w-full"
            onLoadedMetadata={(e) => {
              e.currentTarget.currentTime = progress * Math.max(0, e.currentTarget.duration - 0.05);
            }}
          />
        ) : (
          <Image src={plate.still} alt={plate.alt} width={plate.width} height={plate.height} className="h-auto w-full" />
        )}
      </div>
      <figcaption className="mt-2 font-data text-xs text-ink-muted">Illustration, generated with Weave.</figcaption>
    </figure>
  );
}
