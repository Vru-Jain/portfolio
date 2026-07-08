"use client";

import { useSafeReducedMotion } from "@/components/fx/use-safe-reduced-motion";

type Props = { text: string; className?: string };

export function LetterSwapHover({ text, className }: Props) {
  const reduced = useSafeReducedMotion();
  if (reduced) {
    return <span className={className}>{text}</span>;
  }
  return (
    <span
      className={`group/swap relative inline-block overflow-hidden align-bottom ${className ?? ""}`}
      role="text"
      aria-label={text}
    >
      <span aria-hidden="true" className="flex">
        {Array.from(text).map((ch, i) => (
          <span key={i} className="relative inline-block">
            <span
              className="block transition-transform duration-300 ease-out group-hover/swap:-translate-y-full"
              style={{ transitionDelay: `${i * 15}ms` }}
            >
              {ch === " " ? " " : ch}
            </span>
            <span
              className="absolute left-0 top-full block transition-transform duration-300 ease-out group-hover/swap:-translate-y-full"
              style={{ transitionDelay: `${i * 15}ms` }}
            >
              {ch === " " ? " " : ch}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
