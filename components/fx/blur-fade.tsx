"use client";

import { motion } from "motion/react";
import { useSafeReducedMotion } from "@/components/fx/use-safe-reduced-motion";

type Props = { children: React.ReactNode; className?: string; delay?: number };

export function BlurFade({ children, className, delay = 0 }: Props) {
  const reduced = useSafeReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay }}
    >
      {children}
    </motion.div>
  );
}
