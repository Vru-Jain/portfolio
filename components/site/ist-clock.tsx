"use client";

import { useEffect, useState } from "react";

export function formatIST(date: Date): string {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  }).format(date);
  return `${time} IST`;
}

export function ISTClock({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    // Intentional: `now` starts identical on server and first client render
    // (both null), so there is no hydration mismatch. Setting it here syncs
    // the clock to the real time immediately post-mount, then the interval
    // keeps it ticking. Deriving the initial value from `typeof window`
    // instead (to dodge this lint rule) would make the server and first
    // client render diverge — exactly the anti-pattern React's own
    // hydration-mismatch error (#418) warns against — so this synchronous
    // setState-on-mount is deliberate, not an oversight.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {now ? formatIST(now) : "--:-- IST"}
    </span>
  );
}
