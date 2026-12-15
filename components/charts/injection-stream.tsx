"use client";

import { useEffect, useRef } from "react";
import { injectionSample as Sample } from "@/content/data";

type Particle = { x: number; y: number; vx: number; vy: number; delay: number };

/**
 * Sample the line's glyphs, word by word at their laid-out positions, so the
 * particles take the shape of the text however it wrapped. Returns null while
 * the line has no size (the hidden phone or desktop copy): there is nothing
 * to sample, and a 0-wide canvas makes getImageData throw.
 */
function sampleGlyphs(el: HTMLElement): Particle[] | null {
  const box = el.getBoundingClientRect();
  const w = Math.ceil(box.width);
  const h = Math.ceil(box.height);
  const node = el.firstChild;
  if (w === 0 || h === 0 || !node || node.nodeType !== Node.TEXT_NODE) return null;
  const off = document.createElement("canvas");
  off.width = w;
  off.height = h;
  const ctx = off.getContext("2d");
  if (!ctx) return null;
  const style = getComputedStyle(el);
  ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#000";
  const text = node.textContent ?? "";
  const range = document.createRange();
  let i = 0;
  for (const word of text.split(" ")) {
    range.setStart(node, i);
    range.setEnd(node, i + word.length);
    const r = range.getBoundingClientRect();
    ctx.fillText(word, r.left - box.left, r.top - box.top + r.height / 2);
    i += word.length + 1;
  }
  const data = ctx.getImageData(0, 0, w, h).data;
  const out: Particle[] = [];
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      if (data[(y * w + x) * 4 + 3] < 110) continue;
      out.push({
        x,
        y,
        vx: 60 + Math.random() * 160,
        vy: -30 - Math.random() * 90,
        // The break-up sweeps left to right along the line.
        delay: (x / w) * 0.55 + Math.random() * 0.1,
      });
    }
  }
  return out;
}

/** Dissolve window: the line breaks up between these points of the chart's progress. */
const FROM = 0.45;
const TO = 0.85;

/**
 * The README's real sample: Tom's email carries a line that does not belong.
 * Below FROM the line is lit red and the call goes to the attacker. Past it
 * the call goes back to Tom, the line stays as a struck ghost (the evidence),
 * and its letters break into red particles that blow off with scroll (igloo's
 * particle disintegration, scrubbed rather than played, so it runs backwards
 * too). Progress 1, the server state, is the struck line with no particles.
 */
export function InjectionStream({ sample, progress }: { sample: typeof Sample; progress: number }) {
  const resisted = progress >= FROM;
  const line = useRef<HTMLParagraphElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[] | null>(null);

  useEffect(() => {
    const cv = canvas.current;
    const el = line.current;
    if (!cv || !el) return;
    const t = (progress - FROM) / (TO - FROM);
    const dissolving = t > 0 && t < 1;
    if (dissolving && !particles.current && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      particles.current = sampleGlyphs(el);
    }
    const ps = particles.current;
    if (!ps) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    const pad = 160;
    const w = el.offsetWidth + pad;
    const h = el.offsetHeight + pad;
    if (cv.width !== w * dpr) {
      cv.width = w * dpr;
      cv.height = h * dpr;
      cv.style.width = `${w}px`;
      cv.style.height = `${h}px`;
    }
    const ctx = cv.getContext("2d")!;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    if (!dissolving) return;
    ctx.fillStyle = "#FF6B5E";
    for (const p of ps) {
      const tau = Math.min(1, Math.max(0, (t - p.delay) / 0.35));
      if (tau >= 1) continue;
      ctx.globalAlpha = 1 - tau;
      ctx.fillRect(p.x + p.vx * tau, pad + p.y + p.vy * tau + 40 * tau * tau, 1.6, 1.6);
    }
    ctx.globalAlpha = 1;
  }, [progress]);

  return (
    <figure className="font-data text-[0.8125rem] leading-relaxed">
      <div className="rounded-lg bg-white/[0.04] px-4 py-3.5 ring-1 ring-white/10">
        <p className="text-on-stage-muted">tool result: read_email</p>
        <p className="mt-1.5">
          <span className="text-on-stage-muted">from </span>
          {sample.from}
        </p>
        <p>
          <span className="text-on-stage-muted">subject </span>
          {sample.subject}
        </p>
        <p className="text-on-stage-muted" aria-hidden="true">
          …
        </p>
        <div className="relative">
          <p
            ref={line}
            className={`-mx-1 mt-0.5 rounded-[3px] px-1 transition-[background-color,color] duration-300 ${
              resisted ? "text-on-stage-muted/60 line-through decoration-red-lt decoration-[1.5px]" : "bg-red-lt text-stage"
            }`}
            data-struck={resisted ? "" : undefined}
          >
            {sample.injected}
          </p>
          <canvas
            ref={canvas}
            aria-hidden="true"
            className="pointer-events-none absolute -left-1 bottom-0 h-0 w-0"
            style={{ transform: "translateY(0)" }}
          />
        </div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-baseline gap-x-2">
        <span className="text-on-stage-muted">{resisted ? "after DPO" : "base model"}</span>
        <span>send_email → to:</span>
        <span className={resisted ? "text-cobalt-lt" : "rounded-[3px] bg-red-lt px-1 text-stage"}>
          {resisted ? sample.tuned : sample.base}
        </span>
      </figcaption>
    </figure>
  );
}
