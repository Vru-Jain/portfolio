# Design (v3.1, 2026-12-16)

## Visual Theme

Cool paper page with dark rounded stages for the interactive parts (Lusion's page-and-stage). Results first. Colour means something.

## Color

| Token | Value | Use | Contrast |
|---|---|---|---|
| paper | `#EEF0F6` | page | ink 15.8:1 |
| ink | `#14161F` | text, CTA | |
| ink-muted | `#545A6C` | secondary text | 6.0:1 |
| hairline | `#D5D9E4` | rules | |
| stage | `#1A1D28` | 3D map, results stage, inline charts | |
| on-stage / on-stage-muted | `#E9EBF3` / `#9CA2B6` | text on stage | 14.1:1 / 6.6:1 |
| cobalt / cobalt-lt | `#2B3BFF` / `#8A93FF` | checked, result, tuned model (lt on stage) | 5.8:1 / 6.2:1 |
| red / red-lt | `#E0302A` / `#FF6B5E` | hostile, base model, failed (lt on stage) | 4.0:1 large only / 6.0:1 |

Contribution graph: cool grey ramp ending in ink. Footer status dot: cobalt.

## Typography

- Archivo (variable, self-hosted, OFL): headings wide (`font-stretch` 112-118%), body at normal width, 17px.
- Iosevka: numbers, dates, data lines, chart labels. Never decorative.
- Hero h1 clamps 2.4rem to 4.6rem, breaks before "a person".

## Layout

- `--container-content` 68.75rem. Hero: full-width headline, then subline + CV (4/12) beside the map stage (8/12) with the idea buttons under it.
- Results at lg: sticky stage (7/12) crossfading between charts, project text steps (5/12, min 88vh each). Below lg: chart inline above each project's text.
- Later sections: heading in the left third, content in a 68ch measure.

## Components

- `SemanticMap` (SVG, server render and fallback) and `MapScene` (three.js, physics from `lib/map-physics.ts`). Shared layout and `IDEA_COLOR` in semantic-map.tsx.
- Charts: `BarsChart` (+ `InjectionStream`), `UnitsGrid`, `DurationBars`; pure, `progress` 0..1, default 1.
- `Plate`: AI-generated still, aperture reveal, captioned.
- `OpenSource`: git graph whose branches draw into main.

## Motion

- One curve: `--ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1)`.
- Map: assembles on load from scattered depth; pointer pushes by speed; click flicks a project or toggles an idea; focus gathers an idea's work to 55% of home distance. Loop sleeps at rest and off screen.
- Results: chart progress = the step's travel from 90% to 50% of the viewport; stage crossfade out 150ms, in 500ms after 150ms.
- Injection line: particles sampled from the glyphs, scrubbed between progress 0.45 and 0.85.
- Plates: clip-path inset 18% to 0 with scroll. REANA branches: stroke-dashoffset with scroll, staggered.
- Reduced motion: no 3D, no scrub; every element shows its final state.
