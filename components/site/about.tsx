import Image from "next/image";
import { Section } from "@/components/section";
import { FramedImage } from "@/components/framed-image";
import { about, certifications } from "@/content/data";
import { ExternalLinkHint } from "@/components/external-link-hint";

export function About() {
  return (
    <Section title="About" id="about">
      <div className="reveal-item space-y-5">
        {about.bio.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
        {about.education ? <p className="text-ink-muted">{about.education}</p> : null}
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
      <h3 className="mt-14 font-bold">Certifications</h3>
      <ul className="mt-6 grid gap-8 sm:grid-cols-3">
        {certifications.map((c, i) => {
          // Each scan settles from a slightly different angle, the way three
          // sheets of paper actually land on a desk.
          const tilt = ["-0.7deg", "0.5deg", "-0.4deg"][i % 3];
          const scan = (
            <span
              className="cert-settle block overflow-hidden rounded-md border border-hairline bg-white shadow-[0_1px_3px_rgba(26,26,26,0.06)]"
              style={{ ["--tilt" as string]: tilt }}
            >
              <Image
                src={c.image.src}
                alt={`${c.name} certificate, ${c.issuer}`}
                width={c.image.width}
                height={c.image.height}
                className="h-auto w-full"
              />
            </span>
          );
          return (
            <li
              key={c.name}
              className="reveal-item"
              style={{ transitionDelay: `${160 + i * 80}ms` }}
            >
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer" className="block">
                  {scan}
                  <ExternalLinkHint />
                </a>
              ) : (
                scan
              )}
              <p className="mt-3 text-sm font-bold leading-snug">{c.name}</p>
              <p className="mt-1 font-data text-xs text-ink-muted">
                {c.issuer} · {c.year}
                {c.href ? " · verified" : ""}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
