"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/**
 * `motion`'s `useReducedMotion()` reads the OS `prefers-reduced-motion`
 * setting synchronously on the client's very first render (there's no
 * `window` on the server, so SSR always assumes "not reduced"). Any visitor
 * who actually has reduced motion enabled gets a client render that
 * disagrees with the server-rendered HTML, and because our fx components
 * branch on this value to swap in an entirely different DOM structure
 * (plain text vs. the animated markup), that disagreement is a real
 * hydration-mismatch error, not just a cosmetic one.
 *
 * We render `false` (matching the server) for the first paint, then adopt
 * the real value right after mount. That switch is an ordinary client-only
 * re-render — hydration has already finished by then, so it can never
 * mismatch — and it happens before any reveal animation would have started,
 * so reduced-motion users still never see motion.
 */
export function useSafeReducedMotion(): boolean {
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Intentional: this only flips from false->true post-mount to mark that
    // hydration has completed and the client-only value below is now safe
    // to trust. Computing it any other way (e.g. a lazy initializer reading
    // `prefersReducedMotion` directly) reintroduces the server/client
    // divergence this hook exists to avoid.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return mounted && Boolean(prefersReducedMotion);
}
