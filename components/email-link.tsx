"use client";

import { useState } from "react";

// A mailto: link does nothing visible when the visitor has no default mail
// client configured. Clicking still attempts that navigation, but also
// copies the address so the link is never a dead end.
export function EmailLink({
  email,
  className,
  children,
}: {
  email: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  return (
    <a
      href={`mailto:${email}`}
      className={className}
      onClick={() => {
        navigator.clipboard
          ?.writeText(email)
          .then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
          })
          .catch(() => {});
      }}
    >
      {children}
      {copied ? <span className="text-ink-muted"> (copied)</span> : null}
    </a>
  );
}
