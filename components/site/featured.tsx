"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { flushSync } from "react-dom";
import { ExternalLinkHint } from "@/components/external-link-hint";
import { moreWork, projects, topics, type Collage, type Topic } from "@/content/data";

type Card = { slug: string; name: string; sentence: string; dataLine: string; topics: Topic[]; href: string; image?: Collage };

// Result projects open their case study when they have one, otherwise their code.
const cards: Card[] = [
  ...projects.map((p) => ({
    slug: p.slug,
    name: p.name,
    sentence: p.sentence,
    dataLine: p.dataLine,
    topics: p.topics,
    href: (p.links.find((l) => l.href.startsWith("/")) ?? p.links[0]).href,
    image: p.image,
  })),
  ...moreWork,
];

const pill = (on: boolean) =>
  `inline-flex min-h-11 items-center rounded-full border px-4 text-sm transition-colors ${
    on ? "border-band bg-band text-on-band" : "border-hairline bg-white text-ink hover:border-ink"
  }`;

/**
 * METR's "Featured work": topic pills over a grid of cards, each led by its
 * collage. Changing the topic morphs the grid with the View Transitions API,
 * so cards slide to their new places instead of jumping.
 */
export function Featured() {
  const [topic, setTopic] = useState<Topic | "All">("All");
  const shown = topic === "All" ? cards : cards.filter((c) => c.topics.includes(topic));

  const choose = (t: Topic | "All") => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce && document.startViewTransition) document.startViewTransition(() => flushSync(() => setTopic(t)));
    else setTopic(t);
  };

  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-content scroll-mt-6 px-6 pt-20 md:pt-24">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <h2 id="work-title" className="font-display text-[2rem] font-medium leading-tight">
            Featured work
          </h2>
          <p className="mt-2 max-w-[52ch] text-ink-muted">AI safety evaluations, verification tools, and the systems around them.</p>
        </div>
        <div role="group" aria-label="Filter work by topic" className="flex flex-wrap gap-2">
          {(["All", ...topics] as const).map((t) => (
            <button key={t} type="button" aria-pressed={topic === t} onClick={() => choose(t)} className={pill(topic === t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => {
          const external = c.href.startsWith("https://");
          const body = (
            <>
              {c.image ? (
                <span className="block overflow-hidden">
                  <Image
                    src={c.image.src}
                    alt={c.image.alt}
                    width={c.image.width}
                    height={c.image.height}
                    sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
                    className="card-img aspect-[4/3] h-auto w-full object-cover"
                  />
                </span>
              ) : (
                <span className="relative flex aspect-[4/3] flex-col justify-between overflow-hidden bg-band p-6 text-on-band">
                  <span className="grain pointer-events-none absolute inset-0" />
                  <span className="relative font-data text-xs text-on-band-muted">{c.name}</span>
                  <span className="relative font-display text-[1.65rem] font-medium leading-tight text-balance">{c.dataLine}</span>
                </span>
              )}
              <span className="flex flex-1 flex-col p-5">
                <span className="font-data text-xs text-ink-muted">{c.topics.join(" · ")}</span>
                <span className="mt-2 font-display text-xl font-medium leading-snug">{c.name}</span>
                <span className="mt-2 text-[0.95rem] leading-relaxed text-ink-muted">{c.sentence}</span>
                <span className="mt-auto flex items-baseline justify-between gap-4 pt-5 font-data text-xs">
                  {/* Cards without a collage already show their figure in the panel. */}
                  <span>{c.image ? c.dataLine : ""}</span>
                  <span aria-hidden="true" className="text-ink-muted">
                    {external ? "↗" : "→"}
                  </span>
                </span>
              </span>
            </>
          );
          const cls = "card flex h-full flex-col overflow-hidden rounded-xl bg-white shadow-[0_1px_2px_rgba(20,22,31,0.06),0_4px_8px_rgba(20,22,31,0.04)]";
          return (
            <li key={c.slug} style={{ viewTransitionName: `card-${c.slug}` }}>
              {external ? (
                <a href={c.href} target="_blank" rel="noreferrer" className={cls}>
                  {body}
                  <ExternalLinkHint />
                </a>
              ) : (
                <Link href={c.href} className={cls}>
                  {body}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
