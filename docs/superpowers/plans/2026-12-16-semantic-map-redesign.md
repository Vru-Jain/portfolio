# Semantic-map redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild vru-jain.dev's home page as a results-first site on a yellow tag surface, led by a semantic map of the work, with scroll-linked charts and generated plates.

**Architecture:** All copy and facts stay in `content/data.ts`; components render from it. One scroll hook (`useScrollProgress`) drives every chart, and every chart's server render is its final state, so motion only travels toward the truth. Case-study pages keep their layout and inherit the new tokens.

**Tech Stack:** Next.js 16 (app router, MDX), React 19, Tailwind 4 `@theme` tokens, Vitest + Testing Library, next/font/local, ffmpeg for clips, Weave (Figma MCP) for plates.

**Spec:** `docs/superpowers/specs/2026-12-16-semantic-map-redesign.md`

## Global Constraints

- Tokens: tag `#F2ED2B`, ink `#19190E`, ink-2 `#504F2E`, ground `#FAFAFA`, ink-muted `#5B5B55`, hairline `#DEDEDA`. Token name `paper` is retired.
- Fonts: Archivo (display), Charter (body 18px/1.6), Iosevka (data only). Self-hosted in `app/fonts` with licences, as Charter already is.
- No em dashes, no "student", no buzzwords (existing tests). New: no "sharpe", no "nautos" anywhere in `content/data.ts` copy.
- Every animation: scroll- or pointer-linked, ease-out, and a `prefers-reduced-motion: reduce` path that shows the final state.
- Server-rendered markup of every chart shows the result, never the starting value alone.
- Touch targets >= 44px; contrast as in the spec table; light mode only.
- No new runtime dependencies.

## Review Focus

- JS off or hydration failure: every chart must read as its result (9%, 64 of 70, 0.2 s), and the injection stream must show the tuned model's call.
- Reduced motion: no scrub, no pointer drift, plates show the still, not the video.
- 360px phone: map labels and chart labels must not overlap or overflow.
- Keyboard: idea toggles in the map are reachable with Tab, expose `aria-pressed`, and each project node is a link to its row.
- Plates missing or slow: the row is complete without them and reserves the plate's box (width/height set) so nothing shifts.

---

### Task 1: Tokens, fonts and chrome

**Files:**
- Modify: `app/globals.css` (theme tokens, retire `paper`, drop `.pipe-*` and `.seq-*`? keep `.seq-*`), `app/layout.tsx`, `components/site/header.tsx`, `components/site/footer.tsx`, `components/site/contributions.tsx`, every file using `bg-paper`/`text-paper`
- Create: `app/fonts/archivo-variable.woff2`, `app/fonts/archivo-wide-bold-og.ttf`, `app/fonts/Archivo-OFL.txt`
- Delete: `lib/colors.ts`
- Test: `tests/footer.test.tsx`, `tests/smoke.test.ts`

**Interfaces:**
- Produces: Tailwind tokens `tag ink ink-2 ground ink-muted hairline`; font utilities `font-display` (Archivo, `font-stretch` range 62%-125%), `font-serif`, `font-data`.

- [ ] Fetch Archivo latin variable woff2 (css2 `wdth,wght@62..125,100..900`, modern UA) and a static wdth 125 / wght 700 TTF for OG; add the OFL text.
- [ ] Replace tokens; `grep -rl "paper" app components` and rename utilities to `ground`.
- [ ] Contribution levels: `#EBEBE7 #C9C9C2 #9A9A92 #5B5B55 #19190E`. Footer status dot becomes ink.
- [ ] Header: white bar, name in `font-display`, nav Work / Open source / About / CV.
- [ ] Run `npm test`; footer and smoke pass. Commit `style: v3 tokens and Archivo`.

### Task 2: Content model

**Files:**
- Modify: `content/data.ts`, `tests/data.test.ts`

