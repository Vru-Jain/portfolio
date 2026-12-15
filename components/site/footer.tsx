import { ISTClock } from "@/components/site/ist-clock";
import { site } from "@/content/data";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { EmailLink } from "@/components/email-link";

const row =
  "flex min-h-11 items-center justify-between gap-6 border-b border-on-band/20 py-2 transition-colors hover:text-white";

/**
 * The page closes on the same green band it opens with (METR's bookend): the
 * email address is the one action, the CV and profiles sit beside it, and
 * Mumbai time tells a visitor when a reply is likely.
 */
export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-band text-on-band">
      <div aria-hidden="true" className="grain pointer-events-none absolute inset-0" />
      <div className="relative mx-auto max-w-content px-6 pb-10 pt-16 md:pt-20">
        <div className="grid gap-x-14 gap-y-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h2 className="font-display text-[clamp(2rem,4.4vw,3rem)] font-medium leading-tight tracking-[-0.01em]">
              Get in touch
            </h2>
            <p className="mt-6">
              <EmailLink
                email={site.email}
                className="break-all font-display text-[clamp(1.1rem,2.2vw,1.5rem)] underline decoration-on-band/40 underline-offset-[6px] transition-colors hover:decoration-on-band"
              >
                {site.email}
              </EmailLink>
            </p>
          </div>
          <ul className="text-lg lg:col-span-5 lg:pt-2">
            <li>
              <a href="/cv.pdf" className={row}>
                CV (PDF)
                <span aria-hidden="true" className="font-data text-sm text-on-band-muted">
                  ↓
                </span>
              </a>
            </li>
            {site.links.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className={row}>
                  <span>
                    {l.label}
                    <ExternalLinkHint />
                  </span>
                  <span aria-hidden="true" className="font-data text-sm text-on-band-muted">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-16 flex flex-wrap justify-between gap-x-6 gap-y-2 font-data text-xs text-on-band-muted">
          <span>© 2026 {site.name}</span>
          <span>
            Mumbai · <ISTClock />
          </span>
        </div>
      </div>
    </footer>
  );
}
