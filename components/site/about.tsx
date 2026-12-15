import { Section } from "@/components/section";
import { FramedImage } from "@/components/framed-image";
import { about } from "@/content/data";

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
      <div className="reveal-item max-w-[24rem]" style={{ transitionDelay: "80ms" }}>
        <FramedImage
          src="/photos/bootcamp-1600.webp"
          alt="Vrushabh Jain presenting with a microphone at the UK-India Advanced AI Bootcamp"
          width={1600}
          height={1994}
          caption={about.photoCaption}
          desaturate
          sizes="(min-width: 640px) 384px, 100vw"
        />
      </div>
    </Section>
  );
}
