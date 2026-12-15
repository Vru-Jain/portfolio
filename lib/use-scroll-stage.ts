"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Reports an element's travel through the viewport as 0..1: 0 while its
 * centre sits at `enter` (a fraction of viewport height from the top), 1 once
 * it has risen to `exit`.
 *
 * The contract mirrors components/reveal.tsx: nothing is armed until an
 * observer is genuinely watching, so server-rendered output, a failed
 * hydration, a crawler and `prefers-reduced-motion` never see a moving state.
 * Progress is bound to scroll position rather than a timer, so it runs
 * backwards when the reader scrolls up. The scroll listener only exists while
 * the element is on screen, and reads are throttled to one per frame.
 */
function useViewportTravel(
  ref: React.RefObject<HTMLElement | null>,
  enter: number,
  exit: number,
  onProgress: (p: number) => void,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let listening = false;

    const measure = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const centre = rect.top + rect.height / 2;
      const raw = (enter * vh - centre) / ((enter - exit) * vh);
      onProgress(Math.min(1, Math.max(0, raw)));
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
    // onProgress is a state setter wrapper; enter/exit are constants per caller.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ref, enter, exit]);
}

/**
 * Continuous progress for charts that move from a starting value to a result.
 * Starts at 1, the result, so anything that never arms shows the truth. The
 * window ends just below mid-screen, so a chart the reader stops on is done.
 */
export function useScrollProgress<T extends HTMLElement = HTMLDivElement>(enter = 0.9, exit = 0.55) {
  const ref = useRef<T>(null);
  const [progress, setProgress] = useState(1);
  useViewportTravel(ref, enter, exit, setProgress);
  return { ref, progress };
}

/**
 * Discrete stage for screenshot sequences. Starts at 0, the poster frame,
 * which is always a real screenshot.
 */
export function useScrollStage<T extends HTMLElement = HTMLDivElement>(count: number) {
  const ref = useRef<T>(null);
  const [stage, setStage] = useState(0);
  useViewportTravel(ref, 0.72, 0.32, (p) =>
    setStage(count < 2 ? 0 : Math.min(count - 1, Math.floor(p * count))),
  );
  return { ref, stage };
}
