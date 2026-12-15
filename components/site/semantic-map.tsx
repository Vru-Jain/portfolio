"use client";

import { useEffect, useRef, useState } from "react";
import { concepts, mapNodes, projects, type ConceptId } from "@/content/data";

type Pt = { x: number; y: number };
type Layout = {
  w: number;
  h: number;
  font: number;
  /** Hub anchor: the tag's left edge, vertical centre. */
  ideas: Record<ConceptId, Pt>;
  nodes: Record<string, Pt & { anchor?: "end" }>;
};

// Hand-placed, not force-directed: a layout that moved between visits would
// break the reader's sense of place, and these few points are easy to tune.
const LAYOUTS: Record<"wide" | "narrow", Layout> = {
  wide: {
    w: 640,
    h: 440,
    font: 13,
    ideas: {
      "hostile-input": { x: 24, y: 150 },
      "checkable-output": { x: 300, y: 64 },
      "deterministic-core": { x: 236, y: 300 },
      "market-data": { x: 470, y: 236 },
    },
    nodes: {
      "injection-resistant-agent": { x: 176, y: 108 },
      reana: { x: 40, y: 262 },
      "lean-audit": { x: 372, y: 176 },
      "options-pricing-lib": { x: 600, y: 134, anchor: "end" },
      "backtest-engine": { x: 460, y: 330 },
      parsel: { x: 120, y: 388 },
      "orderbook-engine": { x: 380, y: 410 },
      cgpo: { x: 612, y: 372, anchor: "end" },
    },
  },
  // Phones: work on the left as a list with 52px rows (44px targets), ideas
  // on the right, lines between. Same graph, read as connections.
  narrow: {
    w: 312,
    h: 436,
    font: 11.5,
    ideas: {
      "hostile-input": { x: 0, y: 66 },
      "checkable-output": { x: 0, y: 166 },
      "deterministic-core": { x: 0, y: 266 },
      "market-data": { x: 0, y: 366 },
    },
    nodes: Object.fromEntries(
      [
        "reana",
        "injection-resistant-agent",
        "lean-audit",
        "options-pricing-lib",
        "backtest-engine",
        "parsel",
        "orderbook-engine",
        "cgpo",
      ].map((id, i) => [id, { x: 6, y: 36 + i * 52 }]),
    ),
  },
};

/** Iosevka's advance is half an em; tags get 12 units of padding per side. */
const textWidth = (s: string, font: number) => s.length * font * 0.5;
const tagWidth = (s: string, font: number) => textWidth(s, font) + 30;
const hasRow = new Set<string>(projects.map((p) => p.slug));

