"use client";

import { useState } from "react";
import { ExternalLinkHint } from "@/components/external-link-hint";

// A mailto: link does nothing visible when the visitor has no default mail
// client configured, and the previous version silently swallowed a
// clipboard-write failure, leaving clicks with zero feedback either way.
// This always shows something: the copied confirmation, or the raw address
// to copy by hand if the clipboard API is unavailable or denied. mailto:
// still opens in a new tab so a "no application configured" dialog never
// disrupts the page underneath.
export function EmailLink({
  email,
  className,
  children,
}: {
  email: string;
  className?: string;
  children: React.ReactNode;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  return (
    <span className="whitespace-nowrap">
      <a
        href={`mailto:${email}`}
        target="_blank"
        rel="noreferrer"
        className={className}
        onClick={() => {
          if (!navigator.clipboard) {
            setStatus("failed");
            return;
          }
          navigator.clipboard.writeText(email).then(
            () => setStatus("copied"),
            () => setStatus("failed"),
          );
        }}
      >
        {children}
        <ExternalLinkHint />
      </a>
      {status === "copied" ? (
        <span role="status" className="text-ink-muted">
          {" "}
          (copied to clipboard)
        </span>
      ) : null}
      {status === "failed" ? (
        <span role="status" className="text-ink-muted">
          {" "}
          ({email})
        </span>
      ) : null}
    </span>
  );
}
