import { ISTClock } from "@/components/site/ist-clock";
import { site } from "@/content/data";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { EmailLink } from "@/components/email-link";
import { LIVE_GREEN } from "@/lib/colors";

const link =
  "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

export function Footer() {
  return (
    <footer className="mx-auto max-w-column border-t border-hairline px-6 py-12">
      <p>Built in Mumbai.</p>
      <p className="mt-4 flex items-center gap-2 font-data text-sm text-ink-muted">
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: LIVE_GREEN }}
          aria-hidden="true"
        />
        <span>
          now: {site.statusLine} · <ISTClock />
        </span>
      </p>
      <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {site.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className={`${link} -my-1 py-1`}
          >
            {l.label}
            <ExternalLinkHint />
          </a>
        ))}
        <EmailLink email={site.email} className={`${link} -my-1 py-1`}>
          Email
        </EmailLink>
      </p>
      <p className="mt-8 text-sm text-ink-muted">© 2026 {site.name}</p>
    </footer>
  );
}
