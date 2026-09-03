# Show, Not Tell: Work Cards + Motion

**Date:** 2026-09-03
**Owner:** Vrushabh Jain (Vru-Jain)
**Status:** Approved section by section in session; implemented.
**Extends:** [2026-07-06 portfolio design](./2026-07-06-portfolio-design.md) §13 (the v2 visual system).

---

## 1. Trigger

Two of the three flagship projects rendered as text-only cards. Only CGPO had a
screenshot. The site claimed "I build AI systems that read documents" without
showing any of them running. The ask was to make the site show rather than
tell, and to add more animation.

## 2. Direction (decided)

The named references were originkit.dev and threejs.org. Both were studied
live before any design work.

**They were not adopted.** originkit.dev is a component marketplace whose
inventory is neon glow buttons, particle fields, glitter wraps and 3D globes,
all dark mode; threejs.org is dark WebGL documentation. This site is the
deliberate opposite, and §13 exists precisely because the v1 build "still reads
generic/vibecoded". Importing that kit would undo the v2 redesign and would
read as installed rather than made.

**Kept:** light paper, Charter, Iosevka strictly for data, no accent colour.
**Borrowed:** only the idea of scroll as a timeline, rebuilt in this site's own
monochrome language with no library and no video.

Motion budget goes to one system: the work cards themselves.

## 3. Card visual system

A flagship has exactly one card visual (asserted in `tests/data.test.ts`):

| Project | Visual | Source |
|---|---|---|
| NAUTOS | 3-frame sequence | `nautos.ai`, the public marketing site |
| CGPO | 3-frame sequence | `cgpo-project.vercel.app`, the live deployment |
| Parsel | drawn pipeline | no capture; see §5 |

Frames are stills, not video. The small UI text in these dashboards *is* the
evidence, and video compression softens exactly that. Stills also stay sharp,
stay light against the Lighthouse >= 95 budget, and behave identically on
mobile.

## 4. The scroll contract

`lib/use-scroll-stage.ts` maps an element's travel through the viewport onto a
discrete stage index, shared by `WorkSequence` and `WorkPipeline` so both card
types read as one system.

- Progress runs while the card centre travels from 0.72 to 0.32 of viewport
  height, clamped.
- Bound to scroll position, not a timer, so it is reversible: scrolling back up
  runs it backwards.
- The scroll listener exists only while the card is on screen, throttled to one
  read per animation frame.
- Only `opacity` and `transform` animate, so it stays on the compositor.

**Degradation, matching `components/reveal.tsx`:** stage 0 is what the server
renders and what every fallback path lands on. Frame 0 is in normal flow and
carries `data-on`; later frames stack absolutely and are held at `opacity: 0` by
CSS. No JS, failed hydration, a crawler, and `prefers-reduced-motion` all see a
real screenshot and the first caption. Under reduced motion no listener is ever
attached, so the stage cannot advance; only transitions are disabled in the
reduced-motion block, never the opacity rule, or every frame would stack at
once.

Each card carries an Iosevka line naming the state on screen. This is what makes
it read as the product working rather than a slideshow, and it is site copy, so
the voice rules apply (the existing `allCopy` test sweeps it automatically).

## 5. Asset provenance (confidentiality)

**This section is the reason Parsel has no screenshot. Do not undo it.**

- **NAUTOS** is Martech Systems' production system and runs on client vessel
  documentation. Only the public marketing site at `nautos.ai` is captured,
  never the application behind its login. `tests/data.test.ts` asserts every
  NAUTOS frame path begins `/work/nautos-`.
- **Parsel**'s local database holds real work documents: OEM service manuals
  with vendor names and internal document reference numbers. Screenshotting the
  dashboard would publish those permanently and indexably. It was ruled out.
- A fabricated manual was built and run through the real engine as an
  alternative. It extracted 5 of 22 rows, because the engine's primary
  block-reconstruction pass is tuned for real OEM manual geometry and a
  Chrome-printed PDF does not match it. Five geometries were tried across three
  distinct failure modes.
  - Raising `score_confident` in Parsel's `config.json` would have forced the
    accurate PyMuPDF `find_tables` fallback, but that tunes his tool to flatter
    a screenshot and misrepresents default behaviour. **Rejected.**
  - Even with perfect extraction, a single-document job page is visually sparse
    and would not hold its own beside the other two cards.

So Parsel's card draws the engine's real pipeline instead. Zero confidentiality
surface, and it shows how the thing thinks rather than merely that it runs.

## 6. Parsel's pipeline card

Stages mirror `engine/` and the repo README in execution order: PDF, extract,
map, fingerprint, QC, Excel. Horizontal on >= 640px, vertical below, where six
labels will not fit across a phone. Each stage draws the rail segment arriving
from the previous one, so the line fills progressively and adapts to any stage
count.

Above the rail, the document being read: rows of cells that begin few and ragged
(text blocks off a scanned page) and square up into a full, inked table as the
mapping resolves. Raggedness is deterministic from row and column indices, so
server and client render identically. The cells never reach a perfect block,
because real rows hold text of different lengths and solid bars read as a
barcode.

## 7. Certificates

They are scans of physical paper, so they settle rather than fade: each starts
fractionally rotated (`--tilt`, alternating) and squares up on reveal, staggered
by the existing reveal system. On pointer devices a hover lift surfaces that the
certificate verifies.

Continuous scroll parallax was considered and **rejected**: it is the one move
here that would be pure decoration, and decoration is what makes a section feel
effect-driven.

## 8. Files

- `content/data.ts` — `Frame`, `PipelineStage`, `sequence`, `pipeline`
- `lib/use-scroll-stage.ts` — shared scroll-to-stage mapping
- `components/work-sequence.tsx`, `components/work-pipeline.tsx`
- `components/site/selected-work.tsx`, `components/site/about.tsx`
- `app/globals.css` — `.seq-frame`, `.pipe*`, `.cert-settle`, reduced-motion resets
- `tests/data.test.ts`, `tests/work-card.test.tsx`

Captures live in the untracked `images/work/` and are built to
`public/work/<name>-{1600,800}.webp` by `npm run images`, which needed no
changes: the existing directory scan already covers them.
