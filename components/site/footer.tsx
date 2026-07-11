import { ISTClock } from "@/components/site/ist-clock";
import { site } from "@/content/data";

const link =
  "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

export function Footer() {
  return (
    <footer className="mx-auto max-w-column border-t border-hairline px-6 py-12">
      <p>
        Set in{" "}
        <a
          href="https://practicaltypography.com/charter.html"
          target="_blank"
          rel="noreferrer"
          className={link}
        >
          Charter
        </a>{" "}
        &{" "}
        <a href="https://typeof.net/Iosevka/" target="_blank" rel="noreferrer" className={link}>
          Iosevka
        </a>
        . Built in Mumbai.
      </p>
      <p className="mt-4 flex items-center gap-2 font-data text-sm text-ink-muted">
        <span
          className="inline-block h-2 w-2 rounded-full bg-[#40C463]"
          aria-hidden="true"
        />
        <span>
          now: {site.statusLine} · <ISTClock />
        </span>
      </p>
      <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {site.links.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={link}>
            {l.label}
          </a>
        ))}
        <a href={`mailto:${site.email}`} className={link}>
          Email
        </a>
      </p>
      <p className="mt-8 text-sm text-ink-muted">© 2026 {site.name}</p>
    </footer>
  );
}