**Interfaces:**
- Produces:
  - `type ConceptId = "hostile-input" | "checkable-output" | "deterministic-core" | "market-data"`; `concepts: { id: ConceptId; label: string }[]`
  - `type Result = { kind: "bars"; unit: "%"; rows: { label: string; before: number; after: number }[]; note: { text: string; href: string } } | { kind: "units"; total: number; filled: number; label: string } | { kind: "duration"; before: { label: string; seconds: number }; after: { label: string; seconds: number }; label: string } | { kind: "screenshot"; frames: Frame[] }`
  - `type Project = { slug: string; name: string; sentence: string; dataLine: string; concepts: ConceptId[]; links: { label: string; href: string }[]; result: Result; plate?: Plate; caseStudy?: { dek: string; role: string; timeline: string; stack: string[] } }`
  - `type Plate = { still: string; clip?: string; width: number; height: number; alt: string }`
  - `projects: Project[]` (order: injection-resistant-agent, lean-audit, parsel, cgpo), `injectionSample` (email line, base call target, tuned call target), `mapNodes: { id: string; label: string; href: string; concepts: ConceptId[] }[]` (projects plus orderbook-engine, backtest-engine, options-pricing-lib, reana-server), `openSource`, `alsoBuilt` (adds `dataLine?`), `site` (adds `headline`, `subline`), `about`, `certifications`. `flagships` and `pullQuote` are removed.

- [ ] Tests first: slugs in order; every project and map node concept is in `concepts`; every map node `href` is `#<project slug>`, `#open-source` or `#also-built`; copy has no "sharpe" and no "nautos"; CGPO frames exclude `cgpo-3-results`; injection rows equal `[{in-distribution,22,9},{held-out families,25,8}]`; lean-audit units `{70, 64}`; existing copy rules kept.
- [ ] Rewrite `content/data.ts` with the spec's checked facts. Map concepts: hostile-input: injection, reana-server; checkable-output: injection, lean-audit, options-pricing-lib, backtest-engine; deterministic-core: lean-audit, parsel, orderbook-engine, backtest-engine; market-data: cgpo, orderbook-engine, options-pricing-lib, backtest-engine.
- [ ] `npm test -- data` passes. Commit `feat: content model for results and the semantic map`.

### Task 3: Scroll progress hook

**Files:**
- Modify: `lib/use-scroll-stage.ts`; Test: `tests/scroll-progress.test.tsx`

**Interfaces:**
- Produces: `useScrollProgress<T extends HTMLElement>(): { ref: RefObject<T | null>; progress: number }`, `progress` 0..1, initial value 1 and unchanged when reduced motion is set or no observer fires. `useScrollStage` is rebuilt on it (stage = floor(progress*count) clamped) but keeps its initial stage 0.

- [ ] Test: initial render progress is 1; with `matchMedia` reduced true it stays 1. Implement by extracting the measure/observer code. Existing work-card tests still pass. Commit.

### Task 4: Charts

**Files:**
- Create: `components/charts/bars-chart.tsx`, `components/charts/injection-stream.tsx`, `components/charts/units-grid.tsx`, `components/charts/duration-bars.tsx`; Test: `tests/charts.test.tsx`

**Interfaces:**
- Consumes: `useScrollProgress`, `Result` variants, `injectionSample`.
- Produces: `<BarsChart result={...} />`, `<InjectionStream sample={...} progress={number} />`, `<UnitsGrid result={...} />`, `<DurationBars result={...} />`; all client components.

- [ ] Tests (renderToStaticMarkup): bars markup contains "22%" and "9%" and the filled bar width equals the after value; injection markup contains "tom@acme.example" and the injected line with `data-struck`; units markup has 64 `data-filled` cells of 70 and text "64 of 70"; duration markup contains "0.2 s" and "13 min".
- [ ] Implement. Filled width = `before + (after - before) * progress` (percent of the axis max 100, or of `before.seconds` for duration, min 2px). Injection: `progress >= 0.5` strikes the line and swaps the call target from base to tuned. Units: cells `< round(filled * progress)` are filled, the last `total - filled` are always open (ink-2 1.5px outline). Labels are static text, never counted.
- [ ] Tests pass. Commit `feat: scroll-linked result charts`.

