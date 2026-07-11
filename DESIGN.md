# Design

## Visual Theme

Editorial monograph. Paper and ink, one deliberate accent reserved for live data only (no brand accent color). Quiet, print-like, restrained.

## Color

- `--color-paper: #FAFAF8` — page background
- `--color-ink: #1A1A1A` — primary text
- `--color-ink-muted: #55524C` — secondary text, captions, metadata
- `--color-hairline: #E4E2DC` — borders, dividers, underlines
- Chromatic exceptions (the only color on the site): GitHub contribution-graph greens (`#EFEDE7` → `#216E39`, 5 steps) and one `#40C463` footer status dot.
- No accent color exists otherwise. Links underline in ink; emphasis is italic, never colored.

## Typography

- Display + body: Charter (`--font-serif`, self-hosted via `next/font/local`, vendored Butterick webfonts). Body set at 18px / 1.6.
- Data layer only: Iosevka (`--font-data`, subset to ~64KB/weight) for the IST clock, dates, stack lists, metrics, status line. Never decorative, never uppercase-tracked.
- Cap at 2 families by design; no third typeface.
- Hero h1 clamps `2rem`–`3rem` (well under the 6rem ceiling); case-study h1 clamps to 2.75rem max, deliberately below the hero so the thesis stays the largest text on the site.

## Layout

- Home: single centered column, `--container-column: 42.5rem` (680px).
- Case studies: wider shell, `--container-content: 68.75rem` (1100px), with Tufte-style margin notes floating into the right margin at `lg:`.
- Section rhythm via `border-t border-hairline` + vertical padding, not cards.
- Work cards: framed screenshot (hairline border, soft shadow, consistent radius) + name + one-line dek + one Iosevka data line. Whole card is the link.

## Motion

- One shared curve: `--ease-out-strong: cubic-bezier(0.23, 1, 0.32, 1)`.
- Hero: staggered rise-in on load (opacity + 10px translateY, 500ms, 80ms stagger across byline/thesis/links).
- Home sections: one-time scroll reveal via IntersectionObserver (`.reveal` / `[data-visible]`), fade + 12px translateY, 500ms.
- Contribution graph: cells sweep in left to right, 8ms stagger per week column, 300ms each.
- Work-card covers: 3px lift + soft shadow on hover, gated to `(hover: hover) and (pointer: fine)`.
- Case-study reading surface: fully static, no animation.
- All motion has an explicit `prefers-reduced-motion: reduce` fallback that snaps to the resting state.

## Components

- `Section` — title + hairline top border + vertical rhythm; no card wrapper, no numbering.
- `FramedImage` — the one visual frame used for every screenshot/scan (hairline border, radius, soft shadow, italic caption).
- `MarginNote` — inline bordered aside on mobile, true Tufte sidenote (float + clear) at `lg:` in case studies.
- `Metric` / `MetricRow` — static Iosevka figures with an optional `before → after` arrow, no counting animation.
- `Contributions` — real GitHub contribution calendar rendered as SVG from a committed JSON snapshot.
- `ISTClock` — live Iosevka clock in the footer, client-rendered post-mount to avoid hydration mismatch.

## Constraints carried from PRODUCT.md

No accent color outside live data. No decorative mono kickers or numbered sections. No card grids as a default layout move. Every screenshot in the identical frame. Light mode only.
