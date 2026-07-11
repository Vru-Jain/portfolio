# v2 Redesign Implementation Plan — "Monograph in a ruixen frame"

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the site's visual system per spec §13 (`docs/superpowers/specs/2026-07-06-portfolio-design.md`): Charter + Iosevka type, no accent color, single 680px home column, framed work cards, real contribution graph, certificates as visual content, colophon footer, Tufte sidenotes, near-zero motion.

**Architecture:** Same Next.js App Router codebase — this is a reskin plus targeted restructures, not a rewrite. `content/data.ts` stays the single content source. The entire `components/fx` animation kit is deleted; fonts move to committed `next/font/local` files; the only new build inputs are a committed GitHub-contributions snapshot and certificate image derivatives.

**Tech Stack (delta):** `next/font/local` with vendored Charter (Butterick webfonts, verified: `https://practicaltypography.com/fonts/Charter%20210112.zip` contains 4 woff2 + permissive license) and Iosevka (`@fontsource/iosevka` devDep, ~1MB/weight, subset to ~tens of KB via `subset-font` devDep). `pdf-to-img` devDep (pure JS, pdfjs-dist only) rasterizes the Yale PDF. Contributions from `https://github-contributions-api.jogruber.de/v4/Vru-Jain?y=last` (verified working, no auth, returns `{total:{lastYear},contributions:[{date,count,level}]}`). `motion` and `@fontsource/fraunces` are uninstalled by the end.

## Global Constraints

Copied from spec §13 + carried-over §8 — every task's requirements implicitly include these:

- **Colors exactly:** paper `#FAFAF8`, ink `#1A1A1A`, muted `#55524C`, hairline `#E4E2DC`. **No accent color.** The only chromatic elements on the whole site: contribution-graph greens and the footer status dot. Links underline in ink; emphasis is italic, never colored.
- **Type:** Charter for everything (name, headings, body, links, buttons). Iosevka **strictly for data** (IST clock, dates, stack lists, metrics, status line) — never decorative: no uppercase tracked kickers, no mono section labels anywhere. Body 18px / 1.6 / 65ch.
- **Banned (new, on top of §8):** Fraunces / Inter / Geist Mono; mono `01 02 03` numbered sections; floating docks; cursor-chasing previews; accent-colored links; sticky-footer reveals.
- **Motion:** hover underline/color transitions and focus styles ONLY. Nothing animates on load or scroll. Stillness is the signature.
- **Layout:** home = single centered column `680px`; case studies keep the `1100px` shell.
- **Copy:** the word "student" must never appear (tested); no fake metrics; real data over decoration.
- **Imagery:** every screenshot/scan in the identical frame — same radius, hairline border, subtle shadow.
- **Repo hygiene:** `/images` and `/Certificates` originals stay untracked; only derivatives in `public/` are committed. Font files ARE committed (with their licenses).
- **Performance/A11y:** Lighthouse ≥ 95 all categories; WCAG AA; full keyboard nav.

## Baseline & superseded work

Working tree at plan time contains uncommitted work from the 2026-07-08 dock session. Disposition (Task 1):

- **Kept and committed:** `content/data.ts` changes — the `cover` field (v2 work cards need covers anyway) and the removal of Sana & Co / Mahalaxmi Jewellers + the "shops near me" bio line (content decision, unrelated to the dock).
- **Discarded (spec §13.4 explicitly supersedes them):** modifications to `app/layout.tsx`, `components/fx/text-effect.tsx`, `components/site/header.tsx`, `components/site/hero.tsx`, `components/site/selected-work.tsx`; untracked `components/fx/dock.tsx`, `components/fx/hover-peek.tsx`, `components/site/dock-nav.tsx`, `tests/dock.test.tsx`.

Decisions recorded during planning (2026-07-10):

