import Image from "next/image";
import { Section } from "@/components/section";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { recognition } from "@/content/data";

/** Badges, certificates, the hackathon and the talk, each with its verify link where one exists. */
export function Recognition() {
  return (
    <Section title="Recognition" id="recognition">
      <ul className="grid gap-4 sm:grid-cols-2">
        {recognition.map((r, i) => {
          const body = (
            <>
              <span className="flex h-16 w-24 flex-none items-center justify-center overflow-hidden rounded-md bg-paper">
                {r.image ? (
                  <Image
                    src={r.image.src}
                    alt=""
                    width={r.image.width}
                    height={r.image.height}
                    sizes="96px"
                    className={`h-full w-full ${r.image.cover ? "object-cover" : "object-contain"}`}
                  />
                ) : null}
              </span>
              <span className="min-w-0">
                <span className="block font-medium leading-snug">{r.name}</span>
                <span className="mt-1 block font-data text-xs text-ink-muted">
                  {[r.issuer, r.date, r.kind].filter(Boolean).join(" · ")}
                  {r.href ? " · verify ↗" : ""}
                </span>
              </span>
            </>
          );
          const cls = "flex h-full items-center gap-4 rounded-xl bg-white p-4 shadow-[0_1px_2px_rgba(20,22,31,0.06)]";
          return (
            <li key={r.name} className="reveal-item" style={{ transitionDelay: `${i * 60}ms` }}>
              {r.href ? (
                <a href={r.href} target="_blank" rel="noreferrer" className={`${cls} transition-shadow hover:shadow-[0_2px_4px_rgba(20,22,31,0.08),0_6px_8px_rgba(20,22,31,0.05)]`}>
                  {body}
                  <ExternalLinkHint />
                </a>
              ) : (
                <div className={cls}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
