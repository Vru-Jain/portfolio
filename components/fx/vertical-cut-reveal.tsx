"use client";

import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/components/fx/use-safe-reduced-motion";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

export function VerticalCutReveal({
  text,
  className,
  delay = 0,
  stagger = 0.025,
}: Props) {
  const reduced = useSafeReducedMotion();
  if (reduced) {
    return <span className={className}>{text}</span>;
  }
  const words = text.split(" ");
  let charIndex = 0;
  return (
    <span className={className} role="text" aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w} className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, c) => {
              const i = charIndex++;
              return (
                <span key={c} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: delay + i * stagger,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              );
            })}
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