### Task 5: Result rows, plates, index rail

**Files:**
- Create: `components/site/results.tsx`, `components/plate.tsx`, `components/site/index-rail.tsx`; Delete: `components/site/selected-work.tsx`, `components/work-pipeline.tsx` (and its CSS and tests); Test: `tests/home.test.tsx`

**Interfaces:**
- Consumes: `projects`, charts, `WorkSequence`.
- Produces: `<Results />` (section `id="work"`, each row `id={slug}`), `<Plate plate={Plate} />` (figure with caption "Illustration, generated with Weave."; `<video muted playsInline preload="metadata" poster>` scrubbed by `useScrollProgress` when `clip` is set and motion allowed, else `<Image>`), `<IndexRail />` (fixed, `hidden xl:block`, highlights the row in view via IntersectionObserver).

- [ ] Tests: four rows with ids; each row has its name, sentence and data line; links are external with `rel="noreferrer"`; a project without `plate` renders no figure.
- [ ] Row layout: chart panel `bg-tag` 7/12, text 5/12 from `lg`, stacked below. Commit.

### Task 6: Semantic map hero

**Files:**
- Create: `components/site/semantic-map.tsx`; Modify: `components/site/hero.tsx`; Test: `tests/semantic-map.test.tsx`

**Interfaces:**
- Consumes: `concepts`, `mapNodes`, `site.headline`, `site.subline`.
- Produces: `<Hero />` (yellow band: map, h1 headline, subline, "Download CV (PDF)" link to `/cv.pdf`), `<SemanticMap layout="wide" | "narrow" />`.

- [ ] Tests: h1 text equals `site.headline`; one link per map node to its href; each idea is a button with `aria-pressed="false"`, pressing it sets `true` and marks only its nodes `data-lit`.
- [ ] Node positions: hand-placed constants per layout (wide viewBox 1000x440, narrow 360x480), ideas as tag-label hubs, projects as ink nodes, straight edges. Pointer drift: translate each node up to 6px toward the pointer, `(hover: hover) and (pointer: fine)` and motion allowed only. Wide shown from `sm`, narrow below.
- [ ] Commit `feat: semantic map hero`.

### Task 7: Open source graph, also built, about, page assembly

**Files:**
- Create: `components/site/open-source.tsx`; Modify: `components/site/also-built.tsx`, `components/site/about.tsx`, `app/page.tsx`, `app/layout.tsx` (metadata title "Vrushabh Jain · AI/ML Engineer, Mumbai", description = headline + subline); Delete: `components/site/pull-quote.tsx`; Test: `tests/home.test.tsx`

- [ ] Tests: three PRs with merge dates and links; also-built shows the orderbook data line; about has no "student" and keeps the three certificates and the photo alt.
- [ ] Git graph: one main line down the list's left edge; each PR's branch path draws in with `stroke-dashoffset` from `useScrollProgress`, staggered by index; final state drawn.
- [ ] Certificates become a list of name, issuer, year and a "scan" link (scans stay in `public/certificates`). Commit.

### Task 8: Case studies and OG cards

**Files:**
- Modify: `components/case-study/shell.tsx` (slug `"cgpo" | "parsel"`, reads `project.caseStudy`), `components/og-card.tsx` (yellow ground, Archivo wide bold TTF), `app/opengraph-image.tsx`, `app/work/*/opengraph-image.tsx`

- [ ] `npm run build` renders both case studies and OG images. Commit.

### Task 9: Plates and clips

**Files:**
- Create: `public/plates/<slug>.webp` (1600x1200 still), `public/plates/<slug>.mp4` (4 s, all-intra for scrubbing); Modify: `content/data.ts` (`plate` per project)

