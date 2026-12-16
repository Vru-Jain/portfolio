"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

/**
 * The hero collage, mounted like a print: it tilts toward a fine pointer (up
 * to 5 degrees) and drifts a little slower than the page on scroll, the depth
 * cue from Charles Liu's list. Writes CSS variables directly, so moving the
 * pointer never re-renders React. Static under reduced motion or touch.
 */
export function TiltImage({ src, alt, width, height }: { src: string; alt: string; width: number; height: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let frame = 0;
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty("--ry", `${(x * 10).toFixed(2)}deg`);
        el.style.setProperty("--rx", `${(-y * 10).toFixed(2)}deg`);
      });
    };
    const onLeave = () => {
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--rx", "0deg");
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => el.style.setProperty("--drift", `${-Math.min(window.scrollY * 0.08, 60).toFixed(1)}px`));
    };
    const zone = el.parentElement ?? el;
    if (fine) {
      zone.addEventListener("pointermove", onMove);
      zone.addEventListener("pointerleave", onLeave);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      zone.removeEventListener("pointermove", onMove);
      zone.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className="tilt rounded-xl bg-white p-2 shadow-[0_2px_4px_rgba(0,0,0,0.18),0_8px_8px_rgba(0,0,0,0.12)] sm:p-3">
      <Image src={src} alt={alt} width={width} height={height} priority sizes="(min-width: 1024px) 520px, 100vw" className="h-auto w-full rounded-lg" />
    </div>
  );
}