- **PullQuote stays** — spec §6.1 personality touch, not superseded by §13; restyled to Charter italic in Task 4.
- **Contribution snapshot is committed JSON** refreshed via `npm run contributions`, not fetched inside `next build` — deterministic builds, no flaky network dependency on Vercel. Satisfies §13.3 "fetched/snapshotted at build".
- **Home section order:** Hero → Selected Work → Contributions → Also Built → PullQuote → About → colophon (follows §13.3's listing; PullQuote bridges into About).
- **Case-study metadata** (role/timeline/stack/links) moves from the sticky right sidebar into an Iosevka line under the case-study header — frees the right margin for true Tufte sidenotes without float/sticky collisions. `components/case-study/sidebar.tsx` is deleted.

## Non-goals

- GitHub profile curation, LinkedIn Featured (spec §10 — separate).
- Dark mode, custom domain, contact form, "pronounce my name" (rejected 2026-07-10), table-of-contents leader-dots cards (dropped 2026-07-10).
- New case-study copy — MDX content is untouched except where component APIs require it (they don't; `MarginNote`/`Metric`/`MetricRow`/`FramedImage` keep their names and props).

## User-input gates (none block the build)

1. **NAUTOS + Parsel screenshots** for the framed work cards (NAUTOS IP is cleared per spec §4). When delivered: drop into `images/work/`, run `npm run images`, add `cover: { src, width, height }` to each flagship in `content/data.ts` using the dimensions the script prints.
2. **Verification URLs** for the Microsoft and Blue Prism certificates (LinkedIn cert URLs). Until then those two framed scans render unlinked.
3. Outstanding from v1 (unchanged): education line, NAUTOS stack list, `public/cv.pdf`.

## File structure (delta)

```
app/fonts/                        NEW — committed font files + licenses
  charter_regular.woff2  charter_italic.woff2  charter_bold.woff2  charter_bold_italic.woff2
  charter-regular-og.ttf          (satori can't read woff2 — OG use only)
  charter-license.txt  iosevka-400.woff2  iosevka-500.woff2  iosevka-license.txt
scripts/subset-iosevka.mjs        NEW — one-time subsetter (output committed)
scripts/contributions.mjs         NEW — snapshot GitHub contributions
content/contributions.json        NEW — committed snapshot
components/site/contributions.tsx NEW — SVG calendar
components/fx/                    DELETED entirely (Task 9)
components/site/dock-nav.tsx      DELETED (Task 1)
components/case-study/sidebar.tsx DELETED (Task 8)
tests/dock.test.tsx tests/fx.test.tsx DELETED (Tasks 1, 9)
public/certificates/              NEW — generated webp derivatives (committed)
```

---

### Task 1: Baseline reset — keep the content decision, discard superseded dock work

**Files:**
- Commit: `content/data.ts` (as-is from working tree)
- Revert: `app/layout.tsx`, `components/fx/text-effect.tsx`, `components/site/header.tsx`, `components/site/hero.tsx`, `components/site/selected-work.tsx`
- Delete: `components/fx/dock.tsx`, `components/fx/hover-peek.tsx`, `components/site/dock-nav.tsx`, `tests/dock.test.tsx`

**Interfaces:**
- Consumes: nothing.
- Produces: a clean tree at v1-committed state plus the data.ts content decision. All later tasks assume this baseline.

This discards uncommitted work — authorized by spec §13.4: "components/fx emptied … incl. uncommitted dock work — superseded."

- [ ] **Step 1: Confirm the tree matches the expected state**

Run: `git status --short`
Expected exactly: ` M` on the 6 files above (incl. `content/data.ts`), `??` on the 4 delete-targets. Anything else: STOP and investigate before discarding.

- [ ] **Step 2: Commit the content decision**

```powershell
git add content/data.ts
git commit -m @'
content: drop unlinked local-business entries; add cover field

Sana & Co and Mahalaxmi Jewellers had no public links to point at, so
the Also Built entries and the "shops near me" bio line came out
(decided in the 2026-07-08 session). The cover field carries the
work-card screenshot path; v2 framed cards use it.
'@
```

- [ ] **Step 3: Discard superseded modifications and files**

```powershell
git checkout -- app/layout.tsx components/fx/text-effect.tsx components/site/header.tsx components/site/hero.tsx components/site/selected-work.tsx
Remove-Item components/fx/dock.tsx, components/fx/hover-peek.tsx, components/site/dock-nav.tsx, tests/dock.test.tsx -Confirm:$false
```

- [ ] **Step 4: Verify green baseline**

Run: `git status --short` → Expected: empty.
Run: `npm test` → Expected: all suites pass (smoke, data, fx, home, footer).
Run: `npm run build` → Expected: success.

---

### Task 2: Charter + Iosevka type system (and the OG card that depends on Fraunces)

**Files:**
- Create: `app/fonts/` (9 files — see file structure), `scripts/subset-iosevka.mjs`
- Modify: `app/layout.tsx`, `app/globals.css`, `components/og-card.tsx`, `package.json`

**Interfaces:**
- Consumes: Task 1 baseline.
- Produces: CSS vars `--font-charter`, `--font-iosevka`; Tailwind utilities `font-serif` (Charter) and `font-data` (Iosevka); **transition aliases** `--font-display`/`--font-sans` → Charter and `--font-mono` → Iosevka so every existing component switches typeface immediately without edits (aliases removed in Task 9). Body becomes 18px/1.6 Charter. `ogCard(kicker, title)` keeps its signature, now set in Charter with no navy and no uppercase tracking.

- [ ] **Step 1: Vendor Charter (source verified 2026-07-10; license is Bitstream's unrestricted grant)**

```powershell
curl.exe -sL -o "$env:TEMP\charter.zip" "https://practicaltypography.com/fonts/Charter%20210112.zip"
Expand-Archive -Force "$env:TEMP\charter.zip" "$env:TEMP\charter"
New-Item -ItemType Directory -Force app\fonts
Copy-Item "$env:TEMP\charter\Charter 210112\WOFF2 format (best for web)\Charter\charter_*.woff2" app\fonts\
Copy-Item "$env:TEMP\charter\Charter 210112\TTF format (best for Windows)\Charter\Charter Regular.ttf" app\fonts\charter-regular-og.ttf
Copy-Item "$env:TEMP\charter\Charter 210112\Charter license.txt" app\fonts\charter-license.txt
```

Expected in `app/fonts/`: 4 woff2 (~15 KB each), the TTF (~35 KB), the license. (If the URL 404s — filename is versioned — get the current link from `https://practicaltypography.com/charter.html`.)

- [ ] **Step 2: Swap font dependencies**

```powershell
npm uninstall @fontsource/fraunces
npm install -D @fontsource/iosevka subset-font
```

- [ ] **Step 3: Subset Iosevka (fontsource ships ~1 MB per weight — site uses it only for short data lines)**

`scripts/subset-iosevka.mjs`:
```js
import subsetFont from "subset-font";
import { readFile, writeFile } from "node:fs/promises";

// One-time: node scripts/subset-iosevka.mjs — output is committed.
// Character set = everything the data layer can render (clock, dates,
// stack lists, metrics, status line). Extend it and re-run if a data
// string ever shows tofu.
const GLYPHS =
  "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789" +
  " .,:;·—–-+&()[]/\\'\"’‘“”#%↗→©×°_?!@=<>~|";

for (const weight of [400, 500]) {
  const src = `node_modules/@fontsource/iosevka/files/iosevka-latin-${weight}-normal.woff2`;
  const out = `app/fonts/iosevka-${weight}.woff2`;
  const buf = await subsetFont(await readFile(src), GLYPHS, { targetFormat: "woff2" });
  await writeFile(out, buf);
  console.log(`wrote ${out} (${(buf.length / 1024).toFixed(1)} KB)`);
}
```

Run: `node scripts/subset-iosevka.mjs`
Expected: two files, each **well under 50 KB**. Then copy the license:

```powershell
Copy-Item node_modules\@fontsource\iosevka\LICENSE app\fonts\iosevka-license.txt
Get-Content app\fonts\iosevka-license.txt -TotalCount 3
```

Expected: SIL Open Font License text.

- [ ] **Step 4: Wire `next/font/local` in `app/layout.tsx`**

Replace the import and font-const block (lines 3, 12–18) — the rest of the file is untouched in this task:

```tsx
import localFont from "next/font/local";
```

```tsx
const charter = localFont({
  src: [
    { path: "./fonts/charter_regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/charter_italic.woff2", weight: "400", style: "italic" },
    { path: "./fonts/charter_bold.woff2", weight: "700", style: "normal" },
    { path: "./fonts/charter_bold_italic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-charter",
  display: "swap",
});
const iosevka = localFont({
  src: [
    { path: "./fonts/iosevka-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/iosevka-500.woff2", weight: "500", style: "normal" },
  ],
  variable: "--font-iosevka",
  display: "swap",
});
```

And the `<html>` className:

```tsx
    <html lang="en" className={`${charter.variable} ${iosevka.variable}`}>
```

- [ ] **Step 5: Retoken `app/globals.css`**

Replace the three `--font-*` lines inside `@theme` with:

```css
  --font-serif: var(--font-charter), "Bitstream Charter", Georgia, serif;
  --font-data: var(--font-iosevka), ui-monospace, monospace;

  /* Transition aliases — every pre-v2 component keeps working while it
     awaits its rewrite. Removed in the cleanup task. */
  --font-display: var(--font-serif);
  --font-sans: var(--font-serif);
  --font-mono: var(--font-data);
```

And in `body`, set the v2 measure:

```css
  font-family: var(--font-serif);
  font-size: 1.125rem; /* 18px */
  line-height: 1.6;
```

- [ ] **Step 6: Re-set the OG card in Charter — `components/og-card.tsx` (full replacement)**

```tsx
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

export async function ogCard(kicker: string, title: string) {
  // Satori cannot parse woff2; this TTF exists solely for OG rendering.
  const charter = await readFile(
    path.join(process.cwd(), "app/fonts/charter-regular-og.ttf"),
  );
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAFAF8",
          color: "#1A1A1A",
          padding: 72,
          fontFamily: "Charter",
        }}
      >
        <div style={{ fontSize: 28, color: "#55524C" }}>{kicker}</div>
        <div style={{ fontSize: 80, lineHeight: 1.1, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ height: 1, width: 160, background: "#E4E2DC" }} />
          <div style={{ fontSize: 24, color: "#55524C" }}>
            Vrushabh Jain — AI Engineer, Mumbai
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Charter", data: charter, weight: 400, style: "normal" as const }],
    },
  );
}
```

Note: no `toUpperCase()`, no `letterSpacing` — uppercase tracked kickers are banned in v2. The navy bar becomes a hairline.

- [ ] **Step 7: Verify + commit**

Run: `npm test` → Expected: all pass (nothing asserted on fonts).
Run: `npm run build` → Expected: success; OG routes compile.
Run: `npm run dev`, eyeball `/` → Expected: whole site renders in Charter, data bits in Iosevka, layout otherwise unchanged.

```powershell
git add app/fonts scripts/subset-iosevka.mjs app/layout.tsx app/globals.css components/og-card.tsx package.json package-lock.json
git commit -m @'
feat: Charter + Iosevka type system

Charter (Butterick webfonts, unrestricted Bitstream license) carries
everything; Iosevka (OFL, subset from ~1MB to tens of KB via
subset-font) is reserved strictly for data. Fraunces/Inter/Geist Mono
removed — they were the AI-default stack the v2 spec bans. OG cards
re-set in Charter, navy bar demoted to hairline. Transition aliases
keep old utilities working until the per-section rewrites land.
'@
```

---

### Task 3: Home shell — 680px column, quiet header, title-page hero

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`, `components/site/header.tsx`, `components/site/hero.tsx`, `content/data.ts`
- Test: `tests/home.test.tsx`, `tests/data.test.ts`

**Interfaces:**
- Consumes: `font-serif`/`font-data` utilities (Task 2); `site` from `content/data.ts`.
- Produces: `max-w-column` utility (680px); `site.thesisEmphasis: string` (new field — the phrase italicized inside `site.thesis`); `<Header />` = wordmark + `Work · About · CV`; `<Hero />` = byline + thesis-as-h1 + links sentence; layout renders `Footer` in normal flow (StickyFooterReveal unwired here, deleted in Task 9).

- [ ] **Step 1: Column token in `app/globals.css`** — add inside `@theme`, after `--container-content`:

```css
  --container-column: 42.5rem; /* 680px — the home measure */
```

- [ ] **Step 2: Add `thesisEmphasis` to `content/data.ts`** — in the `site` object, after `thesis`:

```ts
  /** Phrase inside `thesis` set in italic (title-page emphasis). */
  thesisEmphasis: "run in production",
```

- [ ] **Step 3: Failing test first** — append to the `describe("content integrity", ...)` block in `tests/data.test.ts`:

```ts
  it("thesis contains the emphasis phrase verbatim", () => {
    expect(site.thesis).toContain(site.thesisEmphasis);
  });
```

And replace the `describe("Hero", ...)` block in `tests/home.test.tsx` with:

```tsx
describe("Hero", () => {
  it("sets the thesis as the h1 with italic emphasis", () => {
    render(<Hero />);
    const h1 = screen.getByRole("heading", { level: 1 });
    expect(h1.textContent).toContain("run in production");
    expect(h1.querySelector("em")?.textContent).toBe("run in production");
  });

  it("renders the byline and the four links", () => {
    render(<Hero />);
    expect(
      screen.getByText(/Vrushabh Jain — AI Engineer, Mumbai/),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/Vru-Jain",
    );
    expect(screen.getByRole("link", { name: /LinkedIn/i })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/vru-jain",
    );
    expect(screen.getByRole("link", { name: /CV/i })).toHaveAttribute(
      "href",
      "/cv.pdf",
    );
    expect(screen.getByRole("link", { name: /email me/i })).toHaveAttribute(
      "href",
      "mailto:vrushabhjain2016@gmail.com",
    );
  });
});
```

Run: `npx vitest run tests/home.test.tsx` → Expected: FAIL (old Hero has no h1 emphasis / byline).

- [ ] **Step 4: `components/site/header.tsx` (full replacement)**

```tsx
import Link from "next/link";

export function Header() {
  return (
    <header className="mx-auto flex max-w-column items-baseline justify-between px-6 py-8">
      <Link href="/" className="font-bold">
        Vrushabh Jain
      </Link>
      <nav aria-label="Main" className="flex gap-6 text-sm">
        <Link
          href="/#work"
          className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          Work
        </Link>
        <Link
          href="/#about"
          className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          About
        </Link>
        <a
          href="/cv.pdf"
          className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          CV
        </a>
      </nav>
    </header>
  );
}
```

- [ ] **Step 5: `components/site/hero.tsx` (full replacement — the title-page inversion)**

```tsx
import { site } from "@/content/data";

const link =
  "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

export function Hero() {
  const [before, after] = site.thesis.split(site.thesisEmphasis);
  return (
    <section className="mx-auto max-w-column px-6 pb-20 pt-14 md:pt-20">
      <p className="text-ink-muted">
        {site.name} — {site.role}, {site.location}.
      </p>
      <h1 className="mt-6 text-[clamp(2rem,5.5vw,3rem)] font-normal leading-[1.2]">
        {before}
        <em>{site.thesisEmphasis}</em>
        {after}
      </h1>
      <p className="mt-8 text-ink-muted">
        Find me on{" "}
        <a href={site.links[0].href} target="_blank" rel="noreferrer" className={link}>
          GitHub
        </a>{" "}
        or{" "}
        <a href={site.links[1].href} target="_blank" rel="noreferrer" className={link}>
          LinkedIn
        </a>
        , read my{" "}
        <a href="/cv.pdf" className={link}>
          CV
        </a>
        , or{" "}
        <a href={`mailto:${site.email}`} className={link}>
          email me
        </a>
        .
      </p>
    </section>
  );
}
```

The thesis is the largest text on the site (case-study h1 drops below 3rem in Task 8). No load animation — the page is simply there.

- [ ] **Step 6: Layout flow — `app/layout.tsx`**

Remove the `StickyFooterReveal` import and replace the `<body>` contents with:

```tsx
      <body className="bg-paper text-ink font-serif antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Analytics />
      </body>
```

(The dark v1 Footer renders in flow until Task 7 restyles it — acceptable interim state.)

- [ ] **Step 7: Verify + commit**

Run: `npx vitest run` → Expected: all pass, including the two new/updated blocks.
Run: `npm run dev` → Expected: quiet Charter header; byline; large thesis with italic "run in production"; links sentence with real underlines; nothing moves on load.

```powershell
git add app/globals.css app/layout.tsx components/site/header.tsx components/site/hero.tsx content/data.ts tests/home.test.tsx tests/data.test.ts
git commit -m @'
feat: 680px home column, quiet header, title-page hero

The name becomes a byline; the thesis is the h1 and the largest text
on the site, with "run in production" in italic — emphasis by type,
not color. Header is wordmark + three text links, not sticky. The
sticky-footer reveal is unwired (deleted with the fx kit later).
'@
```

---

### Task 4: Unnumbered sections + compact framed work cards + quiet PullQuote/AlsoBuilt

**Files:**
- Modify: `components/section.tsx`, `components/site/selected-work.tsx`, `components/site/pull-quote.tsx`, `components/site/also-built.tsx`, `components/site/about.tsx` (call-site only), `content/data.ts`
- Test: `tests/home.test.tsx`, `tests/data.test.ts`

**Interfaces:**
- Consumes: `max-w-column`, `font-data` (Tasks 2–3); `flagships` from data.
- Produces: `Section({ title, id, children, className? })` — **`number` prop is gone**; `Flagship.cover?: { src: string; width: number; height: number }` (was `string`); `Flagship.dataLine: string` (required — the card's single Iosevka line). All three home sections read the 680px column.

- [ ] **Step 1: Data model — `content/data.ts`**

In the `Flagship` type, replace the `cover` line and add `dataLine`:

```ts
  /** Home-card screenshot (public/ path + intrinsic size); card renders without it. */
  cover?: { src: string; width: number; height: number };
  /** The card's single Iosevka data line, e.g. "22 min → 40 sec per document". */
  dataLine: string;
```

In the flagship entries:

```ts
    // nautos — after `timeline`:
    dataLine: "22 min → 40 sec per document",
```

```ts
    // cgpo — replace `cover: "/work/cgpo-landing-800.webp",` with:
    cover: { src: "/work/cgpo-landing-800.webp", width: 800, height: 500 },
    dataLine: "GNN + A2C · T4 GPU · scale-to-zero backend",
```

```ts
    // parsel — after `timeline`:
    dataLine: "13 min → 0.2 s to open a 492-page manual",
```

(cgpo cover dimensions verified 2026-07-10: the webp is exactly 800×500.)

- [ ] **Step 2: Failing tests** — append to `tests/data.test.ts`'s describe block:

```ts
  it("every flagship has a data line", () => {
    for (const f of flagships) {
      expect(f.dataLine.length).toBeGreaterThan(5);
    }
  });
```

Append to `tests/home.test.tsx`'s SelectedWork describe:

```tsx
  it("shows each flagship's data line", () => {
    render(<SelectedWork />);
    expect(screen.getByText("22 min → 40 sec per document")).toBeInTheDocument();
  });
```

Run: `npx vitest run tests/data.test.ts tests/home.test.tsx` → Expected: data FAILS on missing `dataLine` (type error surfaces at compile), home FAILS on missing text.

- [ ] **Step 3: `components/section.tsx` (full replacement — numbers and scramble gone)**

```tsx
type Props = {
  title: string;
  id: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ title, id, children, className }: Props) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-column border-t border-hairline px-6 py-16 ${className ?? ""}`}
    >
      <h2 className="mb-10 text-xl font-bold">{title}</h2>
      {children}
    </section>
  );
}
```

Update the three call sites to drop the `number` prop: `components/site/selected-work.tsx` and `components/site/also-built.tsx` are rewritten below; in `components/site/about.tsx` change only the opening tag to `<Section title="About" id="about">` (full About rewrite is Task 6).

- [ ] **Step 4: `components/site/selected-work.tsx` (full replacement — ruixen-compact, monograph-voiced)**

```tsx
import Link from "next/link";
import Image from "next/image";
import { Section } from "@/components/section";
import { flagships } from "@/content/data";

export function SelectedWork() {
  return (
    <Section title="Selected work" id="work">
      <div className="space-y-14">
        {flagships.map((f) => (
          <Link key={f.slug} href={`/work/${f.slug}`} className="group block">
            {f.cover ? (
              <span className="block overflow-hidden rounded-md border border-hairline bg-white shadow-[0_1px_3px_rgba(26,26,26,0.06)]">
                <Image
                  src={f.cover.src}
                  alt={`${f.name} — interface`}
                  width={f.cover.width}
                  height={f.cover.height}
                  className="h-auto w-full"
                />
              </span>
            ) : null}
            <span className="mt-4 block font-bold underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink">
              {f.name}
            </span>
            <span className="mt-1 block text-ink-muted">{f.dek}</span>
            <span className="mt-2 block font-data text-sm text-ink-muted">
              {f.dataLine}
            </span>
          </Link>
        ))}
      </div>
    </Section>
  );
}
```

Whole card is the link; hover is an underline surfacing on the name — the only motion.

- [ ] **Step 5: `components/site/pull-quote.tsx` (full replacement)**

```tsx
import { pullQuote } from "@/content/data";

export function PullQuote() {
  return (
    <aside className="mx-auto max-w-column border-t border-hairline px-6 py-16">
      <blockquote className="text-2xl italic leading-snug">
        “{pullQuote.text}”
      </blockquote>
      <p className="mt-3 text-sm text-ink-muted">— {pullQuote.attribution}</p>
    </aside>
  );
}
```

- [ ] **Step 6: `components/site/also-built.tsx` (full replacement)**

```tsx
import { Section } from "@/components/section";
import { alsoBuilt } from "@/content/data";

export function AlsoBuilt() {
  return (
    <Section title="Also built" id="also-built">
      <ul className="space-y-8">
        {alsoBuilt.map((p) => (
          <li key={p.name}>
            {p.href ? (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="font-bold underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
              >
                {p.name} ↗
              </a>
            ) : (
              <span className="font-bold">{p.name}</span>
            )}
            <p className="mt-1 text-ink-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
```

- [ ] **Step 7: Verify + commit**

Run: `npx vitest run` → Expected: all pass.
Run: `npm run dev` → Expected: home reads as one quiet column; CGPO card carries the framed screenshot; NAUTOS/Parsel cards are text-only until screenshots arrive (gate 1).

```powershell
git add components/section.tsx components/site/selected-work.tsx components/site/pull-quote.tsx components/site/also-built.tsx components/site/about.tsx content/data.ts tests/home.test.tsx tests/data.test.ts
git commit -m @'
feat: unnumbered sections and compact framed work cards

Mono 01/02/03 section numbers and scramble-hover deleted from the
section primitive — v2 bans mono-as-decoration. Work cards go
ruixen-compact: framed screenshot, Charter name, one-line dek, single
Iosevka data line; the whole card is the link.
'@
```

---

### Task 5: GitHub contribution graph (one of exactly two colored elements)

**Files:**
- Create: `scripts/contributions.mjs`, `content/contributions.json` (generated, committed), `components/site/contributions.tsx`
- Modify: `package.json` (script), `app/page.tsx`
- Test: `tests/contributions.test.ts`

**Interfaces:**
- Consumes: `max-w-column`, `font-data`.
- Produces: `Contributions()` server component (SVG calendar + Iosevka caption); `content/contributions.json` with shape `{ fetched: string, total: number, contributions: { date: string, level: 0|1|2|3|4 }[] }`. Home order becomes Hero → SelectedWork → Contributions → AlsoBuilt → PullQuote → About.

- [ ] **Step 1: `scripts/contributions.mjs`**

```js
import { writeFile } from "node:fs/promises";

// Snapshot Vru-Jain's GitHub contribution calendar (rolling last year).
// Refresh before a deploy with: npm run contributions
// API verified 2026-07-10 — no auth, shape {total:{lastYear},contributions:[{date,count,level}]}.
const USER = "Vru-Jain";
const res = await fetch(
  `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`,
);
if (!res.ok) {
  console.error(`contributions fetch failed: HTTP ${res.status}`);
  process.exit(1);
}
const data = await res.json();
const snapshot = {
  fetched: new Date().toISOString().slice(0, 10),
  total: data.total.lastYear,
  contributions: data.contributions.map((c) => ({ date: c.date, level: c.level })),
};
await writeFile("content/contributions.json", JSON.stringify(snapshot));
console.log(
  `wrote content/contributions.json — ${snapshot.total} contributions, ${snapshot.contributions.length} days`,
);
```

Add to `package.json` scripts:

```json
    "contributions": "node scripts/contributions.mjs",
```

- [ ] **Step 2: Generate the snapshot**

Run: `npm run contributions`
Expected: `wrote content/contributions.json — <n> contributions, ~365 days` (n was 230 on 2026-07-10).

- [ ] **Step 3: Failing test — `tests/contributions.test.ts`**

```ts
import { describe, it, expect } from "vitest";
import snapshot from "@/content/contributions.json";

describe("contributions snapshot", () => {
  it("covers a rolling year of days", () => {
    expect(snapshot.contributions.length).toBeGreaterThanOrEqual(360);
    expect(snapshot.contributions.length).toBeLessThanOrEqual(372);
  });

  it("has well-formed entries", () => {
    expect(snapshot.total).toBeGreaterThanOrEqual(0);
    for (const day of snapshot.contributions) {
      expect(day.date).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(day.level).toBeGreaterThanOrEqual(0);
      expect(day.level).toBeLessThanOrEqual(4);
    }
  });
});
```

Run: `npx vitest run tests/contributions.test.ts` → Expected: PASS (snapshot exists from Step 2; this test guards future regenerations).

- [ ] **Step 4: `components/site/contributions.tsx`**

```tsx
import snapshot from "@/content/contributions.json";

// GitHub's light-mode greens, with level 0 warmed from GitHub's cool
// gray to sit on paper. This graph and the footer status dot are the
// only chromatic elements on the site (spec §13.2).
const LEVEL_COLORS = ["#EFEDE7", "#9BE9A8", "#40C463", "#30A14E", "#216E39"];
const CELL = 10;
const GAP = 3;

export function Contributions() {
  const weeks: { date: string; level: number }[][] = [];
  for (const day of snapshot.contributions) {
    if (new Date(day.date).getUTCDay() === 0 || weeks.length === 0) weeks.push([]);
    weeks[weeks.length - 1].push(day);
  }
  const width = weeks.length * (CELL + GAP) - GAP;
  const height = 7 * (CELL + GAP) - GAP;

  return (
    <section
      className="mx-auto max-w-column border-t border-hairline px-6 py-16"
      aria-label={`GitHub contributions: ${snapshot.total} in the last year`}
    >
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-hidden="true"
        className="block"
      >
        {weeks.map((week, x) =>
          week.map((day) => (
            <rect
              key={day.date}
              x={x * (CELL + GAP)}
              y={new Date(day.date).getUTCDay() * (CELL + GAP)}
              width={CELL}
              height={CELL}
              rx={2}
              fill={LEVEL_COLORS[day.level]}
            />
          )),
        )}
      </svg>
      <p className="mt-4 font-data text-sm text-ink-muted">
        {snapshot.total} contributions in the last year ·{" "}
        <a
          href="https://github.com/Vru-Jain"
          target="_blank"
          rel="noreferrer"
          className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink"
        >
          github.com/Vru-Jain
        </a>
      </p>
    </section>
  );
}
```

- [ ] **Step 5: Wire into `app/page.tsx` (full replacement — v2 home order)**

```tsx
import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";
import { Contributions } from "@/components/site/contributions";
import { AlsoBuilt } from "@/components/site/also-built";
import { PullQuote } from "@/components/site/pull-quote";
import { About } from "@/components/site/about";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Contributions />
      <AlsoBuilt />
      <PullQuote />
      <About />
    </>
  );
}
```

- [ ] **Step 6: Verify + commit**

Run: `npx vitest run` → Expected: all pass.
Run: `npm run build` → Expected: success (JSON import is static — `resolveJsonModule` is already on).
Run: `npm run dev` → Expected: real contribution calendar in GitHub greens on paper, Iosevka caption with the live total.

```powershell
git add scripts/contributions.mjs content/contributions.json components/site/contributions.tsx app/page.tsx package.json tests/contributions.test.ts
git commit -m @'
feat: real GitHub contribution graph from committed snapshot

Fetched from the public contributions API and committed as JSON so
builds stay deterministic; refresh with npm run contributions. Level-0
cells warmed to sit on paper. Real data over decoration — this and the
footer status dot are the only color on the site.
'@
```

---

### Task 6: Certificates as visual content + About rewrite

**Files:**
- Modify: `scripts/optimize-images.mjs`, `content/data.ts`, `components/site/about.tsx`, `components/framed-image.tsx`, `package.json` (devDep)
- Create: `public/certificates/*.webp` (generated, committed)
- Test: `tests/home.test.tsx`

**Interfaces:**
- Consumes: `Section` (Task 4), `FramedImage`, `certifications`/`about` from data.
- Produces: `certifications[n].image: { src: string; width: number; height: number }` (new required field on the 3 curated certs); `public/certificates/{yale-financial-markets,microsoft-data-analysis,blueprism-rpa}-1200.webp`; About = single-column bio → photo → education → framed certificate scans.

- [ ] **Step 1: Install the PDF rasterizer (pure JS — pdfjs-dist only, verified)**

```powershell
npm install -D pdf-to-img
```

- [ ] **Step 2: Extend `scripts/optimize-images.mjs`** — add at the top with the other imports:

```js
import { pdf } from "pdf-to-img";
```

Append at the end of the file:

```js
// Curated certificates → public/certificates (spec §13.3: shown as
// framed images in About). Only the 3 curated certs — Google Python and
// British Council stay out by decision 2026-07-07.
const certJobs = [
  { src: "Certificates/Yale Financial Markets.pdf", out: "public/certificates/yale-financial-markets", isPdf: true },
  { src: "Certificates/Microsoft Data Analysis.png", out: "public/certificates/microsoft-data-analysis" },
  { src: "Certificates/SSC & Blue Prism.png", out: "public/certificates/blueprism-rpa" },
];
await mkdir("public/certificates", { recursive: true });
for (const job of certJobs) {
  if (!existsSync(job.src)) {
    console.warn(`SKIP missing ${job.src}`);
    continue;
  }
  let input = job.src;
  if (job.isPdf) {
    // Rasterize page 1 at 3x for a crisp downscale.
    const doc = await pdf(job.src, { scale: 3 });
    for await (const page of doc) {
      input = page;
      break;
    }
  }
  const dest = `${job.out}-1200.webp`;
  const info = await sharp(input)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: QUALITY })
    .toFile(dest);
  console.log(`wrote ${dest} (${info.width}x${info.height})`);
}
```

- [ ] **Step 3: Generate and record dimensions**

Run: `npm run images`
Expected: three `wrote public/certificates/...-1200.webp (WxH)` lines. **Copy each printed WxH** — Step 4 needs them. If the Yale PDF page iterates as something sharp rejects, check `pdf-to-img`'s README for the current page-buffer API (`doc.getPage(1)` exists as an alternative) — the page object must be a PNG Buffer.

- [ ] **Step 4: Data — `content/data.ts`** — change the certifications type and entries:

```ts
export const certifications: {
  name: string;
  issuer: string;
  year: number;
  href?: string;
  /** Framed scan in About (public/ path + intrinsic size from npm run images). */
  image: { src: string; width: number; height: number };
}[] = [
  {
    name: "Financial Markets — with honors",
    issuer: "Yale University · Coursera",
    year: 2023,
    href: "https://coursera.org/verify/XCHPWFC4BD5V",
    image: { src: "/certificates/yale-financial-markets-1200.webp", width: 1200, height: 927 },
  },
  {
    name: "Career Essentials in Data Analysis",
    issuer: "Microsoft × LinkedIn",
    year: 2023,
    image: { src: "/certificates/microsoft-data-analysis-1200.webp", width: 1200, height: 927 },
  },
  {
    name: "Robotic Process Automation Professional Certificate",
    issuer: "SS&C Blue Prism · LinkedIn Learning",
    year: 2023,
    image: { src: "/certificates/blueprism-rpa-1200.webp", width: 1200, height: 927 },
  },
];
```

**Replace every `width`/`height` above with the exact values Step 3 printed** — the 927s are stand-ins and MUST not survive this step; the whole point is real intrinsic sizes. (Verification URLs for Microsoft and Blue Prism are user-input gate 2 — add `href` when delivered.)

- [ ] **Step 5: Failing test** — append to the About describe in `tests/home.test.tsx`:

```tsx
  it("shows the three certificate scans as framed images", () => {
    render(<About />);
    expect(screen.getByAltText(/Financial Markets/)).toBeInTheDocument();
    expect(screen.getByAltText(/Data Analysis/)).toBeInTheDocument();
    expect(screen.getByAltText(/Robotic Process Automation/)).toBeInTheDocument();
  });
```

(`getByAltText` searches only `alt` attributes, so the loose patterns can't collide with the visible name paragraphs. The alt is `"<name> certificate — <issuer>"` — Yale's name contains "— with honors", so don't match on "Financial Markets certificate".)

Run: `npx vitest run tests/home.test.tsx` → Expected: FAIL (About renders a text list).

- [ ] **Step 6: `components/framed-image.tsx`** — the caption sheds its mono styling (captions are prose, not data). Replace the `figcaption` className:

```tsx
        <figcaption className="mt-3 text-sm italic text-ink-muted">
```

- [ ] **Step 7: `components/site/about.tsx` (full replacement)**

```tsx
import Image from "next/image";
import { Section } from "@/components/section";
import { FramedImage } from "@/components/framed-image";
import { about, certifications } from "@/content/data";

export function About() {
  return (
    <Section title="About" id="about">
      <div className="space-y-5">
        {about.bio.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
        {about.education ? <p className="text-ink-muted">{about.education}</p> : null}
      </div>
      <FramedImage
        src="/photos/bootcamp-1600.webp"
        alt="Vrushabh Jain presenting with a microphone at the UK-India Advanced AI Bootcamp"
        width={1600}
        height={1067}
        caption={about.photoCaption}
        desaturate
      />
      <h3 className="mt-14 font-bold">Certifications</h3>
      <ul className="mt-6 grid gap-8 sm:grid-cols-3">
        {certifications.map((c) => {
          const scan = (
            <span className="block overflow-hidden rounded-md border border-hairline bg-white shadow-[0_1px_3px_rgba(26,26,26,0.06)]">
              <Image
                src={c.image.src}
                alt={`${c.name} certificate — ${c.issuer}`}
                width={c.image.width}
                height={c.image.height}
                className="h-auto w-full"
              />
            </span>
          );
          return (
            <li key={c.name}>
              {c.href ? (
                <a href={c.href} target="_blank" rel="noreferrer" className="block">
                  {scan}
                </a>
              ) : (
                scan
              )}
              <p className="mt-3 text-sm font-bold leading-snug">{c.name}</p>
              <p className="mt-1 font-data text-xs text-ink-muted">
                {c.issuer} · {c.year}
                {c.href ? " · verified" : ""}
              </p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
```

(`next/image` per project rule — the test setup already mocks it.)

- [ ] **Step 8: Verify + commit**

Run: `npx vitest run` → Expected: all pass.
Run: `npm run build && npm run dev` → Expected: About is one quiet column — bio, framed bootcamp photo, three framed certificate scans; Yale links to its Coursera verification.

```powershell
git add scripts/optimize-images.mjs content/data.ts components/site/about.tsx components/framed-image.tsx public/certificates tests/home.test.tsx package.json package-lock.json
git commit -m @'
feat: certificates as framed visual content in About

The three curated scans (Yale PDF rasterized via pdf-to-img, both PNGs
via sharp) become framed images in the uniform screenshot treatment,
linking to verification where a URL exists. About collapses to the
680px column. Originals stay untracked; only webp derivatives ship.
'@
```

---

### Task 7: Colophon footer

**Files:**
- Modify: `components/site/footer.tsx`
- Test: `tests/footer.test.ts`

**Interfaces:**
- Consumes: `ISTClock` (unchanged), `site` from data.
- Produces: `<Footer />` — on-paper colophon: type credit, status dot + status line + IST clock (Iosevka), social links, copyright. No dark block, no reveal.

- [ ] **Step 1: Failing test** — append to `tests/footer.test.ts`:

Rename the file first (it gains JSX):

```powershell
git mv tests/footer.test.ts tests/footer.test.tsx
```

Then make its import block exactly:

```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { formatIST } from "@/components/site/ist-clock";
import { Footer } from "@/components/site/footer";
```

and append below the existing `formatIST` describe:

```tsx
describe("Footer colophon", () => {
  it("credits the typefaces and shows the status line", () => {
    render(<Footer />);
    expect(screen.getByText(/Set in/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Charter" })).toHaveAttribute(
      "href",
      "https://practicaltypography.com/charter.html",
    );
    expect(screen.getByText(/building NAUTOS at Martech/)).toBeInTheDocument();
  });
});
```

Run: `npx vitest run tests/footer.test.tsx` → Expected: FAIL (no "Set in" in the dark v1 footer).

- [ ] **Step 2: `components/site/footer.tsx` (full replacement)**

```tsx
import { ISTClock } from "@/components/site/ist-clock";
import { site } from "@/content/data";

const link =
  "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

export function Footer() {
  return (
    <footer className="mx-auto max-w-column border-t border-hairline px-6 py-12">
      <p>
        Set in{" "}
        <a
          href="https://practicaltypography.com/charter.html"
          target="_blank"
          rel="noreferrer"
          className={link}
        >
          Charter
        </a>{" "}
        &{" "}
        <a href="https://typeof.net/Iosevka/" target="_blank" rel="noreferrer" className={link}>
          Iosevka
        </a>
        . Built in Mumbai.
      </p>
      <p className="mt-4 flex items-center gap-2 font-data text-sm text-ink-muted">
        <span
          className="inline-block h-2 w-2 rounded-full bg-[#40C463]"
          aria-hidden="true"
        />
        <span>
          now: {site.statusLine} · <ISTClock />
        </span>
      </p>
      <p className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm">
        {site.links.map((l) => (
          <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className={link}>
            {l.label}
          </a>
        ))}
        <a href={`mailto:${site.email}`} className={link}>
          Email
        </a>
      </p>
      <p className="mt-8 text-sm text-ink-muted">© 2026 {site.name}</p>
    </footer>
  );
}
```

The status dot's green is the graph's level-2 green — the site's two chromatic elements share one hue family.

- [ ] **Step 3: Verify + commit**

Run: `npx vitest run` → Expected: all pass.
Run: `npm run dev` → Expected: footer sits in flow on paper; clock ticks; dot is the only color below the graph.

```powershell
git add components/site/footer.tsx tests/footer.test.tsx
git commit -m @'
feat: colophon footer

"Set in Charter & Iosevka. Built in Mumbai." replaces the dark
lets-talk block; live status line and IST clock in Iosevka with the
green status dot — the second of the site's two colored elements.
'@
```

---

### Task 8: Case studies — quiet header, Tufte sidenotes, static metrics

**Files:**
- Modify: `app/globals.css` (`.case-prose`), `components/case-study/shell.tsx`, `components/case-study/margin-note.tsx`, `components/case-study/metric.tsx`
- Delete: `components/case-study/sidebar.tsx`

**Interfaces:**
- Consumes: `flagships` from data; MDX pages' existing imports (`CaseStudyShell`, `MarginNote`, `Metric`, `MetricRow`, `FramedImage` — all keep their names and props, so **no MDX file changes**).
- Produces: shell with Iosevka metadata line replacing the sticky sidebar; `MarginNote` floats into the right margin at `lg:` (true sidenote); `Metric` renders static Iosevka (NumberTicker unused after this task).

- [ ] **Step 1: Retype `.case-prose` in `app/globals.css`** — replace the whole `.case-prose` block (from the comment line to the end of file) with:

```css
/* Case-study reading surface — pure typography, no animation. */
.case-prose {
  max-width: 65ch;
}
.case-prose h2 {
  font-size: 1.5rem;
  line-height: 1.3;
  font-weight: 700;
  margin: 3rem 0 1rem;
}
.case-prose h3 {
  font-size: 1.125rem;
  font-weight: 700;
  margin: 2.25rem 0 0.75rem;
}
.case-prose p { margin: 1rem 0; }
.case-prose ul { list-style: disc; padding-left: 1.25rem; margin: 1rem 0; }
.case-prose li { margin: 0.375rem 0; }
.case-prose a {
  color: inherit;
  text-decoration: underline;
  text-decoration-color: var(--color-hairline);
  transition: text-decoration-color 150ms;
}
.case-prose a:hover { text-decoration-color: var(--color-ink); }
.case-prose strong { font-weight: 700; }
.case-prose code {
  font-family: var(--font-data);
  font-size: 0.85em;
  background: #f1efe9;
  padding: 0.1em 0.35em;
  border-radius: 0.25rem;
}
.case-prose table {
  width: 100%;
  margin: 1.5rem 0;
  border-collapse: collapse;
  font-size: 0.9375rem;
}
.case-prose th {
  font-family: var(--font-data);
  font-size: 0.8125rem;
  text-align: left;
  color: var(--color-ink-muted);
}
.case-prose th, .case-prose td {
  border-top: 1px solid var(--color-hairline);
  padding: 0.625rem 1rem 0.625rem 0;
  vertical-align: top;
}
```

(Table headers stay Iosevka — they label data — but lose the uppercase tracking; headings become Charter bold, mono kickers gone.)

- [ ] **Step 2: `components/case-study/shell.tsx` (full replacement)**

```tsx
import Link from "next/link";
import { flagships } from "@/content/data";

const link =
  "underline decoration-hairline underline-offset-4 transition-colors hover:decoration-ink";

export function CaseStudyShell({
  slug,
  children,
}: {
  slug: "nautos" | "cgpo" | "parsel";
  children: React.ReactNode;
}) {
  const project = flagships.find((f) => f.slug === slug);
  if (!project) throw new Error(`Unknown case study slug: ${slug}`);

  return (
    <div className="mx-auto max-w-content px-6 py-14">
      <Link href="/#work" className={`text-sm text-ink-muted ${link}`}>
        ← Index
      </Link>
      <header className="mt-8 border-b border-hairline pb-8">
        <h1 className="text-[clamp(2rem,4vw,2.75rem)] font-bold leading-tight">
          {project.name}
        </h1>
        <p className="mt-3 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
          {project.dek}
        </p>
        <dl className="mt-6 flex flex-wrap items-baseline gap-x-8 gap-y-2 font-data text-sm">
          <div className="flex gap-2">
            <dt className="text-ink-muted">role</dt>
            <dd>{project.role}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-ink-muted">timeline</dt>
            <dd>{project.timeline}</dd>
          </div>
          {project.stack.length > 0 ? (
            <div className="flex gap-2">
              <dt className="text-ink-muted">stack</dt>
              <dd>{project.stack.join(" · ")}</dd>
            </div>
          ) : null}
          {project.links.map((l) => (
            <div key={l.label}>
              <a href={l.href} target="_blank" rel="noreferrer" className={link}>
                {l.label} ↗
              </a>
            </div>
          ))}
        </dl>
      </header>
      <article className="case-prose pt-8">{children}</article>
    </div>
  );
}
```

Then delete the now-orphaned sidebar:

```powershell
Remove-Item components/case-study/sidebar.tsx -Confirm:$false
```

The h1 tops out at 2.75rem — below the hero thesis's 3rem, keeping the thesis the largest text on the site.

- [ ] **Step 3: `components/case-study/margin-note.tsx` (full replacement — true Tufte sidenote at `lg:`)**

```tsx
// Inline bordered aside on small screens; floats into the right margin
// of the 1100px shell as a Tufte sidenote on lg (the prose column is
// 65ch ≈ 585px, leaving ~430px of true margin — notes take 300px of it).
export function MarginNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-6 border-l border-hairline pl-4 text-sm leading-6 text-ink-muted lg:float-right lg:clear-right lg:-mr-[340px] lg:my-0 lg:mb-6 lg:w-[300px] lg:border-l-0 lg:border-t lg:border-hairline lg:pl-0 lg:pt-3">
      {children}
    </aside>
  );
}
```

`float-right` + `clear-right` guarantees successive notes stack without overlap; the negative right margin pulls each into the empty margin beside the 65ch prose column.

- [ ] **Step 4: `components/case-study/metric.tsx` (full replacement — numbers stop animating)**

```tsx
import type { Metric as MetricType } from "@/content/data";

export function MetricRow({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-10 grid gap-8 border-y border-hairline py-8 sm:grid-cols-3">
      {children}
    </div>
  );
}

export function Metric({ before, value, suffix, decimals = 0, label }: MetricType) {
  return (
    <div>
      <div className="font-data text-xl">
        {before ? (
          <span className="mr-2 text-ink-muted">
            {before} <span aria-hidden="true">→</span>
          </span>
        ) : null}
        {value.toFixed(decimals)}
        {suffix}
      </div>
      <div className="mt-2 text-sm leading-5 text-ink-muted">{label}</div>
    </div>
  );
}
```

- [ ] **Step 5: Verify + commit**

Run: `npx vitest run` → Expected: all pass (fx tests still pass — components exist until Task 9).
Run: `npm run build` → Expected: all three `/work/*` routes compile.
Run: `npm run dev`, open `/work/parsel` at ≥1280px → Expected: metadata line under the dek; margin notes sit in the right margin beside their anchor paragraphs; metrics render statically; narrow the window → notes fold back inline.

```powershell
git add app/globals.css components/case-study
git commit -m @'
feat: case studies — metadata header, Tufte sidenotes, static metrics

The sticky sidebar folds into an Iosevka metadata line under the dek,
freeing the right margin so MarginNote can float as a true sidenote on
desktop (float+clear, no overlap). Metrics drop NumberTicker — the
reading surface and everything on it is still. Mono kickers and
uppercase table headers retyped per v2.
'@
```

---

### Task 9: Delete the fx kit; purge navy and the transition aliases; uninstall motion

**Files:**
- Delete: `components/fx/vertical-cut-reveal.tsx`, `components/fx/text-effect.tsx`, `components/fx/letter-swap-hover.tsx`, `components/fx/scramble-hover.tsx`, `components/fx/blur-fade.tsx`, `components/fx/number-ticker.tsx`, `components/fx/sticky-footer.tsx`, `components/fx/use-safe-reduced-motion.ts`, `tests/fx.test.tsx`
- Modify: `app/globals.css`, `package.json`

**Interfaces:**
- Consumes: Tasks 3–8 having removed every usage.
- Produces: no `components/fx/` directory; no `motion` dependency; no `--color-navy`, `--font-display`, `--font-sans`, `--font-mono` tokens. Monochrome selection/focus styles.

- [ ] **Step 1: Prove nothing references the kit, then delete**

Run each; **expected: zero matches** (fix any straggler before deleting):

```powershell
git grep -n "components/fx"     -- "*.ts" "*.tsx" "*.mdx" ":!tests/fx.test.tsx"
git grep -n "motion/react"      -- "*.ts" "*.tsx" ":!components/fx/*" ":!tests/fx.test.tsx"
git grep -n "text-navy"         -- "*.tsx" "*.mdx"
git grep -nE "font-mono|font-display|font-sans" -- "*.tsx" "*.mdx" "*.css" ":!app/globals.css"
```

Then:

```powershell
Remove-Item -Recurse components/fx -Confirm:$false
Remove-Item tests/fx.test.tsx -Confirm:$false
```

- [ ] **Step 2: `app/globals.css` — final tokens**

Remove from `@theme`: the `--color-navy` line and the three alias lines (`--font-display`, `--font-sans`, `--font-mono`) with their comment.

Replace the `::selection` and focus rules:

```css
::selection {
  background: var(--color-ink);
  color: var(--color-paper);
}
```

```css
a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--color-ink);
  outline-offset: 3px;
}
```

- [ ] **Step 3: Uninstall motion**

```powershell
npm uninstall motion
```

(`tests/setup.ts` keeps its IntersectionObserver/matchMedia shims — they're generic jsdom gaps, not motion-specific.)

- [ ] **Step 4: Full verify + commit**

Run: `npm test` → Expected: all suites pass (fx suite gone).
Run: `npm run build` → Expected: success.
Run: `npm run lint` → Expected: clean.
Run: `git grep -in navy -- "*.tsx" "*.css" "*.ts"` → Expected: zero matches.

```powershell
git add -A components tests app/globals.css package.json package-lock.json
git commit -m @'
refactor: delete the fx kit and the navy accent

vertical-cut-reveal, text-effect, blur-fade, scramble-hover,
letter-swap, number-ticker and sticky-footer were the 2024-26
AI-portfolio motion fingerprint the v2 spec bans. motion uninstalled;
remaining movement is hover underlines and focus rings. Color is now
reserved for live data. Stillness is the signature.
'@
```

---

### Task 10: Docs + final QA sweep

**Files:**
- Modify: `CLAUDE.md`
- Verify: everything.

- [ ] **Step 1: Update `CLAUDE.md` (full replacement)**

```markdown
# portfolio

Vrushabh Jain's portfolio site. Editorial-minimal, light mode only.

- Spec (all design decisions): docs/superpowers/specs/2026-07-06-portfolio-design.md (§13 = current visual system)
- Plans: docs/superpowers/plans/2026-07-07-portfolio-site.md (v1 build), docs/superpowers/plans/2026-07-10-v2-monograph-redesign.md (v2 reskin)

## Commands
- `npm run dev` / `npm run build` / `npm test` / `npm run lint`
- `npm run images` — regenerate public/ derivatives from images/ and Certificates/
- `npm run contributions` — refresh the committed GitHub-contributions snapshot

## Rules
- ALL structured content lives in content/data.ts — add projects/certs there, never in layout.
- Case studies: app/work/<slug>/page.mdx wrapped in <CaseStudyShell>.
- /images and /Certificates are untracked originals. Never commit them. app/fonts IS committed (with licenses).
- The word "student" must not appear in site copy (tested in tests/data.test.ts).
- Type: Charter for everything; Iosevka strictly for data (clock, dates, stacks, metrics, status). Never decorative mono, never uppercase tracked labels.
- Color is reserved for live data: the contribution graph and the footer status dot are the only chromatic elements. No accent color exists.
- Motion: hover underline/color transitions and focus styles only. Nothing animates on load or scroll.
```

- [ ] **Step 2: Full gate run**

Run: `npm test` → Expected: all pass.
Run: `npm run lint` → Expected: clean.
Run: `npm run build` → Expected: success, all routes static.
Run: `git grep -i student -- app components content` → Expected: zero matches.

- [ ] **Step 3: Manual dev checklist** (`npm run dev`)

- `/` — one 680px column; Charter everywhere; Iosevka only on data lines, the graph caption, and the footer status; the ONLY color is graph greens + status dot.
- Keyboard: tab reaches skip-link → header → hero links → cards → footer; focus rings visible in ink.
- `/work/cgpo` at ≥1280px — sidenotes in the margin, no overlaps; metadata line correct; nothing animates anywhere.
- OS reduced-motion on: identical experience (there is nothing left to reduce — verify no console errors).
- OG: open `/opengraph-image` — Charter, hairline, no navy.

- [ ] **Step 4: Commit docs**

```powershell
git add CLAUDE.md docs/superpowers/plans/2026-07-10-v2-monograph-redesign.md
git commit -m "docs: v2 plan + CLAUDE.md rules for the monograph system"
```

---

## Self-review (performed at plan time)

- **Spec coverage:** §13.1 fonts → Task 2; §13.2 color → Tasks 2 (OG), 3–8 (per-component), 9 (token purge); §13.3 column/header/hero → Task 3, work cards → Task 4, contribution graph → Task 5, certificates → Task 6, colophon → Task 7, case studies/sidenotes → Task 8; §13.4 deletions → Tasks 1 + 9; §13.5 OG → Task 2. No gaps found.
- **Type consistency:** `Section` loses `number` in Task 4 and every caller is updated in the same task; `cover` changes shape in Task 4 before anything reads it; `Metric` props unchanged so MDX is untouched; `font-data`/`font-serif` defined in Task 2, first consumed in Task 3.
- **Placeholder scan:** the two intentional execution-time fills (certificate dimensions from script output, exact contribution total) have concrete commands producing the values and explicit instructions to replace stand-ins.
