# Design (v4, 2026-12-16)

## Visual Theme

METR's homepage structure: a deep green band at the top, then white cards and numbered figures on a near-white page. The art direction is the field's own (Anthropic's research collages): a black-and-white archival photo fused with one flat colour print or a diagram, one idea per image. Results first. Colour means something.

## Color

| Token | Value | Use | Contrast |
|---|---|---|---|
| paper | `#F6F7F5` | page | ink 16.8:1 |
| band | `#13382B` | hero and footer bands, cards without a collage, active filter | |
| on-band / on-band-muted | `#F1F5F1` / `#B9CCBF` | text on band | 11.7:1 / 7.7:1 |
| ink | `#14161F` | text | |
| ink-muted | `#545A6C` | secondary text | 6.4:1 on paper, 6.9:1 on white |
| hairline | `#D5D9E4` | rules, pill borders | |
| cobalt | `#2B3BFF` | checked, result, tuned model | 6.2:1 |
| red | `#E0302A` | hostile marks, outlines, large text | 4.5:1 on white |
| red-ink | `#B91C1C` | red small text and white-on-red fills | 6.5:1 |

Favicon: the collage style at tab size, an eye seen through a loupe on cobalt (agy, source in images/favicon/, untracked); app/favicon.ico, icon.png and apple-icon.png. Contribution graph: cool grey ramp ending in ink. The footer is a second green band (METR's bookend): "Get in touch", the email as the one action, CV and profiles, Mumbai time.

## Typography

- Archivo (variable, self-hosted, OFL): headings at weight 500, body 17px.
- Iosevka: numbers, dates, data lines, topic lines, figure captions. Never decorative.
- Hero h1 clamps 2.4rem to 3.5rem and keeps "a person" together.

## Layout

- `--container-content` 68.75rem. Hero band: headline, subline and CV (6/12) beside the hero collage (6/12).
- Featured work: heading, topic pills, then a 3-column card grid (2 at sm, 1 on phones). Every card leads with its collage; work without one leads with its measured figure on the band green.
- Measured results: Fig. 1 (7/12, two rows) beside Fig. 2 and Fig. 3 (5/12), each a white panel with a numbered caption naming its source.
- Later sections: heading in the left third, content in a 68ch measure.

## Components

- `Hero` with `TiltImage` (pointer tilt up to 5deg, scroll drift up to 60px).
- `Featured`: pills are buttons with `aria-pressed`; the grid is a `<ul>`; filtering runs in a View Transition.
- `Figures`: `BarsChart` (+ `InjectionStream`), `UnitsGrid`, `DurationBars`; pure, `progress` 0..1, default 1.
- `OpenSource`: git graph whose branches draw into main. `Recognition`: badges with Credly verify links.

## Motion

- One curve: `--ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1)`.
- Hero collage: tilts toward a fine pointer; drifts slower than the page on scroll.
- Featured: topic change morphs the grid (380ms View Transition); card lifts 3px and its image zooms 4% on hover.
- Figures: each chart's progress = the figure's travel from 95% to 55% of the viewport. Injection line dissolves into particles between 0.45 and 0.85.
- REANA branches: stroke-dashoffset with scroll, staggered. Contribution graph sweeps once. Recognition and About stagger in.
- Reduced motion: no tilt, drift, morph, zoom or scrub; every element shows its final state.
