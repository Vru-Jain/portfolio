import { site } from "@/content/data";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { EmailLink } from "@/components/email-link";

const link =
  "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

export function Hero() {
  const [before, after] = site.thesis.split(site.thesisEmphasis);
  return (
    <section className="mx-auto max-w-column px-6 pb-20 pt-14 md:pt-20">
      <p className="rise-in text-ink-muted">
        {site.name}. {site.role}, {site.location}.
      </p>
      <h1
        className="rise-in mt-6 text-[clamp(2rem,5.5vw,3rem)] font-normal leading-[1.2]"
        style={{ animationDelay: "80ms" }}
      >
        {before}
        <em>{site.thesisEmphasis}</em>
        {after}
      </h1>
      <p className="rise-in mt-8 text-ink-muted" style={{ animationDelay: "160ms" }}>
        Find me on{" "}
        <a href={site.links[0].href} target="_blank" rel="noreferrer" className={link}>
          GitHub
          <ExternalLinkHint />
        </a>{" "}
        or{" "}
        <a href={site.links[1].href} target="_blank" rel="noreferrer" className={link}>
          LinkedIn
          <ExternalLinkHint />
        </a>
        , read my{" "}
        <a href="/cv.pdf" className={link}>
          CV
        </a>
        , or{" "}
        <EmailLink email={site.email} className={link}>
          email me
        </EmailLink>
        .
      </p>
    </section>
  );
}