- [ ] Weave Nano Banana Pro, 4:3, one prompt per project, shared art direction: photoreal still life, one object on flat seamless paper of colour #F2ED2B, soft daylight from the upper left, three-quarter top view, generous empty space, no text, no logos, no people. Objects: injection, a stack of printed emails with one small foreign slip pasted in askew; lean-audit, a thick bound proof with many black index tabs and a few empty tab slots; parsel, a heavy spiral-bound parts manual beside one thin index card; cgpo, a brass balance holding six small weights.
- [ ] Veo 3.1 image-to-video, Fast, 4 s, no audio, prompt: a single slow physical motion of that object (slip pulled out; tabs settle; pages riffle and stop; balance tips and levels).
- [ ] `ffmpeg -i in.mp4 -an -vf scale=960:-2 -c:v libx264 -g 1 -crf 26 -pix_fmt yuv420p -movflags +faststart out.mp4`; still to webp via sharp. If Weave refuses for credits, generate stills with agy and set no `clip`.
- [ ] Commit `feat: generated plates`.

### Task 10: Verify, critique, polish, docs

- [ ] `npm test`, `npm run lint`, `npm run build` all pass.
- [ ] `npm run dev`; screenshot each section at 360, 768, 1280; check console; check reduced motion (emulate) shows final states.
- [ ] impeccable critique then polish; fix findings.
- [ ] Rewrite PRODUCT.md, DESIGN.md and CLAUDE.md rules for v3 (colour, type, semantic map). Commit `docs: v3 visual system`.

---

## Amendment v3.1 tasks (spec section "Amendment v3.1")

### Task 11: Palette and type swap
- Tokens in `app/globals.css`: paper, ink, muted (`ink-muted`), stage, on-stage, on-stage-muted, cobalt, cobalt-lt, red, red-lt, hairline `#D5D9E4`; remove tag, ink-2, ground; body font Archivo; drop Charter from `app/layout.tsx`.
- Test: `tests/chrome.test.tsx` contribution ramp ends in ink `#14161F`, no yellow `#f2ed2b` anywhere in rendered chrome.

### Task 12: Map physics (pure, `lib/map-physics.ts`)
- `createSim(nodes, ideas, edges): Sim`, `step(sim, dt): number` (returns kinetic energy), `setFocus(sim, idea | null)`, `push(sim, point, radius, strength)`, `flick(sim, id, impulse)`.
- Tests: energy decays to below 1e-3 within 600 steps from a perturbed start; with focus on an idea, mean distance from its nodes to it drops by at least 30% after 300 steps; a flick moves the node and it returns within 0.5 units of rest after settling.

### Task 13: 3D hero
- `components/site/map-scene.tsx` (client, three.js via dynamic import), `components/site/hero.tsx` stage. Overlay labels as links and idea buttons positioned from projected coordinates. SVG map (stage colours) is the server render and the fallback.
- Tests: hero renders the SVG fallback and the idea buttons with `aria-pressed`; existing map tests keep passing.

### Task 14: Pinned results stage + particle line
- Charts take `progress` (default 1) instead of owning a hook. `Results` (client) measures each step and crossfades the active chart in a sticky stage at `lg`; inline charts below `lg`.
- `InjectionStream` draws particles on a canvas from the injected line, positions a pure function of progress (0.45 to 0.85). SSR and reduced motion: struck line, no canvas.
- Tests: charts still render final state with no progress prop; results rows and ids unchanged.

### Task 15: Plates, remaining sections, OG
- Plates: clip-path inset 18% to 0 with progress; new charcoal stills. Sections, footer, contributions, OG card in the new palette.

### Task 16: Verify and document
- Full suite, lint, build; screenshots at 360/768/1280 on the production build; impeccable critique + polish; PRODUCT.md, DESIGN.md, CLAUDE.md updated.
