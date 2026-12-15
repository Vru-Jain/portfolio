"use client";

import { useState } from "react";
import { concepts, mapNodes, projects, type ConceptId } from "@/content/data";

type Pt = { x: number; y: number };
export type Layout = {
  w: number;
  h: number;
  font: number;
  /** Hub anchor: the tag's left edge, vertical centre. */
  ideas: Record<ConceptId, Pt>;
  nodes: Record<string, Pt & { anchor?: "end" }>;
};

/**
 * Each idea's colour, from the v3.1 semantic palette: red is hostile, cobalt
 * is checked; the two neutral ideas stay neutral. `stage` is the tone used on
 * the dark stage, where the base colours fall below 3:1.
 */
export const IDEA_COLOR: Record<ConceptId, { base: string; stage: string }> = {
  "hostile-input": { base: "#E0302A", stage: "#FF6B5E" },
  "checkable-output": { base: "#2B3BFF", stage: "#8A93FF" },
  "deterministic-core": { base: "#E9EBF3", stage: "#E9EBF3" },
  "market-data": { base: "#545A6C", stage: "#9CA2B6" },
};

// Hand-placed, not force-directed: a layout that moved between visits would
// break the reader's sense of place. The 3D scene rests on the same points.
export const LAYOUTS: Record<"wide" | "narrow", Layout> = {
  wide: {
    w: 760,
    h: 380,
    font: 13,
    ideas: {
      "hostile-input": { x: 20, y: 120 },
      "checkable-output": { x: 300, y: 40 },
      "deterministic-core": { x: 250, y: 260 },
      "market-data": { x: 560, y: 170 },
    },
    nodes: {
      "injection-resistant-agent": { x: 150, y: 80 },
      reana: { x: 60, y: 220 },
      "lean-audit": { x: 330, y: 150 },
      "options-pricing-lib": { x: 720, y: 72, anchor: "end" },
      "backtest-engine": { x: 560, y: 300 },
      parsel: { x: 120, y: 330 },
      "orderbook-engine": { x: 400, y: 352 },
      cgpo: { x: 740, y: 296, anchor: "end" },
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

/** Iosevka's advance is half an em; tags get padding for the punched hole. */
export const textWidth = (s: string, font: number) => s.length * font * 0.5;
export const tagWidth = (s: string, font: number) => textWidth(s, font) + 30;
export const hasRow = new Set<string>(projects.map((p) => p.slug));
export const label = (id: ConceptId) => concepts.find((c) => c.id === id)!.label;

/**
 * The map as SVG: the server render, the phone layout, and the fallback when
 * WebGL or motion is unavailable. Which idea is in focus is owned by the
 * hero's control row; hovering a node previews its own ideas.
 */
export function SemanticMap({ layout, focus }: { layout: "wide" | "narrow"; focus: ConceptId | null }) {
  const L = LAYOUTS[layout];
  const [hoverNode, setHoverNode] = useState<string | null>(null);

  const ideaX = (id: ConceptId) => (layout === "narrow" ? L.w - tagWidth(label(id), L.font) : L.ideas[id].x);
  const ideaCentre = (id: ConceptId): Pt => ({ x: ideaX(id) + tagWidth(label(id), L.font) / 2, y: L.ideas[id].y });
  const nodeConcepts = (id: string) => mapNodes.find((n) => n.id === id)!.concepts;
  const ideaLit = (c: ConceptId) => (focus ? c === focus : hoverNode ? nodeConcepts(hoverNode).includes(c) : null);
  const nodeLit = (id: string) => (focus ? nodeConcepts(id).includes(focus) : hoverNode ? id === hoverNode : null);
  const dim = (lit: boolean | null) => (lit === false ? "opacity-30" : "opacity-100");

  return (
    <svg
      viewBox={`0 0 ${L.w} ${L.h}`}
      className="semantic-map block h-auto w-full overflow-visible font-data"
      role="group"
      aria-label="Map of my work: each project is linked to the ideas it shares with the others"
    >
      <g aria-hidden="true">
        {mapNodes.flatMap((n, i) =>
          n.concepts.map((c) => {
            const p = L.nodes[n.id];
            const from = layout === "narrow" ? { x: p.x + 16 + textWidth(n.label, L.font) + 8, y: p.y } : p;
            const to = layout === "narrow" ? { x: ideaX(c), y: L.ideas[c].y } : ideaCentre(c);
            const lit = focus ? c === focus && nodeLit(n.id) : hoverNode ? n.id === hoverNode : null;
            return (
              <line
                key={`${n.id}-${c}`}
                className={`map-edge transition-opacity duration-200 ${dim(lit)}`}
                style={{ animationDelay: `${120 + i * 45}ms` }}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                pathLength={1}
                stroke={lit ? IDEA_COLOR[c].stage : "#454B5E"}
                strokeWidth={lit ? 2 : 1}
              />
            );
          }),
        )}
      </g>

      <g aria-hidden="true">
        {concepts.map((c) => {
          const w = tagWidth(c.label, L.font);
          const x = ideaX(c.id);
          const y = L.ideas[c.id].y;
          return (
            <g key={c.id} data-idea={c.id} className={`transition-opacity duration-200 ${dim(ideaLit(c.id))}`}>
              <rect
                x={x}
                y={y - 15}
                width={w}
                height={30}
                rx={4}
                fill="var(--color-stage)"
                stroke={IDEA_COLOR[c.id].stage}
                strokeWidth={focus === c.id ? 2.5 : 1.5}
              />
              <circle cx={x + 10} cy={y} r={3.5} fill={IDEA_COLOR[c.id].stage} />
              <text x={x + 20} y={y} dominantBaseline="central" fontSize={L.font} fill="var(--color-on-stage)">
                {c.label}
              </text>
            </g>
          );
        })}
      </g>

      {mapNodes.map((n) => {
        const p = L.nodes[n.id];
        const end = p.anchor === "end";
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
            <rect x={end ? p.x - tw - 22 : p.x - 8} y={p.y - 22} width={tw + 30} height={44} fill="transparent" />
            <rect
              x={p.x - 5}
              y={p.y - 5}
              width={10}
              height={10}
              rx={1.5}
              fill={hasRow.has(n.id) ? "var(--color-on-stage)" : "var(--color-stage)"}
              stroke="var(--color-on-stage)"
              strokeWidth={1.5}
            />
            <text
              x={end ? p.x - 14 : p.x + 14}
              y={p.y}
              textAnchor={end ? "end" : "start"}
              dominantBaseline="central"
              fontSize={L.font}
              fill="var(--color-on-stage)"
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
