import { Section } from "@/components/section";
import { FramedImage } from "@/components/framed-image";
import { about, certifications } from "@/content/data";

export function About() {
  return (
    <Section number="03" title="About" id="about">
      <div className="grid gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="max-w-[62ch] space-y-5 leading-7">
          {about.bio.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          {about.education ? (
            <p className="font-mono text-sm text-ink-muted">{about.education}</p>
          ) : null}
        </div>
        <div>
          <FramedImage
            src="/photos/bootcamp-1600.webp"
            alt="Vrushabh Jain presenting with a microphone at the UK-India Advanced AI Bootcamp"
            width={1600}
            height={1067}
            caption={about.photoCaption}
            desaturate
          />
        </div>
      </div>
      <div className="mt-16 border-t border-hairline pt-10">
        <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-ink-muted">
          Certifications
        </h3>
        <ul className="mt-6 grid gap-8 sm:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.name}>
              <p className="font-medium leading-snug">{c.name}</p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {c.issuer} · {c.year}
              </p>
              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block font-mono text-xs underline decoration-hairline underline-offset-4 hover:text-navy"
                >
                  Verify ↗
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
