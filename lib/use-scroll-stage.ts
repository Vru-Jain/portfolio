"use client";

import { useEffect, useRef, useState } from "react";

/** Card centre travels between these two fractions of viewport height. */
const ENTER = 0.72;
const EXIT = 0.32;

/**
 * Maps an element's travel through the viewport onto a discrete stage index.
 *
 * The contract mirrors components/reveal.tsx: `armed` stays false until an
 * observer is genuinely watching, so server-rendered output, a failed
 * hydration, a crawler, and `prefers-reduced-motion` all sit on stage 0 with
 * the real content on screen. Nothing here is ever the reason a screenshot or
 * a caption fails to appear.
 *
 * Progress is bound to scroll position rather than a timer, so the sequence is
 * reversible: scrolling back up runs it backwards. The scroll listener only
 * exists while the element is actually on screen, and reads are throttled to
 * one per animation frame.
 */
export function useScrollStage<T extends HTMLElement = HTMLDivElement>(count: number) {
  const ref = useRef<T>(null);
  const [stage, setStage] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el || count < 2) return;
    // Under reduced motion no listener is ever attached, so stage stays 0 and
    // the card renders as a plain first frame. Nothing else needs to know.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let listening = false;

    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const centre = rect.top + rect.height / 2;
      // 0 when the card sits low on screen, 1 once it has risen past EXIT.
      const raw = (ENTER * vh - centre) / ((ENTER - EXIT) * vh);
      const progress = Math.min(1, Math.max(0, raw));
      setStage(Math.min(count - 1, Math.floor(progress * count)));
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(measure);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !listening) {
          listening = true;
          window.addEventListener("scroll", onScroll, { passive: true });
          window.addEventListener("resize", onScroll, { passive: true });
          measure();
        } else if (!entry.isIntersecting && listening) {
          listening = false;
          window.removeEventListener("scroll", onScroll);
          window.removeEventListener("resize", onScroll);
        }
      },
      { rootMargin: "0px 0px -40px 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [count]);

  return { ref, stage };
}
