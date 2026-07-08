"use client";

import { useRef, useState } from "react";
import { useSafeReducedMotion } from "@/components/fx/use-safe-reduced-motion";

const SCRAMBLE_CHARS = "0123456789";

type Props = { text: string; className?: string };

export function ScrambleHover({ text, className }: Props) {
  const [display, setDisplay] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduced = useSafeReducedMotion();

  function stop() {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }

  function start() {
    if (reduced) return;
    stop();
    let tick = 0;
    timer.current = setInterval(() => {
      tick += 1;
      if (tick > 8) {
        stop();
        setDisplay(text);
        return;
      }
      setDisplay(
        Array.from(text)
          .map((ch) =>
            ch === " "
              ? ch
              : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
          )
          .join(""),
      );
    }, 40); // 8 ticks × 40ms = 320ms
  }

  return (
    <span
      className={className}
      onMouseEnter={start}
      onMouseLeave={() => {
        stop();
        setDisplay(text);
      }}
      role="text"
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
