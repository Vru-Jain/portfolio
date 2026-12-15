import { Section } from "@/components/section";
import { FramedImage } from "@/components/framed-image";
import { about, certifications } from "@/content/data";
import { ExternalLinkHint } from "@/components/external-link-hint";

const link = "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

export function About() {
  return (
    <Section title="About" id="about">
      <div className="reveal-item space-y-5">
        {about.bio.map((para, i) => (
          <p key={i} className="text-pretty">
            {para}
          </p>
        ))}
        <p className="text-ink-muted">{about.education}</p>
      </div>
      <div className="reveal-item" style={{ transitionDelay: "80ms" }}>
        <FramedImage
          src="/photos/bootcamp-1600.webp"
          alt="Vrushabh Jain presenting with a microphone at the UK-India Advanced AI Bootcamp"
          width={1600}
          height={1994}
          caption={about.photoCaption}
          desaturate
        />
      </div>
      <h3 className="mt-12 font-display text-lg font-bold [font-stretch:112%]">Certificates</h3>
      <ul className="mt-4 divide-y divide-hairline border-y border-hairline">
        {certifications.map((c) => (
          <li key={c.name} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3">
            <span>
              <span className="block">{c.name}</span>
              <span className="font-data text-xs text-ink-muted">
                {c.issuer} · {c.year}
              </span>
            </span>
            <span className="flex gap-4 font-data text-sm">
              <a href={c.image.src} target="_blank" rel="noreferrer" className={`${link} -my-3 py-3`}>
                <span className="sr-only">{c.name} </span>scan
                <ExternalLinkHint />
              </a>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer" className={`${link} -my-3 py-3`}>
                  <span className="sr-only">{c.name} </span>verify ↗
                  <ExternalLinkHint />
                </a>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
