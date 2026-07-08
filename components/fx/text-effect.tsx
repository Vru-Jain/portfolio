"use client";

import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/components/fx/use-safe-reduced-motion";

type Props = { text: string; className?: string; delay?: number };

export function TextEffect({ text, className, delay = 0 }: Props) {
  const reduced = useSafeReducedMotion();
  if (reduced) {
    return <p className={className}>{text}</p>;
  }
  const words = text.split(" ");
  const totalMs = 0.6; // spec: ~600ms total
  return (
    <p className={className} role="text" aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: delay + (i * totalMs) / words.length, duration: 0.3 }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </span>
    </p>
  );
}
