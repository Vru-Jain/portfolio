"use client";

import { useEffect, useRef, useState } from "react";

// Scroll-entrance wrapper: fades children up once, the first time they
// enter the viewport. Content is visible by default — the hidden-then-
// reveal transition only "arms" once an observer is actually watching, so
// no-JS, a failed hydration, or a crawler that never runs effects still
// sees the section, instead of it being stuck at opacity:0 forever.
//
// variant="stagger" leaves the wrapper itself always visible and instead
// arms any ".reveal-item" descendants (each with its own transition-delay)
// — for a real list of things, each item revealing in sequence reads as
// alive; fading a whole section as one flat block does not.
export function Reveal({
  children,
  variant = "block",
}: {
  children: React.ReactNode;
  variant?: "block" | "stagger";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    // Set directly on the node (not via setState) so arming an observer
    // never triggers its own extra render.
    el.dataset.armed = "";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={variant === "stagger" ? "reveal-stagger" : "reveal"}
      data-visible={visible ? "" : undefined}
    >
      {children}
    </div>
  );
}