export function SemanticMap({ layout }: { layout: "wide" | "narrow" }) {
  const L = LAYOUTS[layout];
  const [pressed, setPressed] = useState<ConceptId | null>(null);
  const [hoverIdea, setHoverIdea] = useState<ConceptId | null>(null);
  const [hoverNode, setHoverNode] = useState<string | null>(null);
  const [pointer, setPointer] = useState<Pt | null>(null);
  const svg = useRef<SVGSVGElement>(null);
  const canDrift = useRef(false);
  const frame = useRef(0);

  useEffect(() => {
    canDrift.current =
      layout === "wide" &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return () => cancelAnimationFrame(frame.current);
  }, [layout]);

  // Right-anchored ideas on the narrow layout: their x is measured from the right edge.
  const ideaX = (id: ConceptId) =>
    layout === "narrow" ? L.w - tagWidth(label(id), L.font) : L.ideas[id].x;
  const ideaCentre = (id: ConceptId): Pt => ({
    x: ideaX(id) + tagWidth(label(id), L.font) / 2,
    y: L.ideas[id].y,
  });

  const active = hoverIdea ?? pressed;
  const nodeConcepts = (id: string) => mapNodes.find((n) => n.id === id)!.concepts;
  const ideaLit = (c: ConceptId) =>
    active ? c === active : hoverNode ? nodeConcepts(hoverNode).includes(c) : null;
  const nodeLit = (id: string) =>
    active ? nodeConcepts(id).includes(active) : hoverNode ? id === hoverNode : null;

  /** Fine pointers only: a node leans up to 6 units toward the cursor. */
  const drift = (p: Pt): Pt => {
    if (!pointer) return p;
    const dx = pointer.x - p.x;
    const dy = pointer.y - p.y;
    const d = Math.hypot(dx, dy) || 1;
    const pull = Math.min(6, 900 / (d + 90));
    return { x: p.x + (dx / d) * pull, y: p.y + (dy / d) * pull };
  };

  const onPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!canDrift.current || !svg.current) return;
    const r = svg.current.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width) * L.w;
    const y = ((e.clientY - r.top) / r.height) * L.h;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setPointer({ x, y }));
  };

  const toggle = (c: ConceptId) => setPressed((p) => (p === c ? null : c));
  const dim = (lit: boolean | null) => (lit === false ? "opacity-25" : "opacity-100");

  return (
    <svg
      ref={svg}
      viewBox={`0 0 ${L.w} ${L.h}`}
      className="semantic-map block h-auto w-full overflow-visible font-data"
      role="group"
      aria-label="Map of my work: each project is linked to the ideas it shares with the others"
      onPointerMove={onPointerMove}
      onPointerLeave={() => setPointer(null)}
    >
      <g aria-hidden="true">
        {mapNodes.flatMap((n, i) =>
          n.concepts.map((c) => {
            const p = drift(L.nodes[n.id]);
            const from =
              layout === "narrow"
                ? { x: p.x + 16 + textWidth(n.label, L.font) + 8, y: p.y }
                : p;
            const to = layout === "narrow" ? { x: ideaX(c), y: L.ideas[c].y } : ideaCentre(c);
            const lit = active ? c === active && nodeLit(n.id) : hoverNode ? n.id === hoverNode : null;
            return (
              <line
                key={`${n.id}-${c}`}
                className={`map-edge transition-[opacity,stroke-width] duration-200 ${dim(lit)}`}
                style={{ animationDelay: `${120 + i * 45}ms` }}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                pathLength={1}
                stroke={lit ? "var(--color-ink)" : "var(--color-ink-2)"}
                strokeWidth={lit ? 2 : 1}
              />
            );
          }),
        )}
      </g>

      {concepts.map((c) => {
        const w = tagWidth(c.label, L.font);
        const x = ideaX(c.id);
        const y = L.ideas[c.id].y;
        const on = pressed === c.id;
        return (
          <g
            key={c.id}
            data-idea={c.id}
            role="button"
            tabIndex={0}
            aria-pressed={on}
            aria-label={c.label}
            className={`map-idea cursor-pointer transition-opacity duration-200 ${dim(ideaLit(c.id))}`}
            onClick={() => toggle(c.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                toggle(c.id);
              }
            }}
            onPointerEnter={() => setHoverIdea(c.id)}
            onPointerLeave={() => setHoverIdea(null)}
          >
            {/* An inspection tag: a punched hole, then the label. */}
            <rect x={x} y={y - 15} width={w} height={30} rx={4} fill="var(--color-ink)" />
            {on ? (
              <rect x={x - 3} y={y - 18} width={w + 6} height={36} rx={6} fill="none" stroke="var(--color-ink)" strokeWidth={1.5} />
            ) : null}
            <circle cx={x + 10} cy={y} r={3} fill="var(--color-tag)" />
            <text x={x + 20} y={y} dominantBaseline="central" fontSize={L.font} fill="var(--color-tag)">
              {c.label}
            </text>
          </g>
        );
      })}

      {mapNodes.map((n) => {
        const p = drift(L.nodes[n.id]);
        const end = L.nodes[n.id].anchor === "end";
        const tw = textWidth(n.label, L.font);
        const lit = nodeLit(n.id);
        return (
          <a
            key={n.id}
            href={n.href}
            data-node={n.id}
            data-lit={lit ? "" : undefined}
            aria-label={`${n.label}: ${n.concepts.map(label).join(", ")}`}
            className={`map-node transition-opacity duration-200 ${dim(lit)}`}
            onPointerEnter={() => setHoverNode(n.id)}
            onPointerLeave={() => setHoverNode(null)}
            onFocus={() => setHoverNode(n.id)}
            onBlur={() => setHoverNode(null)}
          >
            {/* Invisible hit area: the square, the label and 44 units of height. */}
            <rect
              x={end ? p.x - tw - 22 : p.x - 8}
              y={p.y - 22}
              width={tw + 30}
              height={44}
              fill="transparent"
            />
            <rect
              x={p.x - 5}
              y={p.y - 5}
              width={10}
              height={10}
              rx={1.5}
              fill={hasRow.has(n.id) ? "var(--color-ink)" : "var(--color-tag)"}
              stroke="var(--color-ink)"
              strokeWidth={1.5}
            />
            <text
              x={end ? p.x - 14 : p.x + 14}
              y={p.y}
              textAnchor={end ? "end" : "start"}
              dominantBaseline="central"
              fontSize={L.font}
              fill="var(--color-ink)"
              className="map-label"
            >
              {n.label}
            </text>
          </a>
        );
      })}
    </svg>
  );
}

function label(id: ConceptId) {
  return concepts.find((c) => c.id === id)!.label;
}
