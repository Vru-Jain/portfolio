# Portfolio Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build and deploy Vrushabh Jain's portfolio — an "engineer's monograph" — per the approved design spec at `docs/superpowers/specs/2026-07-06-portfolio-design.md`.

**Architecture:** Next.js App Router (static-first) with all structured content in one typed data file (`content/data.ts`) and case studies as MDX pages under `app/work/<slug>/page.mdx`. A small set of owned animation components in `components/fx` provides every motion moment; everything else is server-rendered typography. Deployed on Vercel free tier from a public GitHub repo.

**Tech Stack:** Next.js (App Router, latest — expect ≥16) · React 19 · TypeScript · Tailwind CSS v4 · `motion` (Framer Motion successor) · `@next/mdx` · `next/font` (Fraunces + Inter + Geist Mono) · `next/og` · sharp (build script) · Vitest + React Testing Library · Vercel.

## Global Constraints

Copied from the spec — every task's requirements implicitly include these:

- **Light mode only.** Colors exactly: bg `#FAFAF8`, text `#1A1A1A`, accent `#1B3A5B` (used sparingly: links, hovers, key phrase), hairline `#E4E2DC`, muted text `#55524C` (AA on paper).
- **Typography:** display serif Fraunces (hero `clamp` 3.5–6rem), body Inter 16–18px, Geist Mono for stack labels, metrics, section numbers `01 02 03`.
- **Layout:** max content width 1100px, asymmetric editorial grid (NOT centered-everything), hairline rules between sections, numbered sections in mono.
- **Motion:** each fx component used in exactly one role (table in Task 4); every animation ≤ ~500ms, plays once; ALL respect `prefers-reduced-motion`; nothing animates on the case-study reading surface (prose); no other motion anywhere.
- **Banned:** purple/teal gradient meshes; glassmorphism; emoji section headers; tech-logo marquees; icon+title+blurb 3-col feature grids; "passionate about crafting scalable solutions" filler; default-shadcn cards; AI-generated imagery; **student framing (the word "student" must not appear anywhere on the site)**.
- **Required:** copy from his actual repos in his voice, **user-approved before commit** (case studies + About); real screenshots with real data; real numbers; serif/mono pairing.
- **Performance:** Lighthouse ≥ 95 all four categories; `next/font` self-hosted; `next/image` everywhere; JS minimal.
- **A11y:** WCAG AA contrast, full keyboard nav, reduced-motion support, split-text components must expose the full string to assistive tech (`aria-label` + `aria-hidden` internals).
- **Repo hygiene:** repo goes public and doubles as a code sample. `/images` and `/Certificates` (originals) stay untracked; only optimized derivatives in `public/` are committed. No secrets anywhere (this site has none — keep it that way).
- **The test for every element:** "would a human who actually did this work have made this?"

## Non-goals (explicitly out of scope for this plan)

- GitHub profile curation, repo pinning, README rewrite, LinkedIn Featured section (spec §10 — separate follow-up).
- Custom domain, dark mode, contact form (spec: deferred / rejected).
- `cv.pdf` content — it's a drop-in file; Task 16 wires the link regardless.

## User-input gates (the only steps needing Vrushabh live)

1. **Task 3, Step 1** — one content interview (education line, Also-Built links, NAUTOS facts, status-line confirmation).
2. **Tasks 12–14** — screenshots he must provide (NAUTOS app views, Parsel app window) + copy approval per case study.
3. **Task 16** — Vercel dashboard import (browser login) and, whenever ready, dropping `cv.pdf` into `public/`.

## File Structure (target)

```
portfolio/
├─ app/
│  ├─ layout.tsx              fonts, header/footer shell, JSON-LD, metadata base
│  ├─ page.tsx                home (Hero → SelectedWork → PullQuote → AlsoBuilt → About)
│  ├─ globals.css             Tailwind v4 @theme tokens + base + .case-prose
│  ├─ sitemap.ts  robots.ts  opengraph-image.tsx  icon.svg
│  └─ work/
│     ├─ nautos/page.mdx  nautos/opengraph-image.tsx
│     ├─ cgpo/page.mdx    cgpo/opengraph-image.tsx
│     └─ parsel/page.mdx  parsel/opengraph-image.tsx
├─ components/
│  ├─ fx/  vertical-cut-reveal.tsx  text-effect.tsx  letter-swap-hover.tsx
│  │       scramble-hover.tsx  blur-fade.tsx  number-ticker.tsx  sticky-footer.tsx
│  ├─ site/  header.tsx  hero.tsx  selected-work.tsx  pull-quote.tsx
│  │         also-built.tsx  about.tsx  footer.tsx  ist-clock.tsx
│  ├─ case-study/  shell.tsx  sidebar.tsx  metric.tsx  margin-note.tsx
│  ├─ og-card.tsx             shared next/og layout
│  ├─ section.tsx             numbered section + hairline rule
│  └─ framed-image.tsx        uniform screenshot/portrait frame
├─ content/data.ts            ALL structured content, typed (single source of truth)
├─ lib/site.ts                SITE_URL helper
├─ mdx-components.tsx
├─ scripts/optimize-images.mjs
├─ public/  photos/ (generated)  work/ (generated)  cv.pdf (drop-in)
├─ tests/  setup.ts  data.test.ts  fx.test.tsx  home.test.tsx  footer.test.ts
├─ next.config.ts  postcss.config.mjs  tsconfig.json  vitest.config.ts
└─ package.json  eslint.config.mjs  CLAUDE.md
```

Ordering rationale: toolchain → tokens → data → fx → sections → images → MDX infra → case studies (CGPO first: fully self-serve; NAUTOS last: most user-dependent) → SEO/OG → quality gates → deploy.

---

### Task 1: Scaffold Next.js app + test toolchain

**Files:**
- Create: `package.json`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `eslint.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `tests/setup.ts`, `tests/smoke.test.ts`, `CLAUDE.md`
- Modify: `.gitignore`

**Interfaces:**
- Consumes: nothing (first task).
- Produces: `npm run dev|build|lint|test` all working; `@/*` path alias; Tailwind v4 wired. Later tasks replace `app/layout.tsx`, `app/page.tsx`, `app/globals.css` wholesale.

We scaffold manually (not `create-next-app`) because the repo root is non-empty (`docs/`, `Certificates/`, `images/`) and we want every file owned and explained.

- [ ] **Step 1: Preflight**

Run: `node -v && npm -v && git status --short`
Expected: Node ≥ 20.11; git clean (only untracked `Certificates/`, `images/` — they're gitignored, so no output).

- [ ] **Step 2: Write `package.json`**

```json
{
  "name": "portfolio",
  "private": true,
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "test": "vitest run",
    "test:watch": "vitest",
    "images": "node scripts/optimize-images.mjs"
  }
}
```

- [ ] **Step 3: Install dependencies (resolves current stable versions)**

```bash
npm install next@latest react@latest react-dom@latest motion@latest @next/mdx@latest @mdx-js/loader@latest @mdx-js/react@latest @fontsource/fraunces@latest @vercel/analytics@latest
npm install -D typescript @types/react @types/react-dom @types/node @types/mdx tailwindcss @tailwindcss/postcss postcss eslint eslint-config-next vitest @vitejs/plugin-react jsdom @testing-library/react @testing-library/jest-dom sharp
```

Expected: installs succeed; `next` ≥ 15 (likely 16.x), `react` ≥ 19, `tailwindcss` ≥ 4. If any major is below these floors, stop and investigate before continuing.

- [ ] **Step 4: Write config files**

`next.config.ts`:
```ts
import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  pageExtensions: ["ts", "tsx", "mdx"],
};

const withMDX = createMDX({});
export default withMDX(nextConfig);
```

`postcss.config.mjs`:
```js
export default { plugins: { "@tailwindcss/postcss": {} } };
```

`tsconfig.json`:
```json
{
  "compilerOptions": {
    "target": "ES2022",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

`vitest.config.ts`:
```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "node:path";

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname) } },
  test: {
    environment: "jsdom",
    setupFiles: ["tests/setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
```

`eslint.config.mjs`:
```js
import { FlatCompat } from "@eslint/eslintrc";

const compat = new FlatCompat({ baseDirectory: import.meta.dirname });

const config = [
  ...compat.extends("next/core-web-vitals", "next/typescript"),
  { ignores: [".next/**", "node_modules/**", "public/**"] },
];
export default config;
```
(If `@eslint/eslintrc` is not pulled in transitively: `npm install -D @eslint/eslintrc`.)

- [ ] **Step 5: Minimal app shell (replaced in Task 2)**

`app/globals.css`:
```css
@import "tailwindcss";
```

`app/layout.tsx`:
```tsx
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

`app/page.tsx`:
```tsx
export default function Home() {
  return <main>portfolio scaffold</main>;
}
```

- [ ] **Step 6: Test harness + failing smoke test**

`tests/setup.ts`:
```ts
import "@testing-library/jest-dom/vitest";
import { vi } from "vitest";
import React from "react";

// jsdom lacks browser APIs that `motion` and next/image rely on.
class MockIntersectionObserver {
  root = null;
  rootMargin = "";
  thresholds = [];
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() { return []; }
}
Object.defineProperty(window, "IntersectionObserver", {
  writable: true,
  value: MockIntersectionObserver,
});
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }),
});

vi.mock("next/image", () => ({
  default: (props: Record<string, unknown>) => {
    const { fill, priority, ...rest } = props;
    void fill; void priority;
    return React.createElement("img", rest);
  },
}));
```

`tests/smoke.test.ts`:
```ts
import { describe, it, expect } from "vitest";

describe("toolchain", () => {
  it("runs TypeScript tests", () => {
    const answer: number = 42;
    expect(answer).toBe(42);
  });
});
```

Run: `npm test` → Expected: 1 passed.

- [ ] **Step 7: Update `.gitignore`** (append below the existing asset lines)

```gitignore
# dependencies / build
/node_modules
/.next
/out
next-env.d.ts
*.tsbuildinfo
npm-debug.log*
.vercel
```

- [ ] **Step 8: `CLAUDE.md`**

```markdown
# portfolio

Vrushabh Jain's portfolio site. Editorial-minimal, light mode only.

- Spec (all design decisions): docs/superpowers/specs/2026-07-06-portfolio-design.md
- Plan: docs/superpowers/plans/2026-07-07-portfolio-site.md

## Commands
- `npm run dev` / `npm run build` / `npm test` / `npm run lint`
- `npm run images` — regenerate optimized derivatives in public/ from images/

## Rules
- ALL structured content lives in content/data.ts — add projects/certs there, never in layout.
- Case studies: app/work/<slug>/page.mdx wrapped in <CaseStudyShell>.
- /images and /Certificates are untracked originals. Never commit them.
- The word "student" must not appear in site copy (tested in tests/data.test.ts).
- Every animation: ≤500ms, once, respects prefers-reduced-motion.
```

- [ ] **Step 9: Verify build + dev, then commit**

Run: `npm run build` → Expected: compiles, static route `/`.
Run: `npm run lint` → Expected: no errors.

```bash
git add package.json package-lock.json next.config.ts postcss.config.mjs tsconfig.json vitest.config.ts eslint.config.mjs app tests CLAUDE.md .gitignore
git commit -m "feat: scaffold Next.js + Tailwind v4 + vitest toolchain"
```

---

### Task 2: Design tokens, fonts, base styles

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`
- Create: `lib/site.ts`

**Interfaces:**
- Consumes: Task 1 shell.
- Produces: utilities `bg-paper text-ink text-ink-muted text-navy border-hairline font-display font-sans font-mono max-w-content`; CSS vars `--font-fraunces --font-inter --font-geist-mono`; `.case-prose` typography scope; `SITE_URL` from `lib/site.ts`. Layout still minimal (header/footer land in Tasks 7/10).

- [ ] **Step 1: Write tokens + base styles in `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --color-paper: #fafaf8;
  --color-ink: #1a1a1a;
  --color-ink-muted: #55524c;
  --color-navy: #1b3a5b;
  --color-hairline: #e4e2dc;

  --font-display: var(--font-fraunces), ui-serif, Georgia, serif;
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-mono: var(--font-geist-mono), ui-monospace, monospace;

  --container-content: 68.75rem; /* 1100px */
}

::selection {
  background: var(--color-navy);
  color: var(--color-paper);
}

html {
  scroll-behavior: smooth;
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
}

body {
  background: var(--color-paper);
  color: var(--color-ink);
  font-family: var(--font-sans);
  font-size: 1.0625rem; /* 17px */
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

a { text-underline-offset: 4px; }

a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--color-navy);
  outline-offset: 3px;
}

/* Case-study reading surface — pure typography, no animation. */
.case-prose {
  max-width: 65ch;
}
.case-prose h2 {
  font-family: var(--font-display);
  font-size: 1.625rem;
  line-height: 1.25;
  margin: 3rem 0 1rem;
}
.case-prose h3 {
  font-family: var(--font-mono);
  font-size: 0.8125rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-ink-muted);
  margin: 2.25rem 0 0.75rem;
}
.case-prose p { margin: 1rem 0; }
.case-prose ul { list-style: disc; padding-left: 1.25rem; margin: 1rem 0; }
.case-prose li { margin: 0.375rem 0; }
.case-prose a { color: var(--color-navy); text-decoration: underline; }
.case-prose strong { font-weight: 600; }
.case-prose code {
  font-family: var(--font-mono);
  font-size: 0.875em;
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
  font-family: var(--font-mono);
  font-size: 0.75rem;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-align: left;
  color: var(--color-ink-muted);
}
.case-prose th, .case-prose td {
  border-top: 1px solid var(--color-hairline);
  padding: 0.625rem 1rem 0.625rem 0;
  vertical-align: top;
}
```

- [ ] **Step 2: Fonts + shell classes in `app/layout.tsx`**

```tsx
import "./globals.css";
import { Fraunces, Inter, Geist_Mono } from "next/font/google";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
});
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="bg-paper text-ink font-sans antialiased">{children}</body>
    </html>
  );
}
```

- [ ] **Step 3: `lib/site.ts`**

```ts
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
```

- [ ] **Step 4: Verify + commit**

Run: `npm run build` → Expected: success (fonts download at build).
Run: `npm run dev`, open http://localhost:3000 → Expected: warm off-white page.

```bash
git add app/globals.css app/layout.tsx lib/site.ts
git commit -m "feat: design tokens, fonts, base typography"
```

---

### Task 3: Content data model — `content/data.ts` (TDD)

**Files:**
- Create: `content/data.ts`
- Test: `tests/data.test.ts`

**Interfaces:**
- Consumes: nothing.
- Produces (exact exports every later task uses):
  - `site: { name: string; role: string; location: string; thesis: string; email: string; statusLine: string; links: { label: string; href: string }[] }`
  - `flagships: Flagship[]` where `Flagship = { slug: "nautos" | "cgpo" | "parsel"; name: string; role: string; timeline: string; tagline: string; dek: string; stack: string[]; links: { label: string; href: string }[]; metrics: Metric[] }` and `Metric = { before?: string; value: number; suffix?: string; decimals?: number; label: string }`
  - `alsoBuilt: { name: string; description: string; href?: string }[]`
  - `certifications: { name: string; issuer: string; year: number; href?: string }[]`
  - `about: { bio: string[]; education: string; photoCaption: string }`
  - `pullQuote: { text: string; attribution: string }`

- [ ] **Step 1: Content interview (USER-INPUT GATE — ask all at once, record answers here)**

Ask Vrushabh:
1. **Education line** for About: degree, institution, completion year? (Do NOT guess; "graduated" framing, never "student".)
2. **Mahalaxmi Jewellers**: live URL, or list without a link? **Sana & Co**: any public link, or list without one?
3. **NAUTOS facts**: (a) what exactly does "22 min → 40 sec" measure? (b) document types processed? (c) who uses it day-to-day (roles)? (d) rough scale — tenants / vessels / documents per month? (e) backend+frontend stack? (f) timeline (start → production)? (g) which screens is he cleared to screenshot?
4. **Status line** confirm verbatim: `building NAUTOS at Martech · training A2C agents on rented GPUs`
5. **CGPO timeline/role** confirm: "Dec 2025 — 2026 · Research & full-stack" (solo? mentor-guided research project?)
6. **Parsel timeline** confirm: "2026 · Design & build" (repo created Jun 2026).

Record the answers as a comment block at the top of `tests/data.test.ts` and use them in Step 3. Update the NAUTOS MDX facts in Task 14 from the same answers.

- [ ] **Step 2: Write the failing test**

`tests/data.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import {
  site,
  flagships,
  alsoBuilt,
  certifications,
  about,
  pullQuote,
} from "@/content/data";

const allCopy = JSON.stringify({
  site, flagships, alsoBuilt, certifications, about, pullQuote,
}).toLowerCase();

describe("content integrity", () => {
  it("has exactly the three flagships in spec order", () => {
    expect(flagships.map((f) => f.slug)).toEqual(["nautos", "cgpo", "parsel"]);
  });

  it("every flagship is complete", () => {
    for (const f of flagships) {
      expect(f.name.length).toBeGreaterThan(0);
      expect(f.tagline.length).toBeGreaterThan(20);
      expect(f.dek.length).toBeGreaterThan(20);
      expect(f.stack.length).toBeGreaterThan(2);
      expect(f.role.length).toBeGreaterThan(0);
      expect(f.timeline.length).toBeGreaterThan(0);
    }
  });

  it("all links are https, mailto, or site-relative", () => {
    const links = [
      ...site.links.map((l) => l.href),
      ...flagships.flatMap((f) => f.links.map((l) => l.href)),
      ...alsoBuilt.map((p) => p.href).filter(Boolean),
      ...certifications.map((c) => c.href).filter(Boolean),
    ] as string[];
    for (const href of links) {
      expect(href).toMatch(/^(https:\/\/|mailto:|\/)/);
    }
  });

  it("has exactly the 3 curated certifications (decided 2026-07-07)", () => {
    expect(certifications).toHaveLength(3);
    expect(allCopy).toContain("financial markets");
    expect(allCopy).toContain("data analysis");
    expect(allCopy).toContain("blue prism");
    expect(allCopy).not.toContain("crash course on python");
  });

  it("contains no banned copy", () => {
    for (const banned of ["student", "passionate", "crafting scalable", "cutting-edge"]) {
      expect(allCopy).not.toContain(banned);
    }
  });

  it("status line and location are set", () => {
    expect(site.statusLine).toContain("NAUTOS");
    expect(site.location).toBe("Mumbai");
    expect(about.education.length).toBeGreaterThan(10);
    expect(about.bio.length).toBeGreaterThanOrEqual(2);
  });
});
```

Run: `npx vitest run tests/data.test.ts` → Expected: FAIL (`Cannot find module '@/content/data'`).

- [ ] **Step 3: Write `content/data.ts`**

Copy below is the approved draft; NAUTOS facts, education, Also-Built links marked `// INTERVIEW` must be replaced/confirmed with Step 1 answers before commit.

```ts
export type Metric = {
  before?: string;
  value: number;
  suffix?: string;
  decimals?: number;
  label: string;
};

export type Flagship = {
  slug: "nautos" | "cgpo" | "parsel";
  name: string;
  role: string;
  timeline: string;
  tagline: string;
  dek: string;
  stack: string[];
  links: { label: string; href: string }[];
  metrics: Metric[];
};

export const site = {
  name: "Vrushabh Jain",
  role: "AI Engineer",
  location: "Mumbai",
  thesis:
    "I build AI systems that read documents, model markets, and run in production — for maritime, finance, and agriculture.",
  email: "vrushabhjain2016@gmail.com",
  statusLine: "building NAUTOS at Martech · training A2C agents on rented GPUs", // INTERVIEW: confirm verbatim
  links: [
    { label: "GitHub", href: "https://github.com/Vru-Jain" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/vru-jain" },
    { label: "Stack Overflow", href: "https://stackoverflow.com/users/22717445" },
  ],
};

export const flagships: Flagship[] = [
  {
    slug: "nautos",
    name: "NAUTOS",
    role: "Solo developer", // INTERVIEW: confirm
    timeline: "2025 — present", // INTERVIEW: confirm
    tagline:
      "Maritime document intelligence, in production at Martech Systems. A multi-tenant SaaS that turns vessel paperwork into structured data — built and operated by one engineer.",
    dek: "Maritime document intelligence in production at Martech Systems — a multi-tenant SaaS built and run by one engineer.",
    stack: ["(INTERVIEW: stack)"], // INTERVIEW
    links: [], // work product — no public code/live links
    metrics: [
      {
        before: "22 min",
        value: 40,
        suffix: " sec",
        label: "per-document processing time", // INTERVIEW: confirm what this measures
      },
    ],
  },
  {
    slug: "cgpo",
    name: "CGPO",
    role: "Research & full-stack", // INTERVIEW: confirm
    timeline: "Dec 2025 — 2026", // INTERVIEW: confirm
    tagline:
      "A graph neural network and an A2C agent allocate a stock portfolio over a live market graph — trained on a T4 GPU, served from a scale-to-zero backend, documented in a research paper.",
    dek: "A cognitive graph portfolio optimizer: GNN + reinforcement learning over a live market graph, with a paper and a GPU backend that scales to zero.",
    stack: [
      "PyTorch Geometric",
      "Gymnasium",
      "FastAPI",
      "Modal (T4 GPU)",
      "Next.js",
      "Clerk",
      "Vercel",
    ],
    links: [
      { label: "Live", href: "https://cgpo-project.vercel.app" },
      { label: "Code", href: "https://github.com/Vru-Jain/CGPO-Project" },
      {
        label: "Paper",
        href: "https://github.com/Vru-Jain/CGPO-Project/blob/main/LogBook/CGPO_Research_Paper.pdf",
      },
    ],
    metrics: [],
  },
  {
    slug: "parsel",
    name: "Parsel",
    role: "Design & build", // INTERVIEW: confirm
    timeline: "2026", // INTERVIEW: confirm
    tagline:
      "A deterministic table-extraction engine for spare-parts manuals — fully offline, rule-based, and faster than the ML tier it replaced. No models where rules win.",
    dek: "A deterministic PDF table-extraction engine for spare-parts manuals — offline, rule-based, and faster than the ML alternative it replaced.",
    stack: ["Python", "PyMuPDF", "RapidOCR (ONNX)", "pandas", "Qt", "PyInstaller"],
    links: [{ label: "Code", href: "https://github.com/Vru-Jain/parsel" }],
    metrics: [
      {
        before: "13 min",
        value: 0.2,
        decimals: 1,
        suffix: " s",
        label: "to open a 492-page manual — PyMuPDF vs pdfplumber",
      },
      { value: 117, label: "tests in the suite" },
      { value: 150, suffix: " MB", label: "packaged, fully offline" },
    ],
  },
];

export const alsoBuilt: { name: string; description: string; href?: string }[] = [
  {
    name: "agri-hub-policy",
    description:
      "Geospatial + predictive analytics for agricultural policy: satellite imagery, live market data, PyTorch LSTM forecasting.",
    href: "https://github.com/Vru-Jain/agri-hub-policy",
  },
  {
    name: "AQI Dashboard",
    description:
      "Community health & air-quality dashboard (Next.js + FastAPI) with survey analytics and ML respiratory-risk prediction.",
    href: "https://aqi-dashboard-eight.vercel.app",
  },
  {
    name: "Sana & Co",
    description:
      "Invoice app a Mumbai logistics firm uses every day.", // INTERVIEW: link?
  },
  {
    name: "Mahalaxmi Jewellers",
    description: "Website for a jewellers in Kalyan.", // INTERVIEW: link?
  },
];

export const certifications: { name: string; issuer: string; year: number; href?: string }[] = [
  {
    name: "Financial Markets — with honors",
    issuer: "Yale University · Coursera",
    year: 2023,
    href: "https://coursera.org/verify/XCHPWFC4BD5V",
  },
  {
    name: "Career Essentials in Data Analysis",
    issuer: "Microsoft × LinkedIn",
    year: 2023,
  },
  {
    name: "Robotic Process Automation Professional Certificate",
    issuer: "SS&C Blue Prism · LinkedIn Learning",
    year: 2023,
  },
];

export const about = {
  bio: [
    "I'm Vrushabh — an AI engineer in Mumbai. At Martech Systems I'm the solo developer behind NAUTOS, a document-intelligence platform that maritime operations teams use in production every day.",
    "Around it: a GNN-plus-RL portfolio optimizer with an accompanying research paper, a deterministic PDF extraction engine that beat its ML alternative byte-for-byte, and an air-quality dashboard. I presented at the UK-India Advanced AI Bootcamp — a pre-summit event of the AI Impact Summit, run by Network Science with the UK Government.",
    "The shops near me run my software too: an invoice app a Mumbai logistics firm uses daily, and a website for a jewellers in Kalyan. I completed the British Council's Climate Skills — Seeds for Transition India programme in 2025.",
  ],
  education: "(INTERVIEW: degree, institution, year)", // INTERVIEW
  photoCaption:
    "Presenting at the UK-India Advanced AI Bootcamp — Network Science × UK Government.",
};

export const pullQuote = {
  text: "Deterministic where it matters. AI only at the edges.",
  attribution: "engineering principle, from Parsel",
};
```

- [ ] **Step 4: Fill every `// INTERVIEW` marker from Step 1 answers, then run tests**

Run: `npx vitest run tests/data.test.ts` → Expected: PASS (6 tests). The `education.length > 10` assertion fails until the real line is in — that is intentional; do not weaken the test.

- [ ] **Step 5: User approves the copy in this file (spec §8 requirement), then commit**

```bash
git add content/data.ts tests/data.test.ts
git commit -m "feat: typed content model with all site copy"
```

---

### Task 4: fx text components (vertical-cut-reveal, text-effect, letter-swap-hover, scramble-hover)

**Files:**
- Create: `components/fx/vertical-cut-reveal.tsx`, `components/fx/text-effect.tsx`, `components/fx/letter-swap-hover.tsx`, `components/fx/scramble-hover.tsx`
- Test: `tests/fx.test.tsx`

**Interfaces:**
- Consumes: `motion` package.
- Produces: `VerticalCutReveal({ text, className?, delay?, stagger? })`, `TextEffect({ text, className?, delay? })`, `LetterSwapHover({ text, className? })`, `ScrambleHover({ text, className? })`. All accept plain strings, expose full text via `aria-label`, render static text under reduced motion.

Role assignments (spec §7 — each used in exactly ONE role):

| Component | Only role | Budget |
|---|---|---|
| VerticalCutReveal | hero name, on load | ~450ms |
| TextEffect | hero thesis line | ~600ms total |
| LetterSwapHover | header nav links | 300ms |
| ScrambleHover | section numbers on hover | ~320ms |
| BlurFade (Task 5) | section reveals on scroll | 300ms, once |
| NumberTicker (Task 5) | case-study metrics | spring |
| StickyFooterReveal (Task 5) | footer | scroll-driven |

These are owned implementations of the effects named in the spec (Fancy Components / Motion Primitives / Magic UI), written for our design system — vendoring by reimplementation keeps the plan deterministic; sources serve as visual reference.

- [ ] **Step 1: Write the failing tests**

`tests/fx.test.tsx`:
```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { VerticalCutReveal } from "@/components/fx/vertical-cut-reveal";
import { TextEffect } from "@/components/fx/text-effect";
import { LetterSwapHover } from "@/components/fx/letter-swap-hover";
import { ScrambleHover } from "@/components/fx/scramble-hover";

describe("fx text components accessibility", () => {
  it("VerticalCutReveal exposes the full string to AT", () => {
    render(<VerticalCutReveal text="Vrushabh Jain" />);
    expect(screen.getByLabelText("Vrushabh Jain")).toBeInTheDocument();
  });

  it("TextEffect exposes the full string to AT", () => {
    render(<TextEffect text="reads documents and models markets" />);
    expect(
      screen.getByLabelText("reads documents and models markets"),
    ).toBeInTheDocument();
  });

  it("LetterSwapHover renders every letter", () => {
    const { container } = render(<LetterSwapHover text="work" />);
    expect(container.textContent).toContain("w");
    expect(container.textContent).toContain("k");
    expect(screen.getByLabelText("work")).toBeInTheDocument();
  });

  it("ScrambleHover shows real text at rest", () => {
    const { container } = render(<ScrambleHover text="01" />);
    expect(container.textContent).toBe("01");
  });
});
```

Run: `npx vitest run tests/fx.test.tsx` → Expected: FAIL (modules not found).

- [ ] **Step 2: `components/fx/vertical-cut-reveal.tsx`**

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
};

export function VerticalCutReveal({
  text,
  className,
  delay = 0,
  stagger = 0.025,
}: Props) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <span className={className}>{text}</span>;
  }
  const words = text.split(" ");
  let charIndex = 0;
  return (
    <span className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, w) => (
          <span key={w} className="inline-block whitespace-nowrap">
            {Array.from(word).map((ch, c) => {
              const i = charIndex++;
              return (
                <span key={c} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className="inline-block"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{
                      delay: delay + i * stagger,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {ch}
                  </motion.span>
                </span>
              );
            })}
            {w < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}
```

- [ ] **Step 3: `components/fx/text-effect.tsx`**

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = { text: string; className?: string; delay?: number };

export function TextEffect({ text, className, delay = 0 }: Props) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <p className={className}>{text}</p>;
  }
  const words = text.split(" ");
  const totalMs = 0.6; // spec: ~600ms total
  return (
    <p className={className} aria-label={text}>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <motion.span
            key={i}
            className="inline-block"
            initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ delay: delay + (i * totalMs) / words.length, duration: 0.3 }}
          >
            {word}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        ))}
      </span>
    </p>
  );
}
```

- [ ] **Step 4: `components/fx/letter-swap-hover.tsx`**

```tsx
"use client";

import { useReducedMotion } from "motion/react";

type Props = { text: string; className?: string };

export function LetterSwapHover({ text, className }: Props) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <span className={className}>{text}</span>;
  }
  return (
    <span
      className={`group/swap relative inline-block overflow-hidden align-bottom ${className ?? ""}`}
      aria-label={text}
    >
      <span aria-hidden="true" className="flex">
        {Array.from(text).map((ch, i) => (
          <span key={i} className="relative inline-block">
            <span
              className="block transition-transform duration-300 ease-out group-hover/swap:-translate-y-full"
              style={{ transitionDelay: `${i * 15}ms` }}
            >
              {ch === " " ? " " : ch}
            </span>
            <span
              className="absolute left-0 top-full block transition-transform duration-300 ease-out group-hover/swap:-translate-y-full"
              style={{ transitionDelay: `${i * 15}ms` }}
            >
              {ch === " " ? " " : ch}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
```

- [ ] **Step 5: `components/fx/scramble-hover.tsx`**

```tsx
"use client";

import { useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

const SCRAMBLE_CHARS = "0123456789";

type Props = { text: string; className?: string };

export function ScrambleHover({ text, className }: Props) {
  const [display, setDisplay] = useState(text);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);
  const reduced = useReducedMotion();

  function stop() {
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  }

  function start() {
    if (reduced) return;
    stop();
    let tick = 0;
    timer.current = setInterval(() => {
      tick += 1;
      if (tick > 8) {
        stop();
        setDisplay(text);
        return;
      }
      setDisplay(
        Array.from(text)
          .map((ch) =>
            ch === " "
              ? ch
              : SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)],
          )
          .join(""),
      );
    }, 40); // 8 ticks × 40ms = 320ms
  }

  return (
    <span
      className={className}
      onMouseEnter={start}
      onMouseLeave={() => {
        stop();
        setDisplay(text);
      }}
      aria-label={text}
    >
      <span aria-hidden="true">{display}</span>
    </span>
  );
}
```

- [ ] **Step 6: Run tests, then commit**

Run: `npx vitest run tests/fx.test.tsx` → Expected: 4 passed.

```bash
git add components/fx tests/fx.test.tsx
git commit -m "feat: fx text components with a11y + reduced-motion"
```

---

### Task 5: fx view components (blur-fade, number-ticker, sticky-footer)

**Files:**
- Create: `components/fx/blur-fade.tsx`, `components/fx/number-ticker.tsx`, `components/fx/sticky-footer.tsx`
- Test: append to `tests/fx.test.tsx`

**Interfaces:**
- Consumes: `motion`.
- Produces: `BlurFade({ children, className?, delay? })`, `NumberTicker({ value, decimals?, className? })`, `StickyFooterReveal({ height, children })` — `height` is a CSS length string; caller (layout) must give preceding content `relative z-10 bg-paper`.

- [ ] **Step 1: Append failing tests to `tests/fx.test.tsx`**

```tsx
import { BlurFade } from "@/components/fx/blur-fade";
import { NumberTicker } from "@/components/fx/number-ticker";

describe("fx view components", () => {
  it("BlurFade renders its children", () => {
    render(
      <BlurFade>
        <p>section content</p>
      </BlurFade>,
    );
    expect(screen.getByText("section content")).toBeInTheDocument();
  });

  it("NumberTicker renders a numeric starting value", () => {
    const { container } = render(<NumberTicker value={117} />);
    expect(container.textContent).toMatch(/^\d/);
  });
});
```

Run: `npx vitest run tests/fx.test.tsx` → Expected: FAIL (modules not found).

- [ ] **Step 2: `components/fx/blur-fade.tsx`**

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";

type Props = { children: React.ReactNode; className?: string; delay?: number };

export function BlurFade({ children, className, delay = 0 }: Props) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div className={className}>{children}</div>;
  }
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 8, filter: "blur(5px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, delay }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 3: `components/fx/number-ticker.tsx`**

```tsx
"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

type Props = { value: number; decimals?: number; className?: string };

export function NumberTicker({ value, decimals = 0, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { damping: 28, stiffness: 140 });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, value, motionValue]);

  useEffect(
    () =>
      spring.on("change", (v) => {
        if (ref.current) ref.current.textContent = v.toFixed(decimals);
      }),
    [spring, decimals],
  );

  if (reduced) {
    return <span className={className}>{value.toFixed(decimals)}</span>;
  }
  return (
    <span ref={ref} className={className}>
      {(0).toFixed(decimals)}
    </span>
  );
}
```

- [ ] **Step 4: `components/fx/sticky-footer.tsx`**

```tsx
// The page content sits above (relative z-10 bg-paper) and scrolls away to
// reveal the footer fixed beneath it. Pure CSS — no JS, nothing to reduce.
type Props = { height: string; children: React.ReactNode };

export function StickyFooterReveal({ height, children }: Props) {
  return (
    <div className="relative" style={{ height }}>
      <div className="fixed bottom-0 left-0 -z-10 w-full" style={{ height }}>
        {children}
      </div>
    </div>
  );
}
```

- [ ] **Step 5: Run tests, then commit**

Run: `npx vitest run tests/fx.test.tsx` → Expected: 6 passed.

```bash
git add components/fx tests/fx.test.tsx
git commit -m "feat: fx view components (blur-fade, ticker, sticky footer)"
```

---

### Task 6: Shared primitives — Section + FramedImage

**Files:**
- Create: `components/section.tsx`, `components/framed-image.tsx`

**Interfaces:**
- Consumes: `ScrambleHover` (Task 4).
- Produces: `Section({ number, title, id, children, className? })`; `FramedImage({ src, alt, width, height, caption?, priority?, desaturate? })`.

- [ ] **Step 1: `components/section.tsx`**

```tsx
import { ScrambleHover } from "@/components/fx/scramble-hover";

type Props = {
  number: string;
  title: string;
  id: string;
  children: React.ReactNode;
  className?: string;
};

export function Section({ number, title, id, children, className }: Props) {
  return (
    <section
      id={id}
      className={`mx-auto max-w-content border-t border-hairline px-6 py-20 ${className ?? ""}`}
    >
      <div className="mb-12 flex items-baseline gap-4">
        <ScrambleHover text={number} className="font-mono text-sm text-ink-muted" />
        <h2 className="font-display text-2xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
```

- [ ] **Step 2: `components/framed-image.tsx`** (the spec's single uniform imagery treatment)

```tsx
import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  priority?: boolean;
  desaturate?: boolean;
};

export function FramedImage({
  src,
  alt,
  width,
  height,
  caption,
  priority,
  desaturate,
}: Props) {
  return (
    <figure className="my-8">
      <div className="overflow-hidden rounded-md border border-hairline bg-white shadow-[0_1px_3px_rgba(26,26,26,0.06)]">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          priority={priority}
          className={`h-auto w-full ${desaturate ? "saturate-[0.85]" : ""}`}
        />
      </div>
      {caption ? (
        <figcaption className="mt-3 font-mono text-xs text-ink-muted">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
```

- [ ] **Step 3: Verify + commit**

Run: `npm run build` → Expected: success (components compile, unused-for-now is fine).

```bash
git add components/section.tsx components/framed-image.tsx
git commit -m "feat: Section and FramedImage primitives"
```

---

### Task 7: Header + Hero

**Files:**
- Create: `components/site/header.tsx`, `components/site/hero.tsx`
- Modify: `app/layout.tsx`, `app/page.tsx`
- Test: `tests/home.test.tsx`

**Interfaces:**
- Consumes: `site` (Task 3), `VerticalCutReveal`, `TextEffect`, `LetterSwapHover`.
- Produces: `<Header />` rendered in layout above `{children}`; `<Hero />` as first home section. Layout gains skip-link and `<main id="main">`.

- [ ] **Step 1: Write the failing test**

`tests/home.test.tsx`:
```tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Hero } from "@/components/site/hero";

describe("Hero", () => {
  it("renders name, role, and the four hero links", () => {
    render(<Hero />);
    expect(screen.getByLabelText("Vrushabh Jain")).toBeInTheDocument();
    expect(screen.getByText(/AI Engineer · Mumbai/i)).toBeInTheDocument();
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
    expect(screen.getByRole("link", { name: /Email/i })).toHaveAttribute(
      "href",
      "mailto:vrushabhjain2016@gmail.com",
    );
  });
});
```

Run: `npx vitest run tests/home.test.tsx` → Expected: FAIL (module not found).

- [ ] **Step 2: `components/site/header.tsx`**

```tsx
import Link from "next/link";
import { LetterSwapHover } from "@/components/fx/letter-swap-hover";
import { site } from "@/content/data";

export function Header() {
  return (
    <header className="mx-auto flex max-w-content items-baseline justify-between px-6 py-6">
      <Link href="/" className="font-mono text-sm tracking-wide">
        <LetterSwapHover text="vrushabh jain" />
      </Link>
      <nav className="flex gap-6 font-mono text-sm" aria-label="Main">
        <Link href="/#work"><LetterSwapHover text="work" /></Link>
        <Link href="/#about"><LetterSwapHover text="about" /></Link>
        <a href={`mailto:${site.email}`}><LetterSwapHover text="contact" /></a>
        <a
          href={site.links[0].href}
          target="_blank"
          rel="noreferrer"
        >
          <LetterSwapHover text="github ↗" />
        </a>
      </nav>
    </header>
  );
}
```

- [ ] **Step 3: `components/site/hero.tsx`**

```tsx
import { VerticalCutReveal } from "@/components/fx/vertical-cut-reveal";
import { TextEffect } from "@/components/fx/text-effect";
import { site } from "@/content/data";

const heroLinks = [
  { label: "GitHub", href: site.links[0].href, external: true },
  { label: "LinkedIn", href: site.links[1].href, external: true },
  { label: "CV", href: "/cv.pdf", external: false },
  { label: "Email", href: `mailto:${site.email}`, external: false },
];

export function Hero() {
  return (
    <section className="mx-auto max-w-content px-6 pb-24 pt-20 md:pt-28">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
        {site.role} · {site.location}
      </p>
      <h1 className="mt-6 font-display text-[clamp(3.5rem,8vw,6rem)] leading-[1.02]">
        <VerticalCutReveal text={site.name} />
      </h1>
      <TextEffect
        text={site.thesis}
        delay={0.35}
        className="mt-8 max-w-[46ch] font-display text-xl italic leading-relaxed text-ink-muted md:text-2xl"
      />
      <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
        {heroLinks.map((l) => (
          <li key={l.label}>
            <a
              href={l.href}
              className="underline decoration-hairline underline-offset-4 transition-colors hover:text-navy hover:decoration-navy"
              {...(l.external ? { target: "_blank", rel: "noreferrer" } : {})}
            >
              {l.label}
              {l.external ? " ↗" : ""}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
```

Note: the thesis is the hero's "key phrase" moment — accent restraint means muted ink here; navy appears on hover states and links only.

- [ ] **Step 4: Wire into layout and page**

`app/layout.tsx` — replace the `<body>` contents:
```tsx
import { Header } from "@/components/site/header";

/* fonts unchanged from Task 2 */

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${geistMono.variable}`}
    >
      <body className="bg-paper text-ink font-sans antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-50 focus:bg-paper focus:px-4 focus:py-2 focus:font-mono focus:text-sm"
        >
          Skip to content
        </a>
        <div className="relative z-10 bg-paper">
          <Header />
          <main id="main">{children}</main>
        </div>
      </body>
    </html>
  );
}
```

`app/page.tsx`:
```tsx
import { Hero } from "@/components/site/hero";

export default function Home() {
  return <Hero />;
}
```

- [ ] **Step 5: Run tests + build + eyeball, then commit**

Run: `npx vitest run` → Expected: all pass.
Run: `npm run dev` → Expected: name slices in once, thesis blur-fades word-by-word (~600ms), nav letters flip on hover. With OS reduced-motion enabled: everything static.

```bash
git add components/site/header.tsx components/site/hero.tsx app/layout.tsx app/page.tsx tests/home.test.tsx
git commit -m "feat: header and hero with signature reveal"
```

---

### Task 8: Selected Work section (typographic editorial cards)

**Files:**
- Create: `components/site/selected-work.tsx`
- Modify: `app/page.tsx`
- Test: append to `tests/home.test.tsx`

**Interfaces:**
- Consumes: `flagships`, `Section`, `BlurFade`.
- Produces: `<SelectedWork />` — three large typographic cards linking to `/work/<slug>`.

Decision (recorded): home cards are **typographic** — number, name in display serif, role/timeline in mono, tagline, link. Screenshots live in the case studies; this keeps the home skim fast, dependency-free, and more "monograph" than "gallery".

- [ ] **Step 1: Append failing test to `tests/home.test.tsx`**

```tsx
import { SelectedWork } from "@/components/site/selected-work";

describe("SelectedWork", () => {
  it("links to all three case studies", () => {
    render(<SelectedWork />);
    for (const slug of ["nautos", "cgpo", "parsel"]) {
      expect(
        screen.getAllByRole("link").some(
          (a) => a.getAttribute("href") === `/work/${slug}`,
        ),
      ).toBe(true);
    }
  });
});
```

Run: `npx vitest run tests/home.test.tsx` → Expected: FAIL.

- [ ] **Step 2: `components/site/selected-work.tsx`**

```tsx
import Link from "next/link";
import { Section } from "@/components/section";
import { BlurFade } from "@/components/fx/blur-fade";
import { flagships } from "@/content/data";

export function SelectedWork() {
  return (
    <Section number="01" title="Selected Work" id="work">
      <div>
        {flagships.map((f, i) => (
          <BlurFade key={f.slug} delay={i * 0.05}>
            <Link
              href={`/work/${f.slug}`}
              className="group grid gap-6 border-t border-hairline py-14 first:border-t-0 first:pt-0 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:gap-12"
            >
              <div>
                <span className="font-mono text-xs text-ink-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 font-display text-4xl transition-colors group-hover:text-navy md:text-5xl">
                  {f.name}
                </h3>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.15em] text-ink-muted">
                  {f.role} · {f.timeline}
                </p>
              </div>
              <div className="flex flex-col justify-between gap-6">
                <p className="leading-7 text-ink-muted">{f.tagline}</p>
                <span className="font-mono text-sm underline decoration-hairline underline-offset-4 transition-colors group-hover:text-navy group-hover:decoration-navy">
                  Read the case study →
                </span>
              </div>
            </Link>
          </BlurFade>
        ))}
      </div>
    </Section>
  );
}
```

- [ ] **Step 3: Add to `app/page.tsx`**

```tsx
import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
    </>
  );
}
```

- [ ] **Step 4: Run tests + commit**

Run: `npx vitest run` → Expected: all pass. (Case-study hrefs 404 until Tasks 12–14 — expected.)

```bash
git add components/site/selected-work.tsx app/page.tsx tests/home.test.tsx
git commit -m "feat: selected work — three editorial cards"
```

---

### Task 9: Pull-quote, Also Built, About

**Files:**
- Create: `components/site/pull-quote.tsx`, `components/site/also-built.tsx`, `components/site/about.tsx`
- Modify: `app/page.tsx`
- Test: append to `tests/home.test.tsx`

**Interfaces:**
- Consumes: `pullQuote`, `alsoBuilt`, `about`, `certifications`, `site`; `Section`, `FramedImage`, `BlurFade`.
- Produces: `<PullQuote />`, `<AlsoBuilt />`, `<About />`. About uses `/photos/bootcamp-1600.webp` (generated in Task 10; broken image in dev until then is expected).

- [ ] **Step 1: Append failing tests**

```tsx
import { About } from "@/components/site/about";

describe("About", () => {
  it("shows the three curated certifications", () => {
    render(<About />);
    expect(screen.getByText(/Financial Markets — with honors/)).toBeInTheDocument();
    expect(screen.getByText(/Career Essentials in Data Analysis/)).toBeInTheDocument();
    expect(screen.getByText(/Robotic Process Automation/)).toBeInTheDocument();
  });

  it("never uses student framing", () => {
    const { container } = render(<About />);
    expect(container.textContent!.toLowerCase()).not.toContain("student");
  });

  it("has the bootcamp portrait with a meaningful alt", () => {
    render(<About />);
    expect(
      screen.getByAltText(/UK-India Advanced AI Bootcamp/i),
    ).toBeInTheDocument();
  });
});
```

Run: `npx vitest run tests/home.test.tsx` → Expected: FAIL.

- [ ] **Step 2: `components/site/pull-quote.tsx`**

```tsx
import { pullQuote } from "@/content/data";

export function PullQuote() {
  return (
    <aside className="mx-auto max-w-content border-t border-hairline px-6 py-20">
      <blockquote className="max-w-[24ch] font-display text-3xl leading-snug md:text-4xl">
        {pullQuote.text}
      </blockquote>
      <p className="mt-4 font-mono text-xs text-ink-muted">— {pullQuote.attribution}</p>
    </aside>
  );
}
```

- [ ] **Step 3: `components/site/also-built.tsx`**

```tsx
import { Section } from "@/components/section";
import { alsoBuilt } from "@/content/data";

export function AlsoBuilt() {
  return (
    <Section number="02" title="Also Built" id="also-built">
      <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {alsoBuilt.map((p) => (
          <li key={p.name}>
            {p.href ? (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="font-medium underline decoration-hairline underline-offset-4 transition-colors hover:text-navy hover:decoration-navy"
              >
                {p.name} ↗
              </a>
            ) : (
              <span className="font-medium">{p.name}</span>
            )}
            <p className="mt-2 text-sm leading-6 text-ink-muted">{p.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
```

- [ ] **Step 4: `components/site/about.tsx`**

```tsx
import { Section } from "@/components/section";
import { FramedImage } from "@/components/framed-image";
import { about, certifications } from "@/content/data";

export function About() {
  return (
    <Section number="03" title="About" id="about">
      <div className="grid gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
        <div className="max-w-[62ch] space-y-5 leading-7">
          {about.bio.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
          <p className="font-mono text-sm text-ink-muted">{about.education}</p>
        </div>
        <div>
          <FramedImage
            src="/photos/bootcamp-1600.webp"
            alt="Vrushabh Jain presenting with a microphone at the UK-India Advanced AI Bootcamp"
            width={1600}
            height={1067}
            caption={about.photoCaption}
            desaturate
          />
        </div>
      </div>
      <div className="mt-16 border-t border-hairline pt-10">
        <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-ink-muted">
          Certifications
        </h3>
        <ul className="mt-6 grid gap-8 sm:grid-cols-3">
          {certifications.map((c) => (
            <li key={c.name}>
              <p className="font-medium leading-snug">{c.name}</p>
              <p className="mt-1 font-mono text-xs text-ink-muted">
                {c.issuer} · {c.year}
              </p>
              {c.href ? (
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block font-mono text-xs underline decoration-hairline underline-offset-4 hover:text-navy"
                >
                  Verify ↗
                </a>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
```

- [ ] **Step 5: Compose home, run tests, commit**

`app/page.tsx`:
```tsx
import { Hero } from "@/components/site/hero";
import { SelectedWork } from "@/components/site/selected-work";
import { PullQuote } from "@/components/site/pull-quote";
import { AlsoBuilt } from "@/components/site/also-built";
import { About } from "@/components/site/about";

export default function Home() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <PullQuote />
      <AlsoBuilt />
      <About />
    </>
  );
}
```

Run: `npx vitest run` → Expected: all pass.

```bash
git add components/site app/page.tsx tests/home.test.tsx
git commit -m "feat: pull-quote, also-built, about sections"
```

---

### Task 10: Image pipeline + photo derivatives

**Files:**
- Create: `scripts/optimize-images.mjs`
- Create (generated): `public/photos/bootcamp-1600.webp`, `public/photos/bootcamp-800.webp`, `public/photos/portrait-640.webp`

**Interfaces:**
- Consumes: originals in `images/` (untracked).
- Produces: committed webp derivatives under `public/photos/` and (later) `public/work/`. Later tasks drop raw screenshots into `images/work/` and re-run `npm run images`.

- [ ] **Step 1: `scripts/optimize-images.mjs`**

```js
import sharp from "sharp";
import { mkdir, readdir } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";

const QUALITY = 82;

// Named originals → public/photos
const photoJobs = [
  {
    src: "images/1G2A9557.JPG",
    out: "public/photos/bootcamp",
    widths: [1600, 800],
  },
  {
    src: "images/WhatsApp Image 2024-07-02 at 16.41.53_8b0f63ea.jpg",
    out: "public/photos/portrait",
    widths: [640],
  },
];

async function convert(src, outBase, widths) {
  for (const width of widths) {
    const dest = `${outBase}-${width}.webp`;
    await sharp(src)
      .rotate() // respect EXIF orientation
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: QUALITY })
      .toFile(dest);
    console.log(`wrote ${dest}`);
  }
}

await mkdir("public/photos", { recursive: true });
for (const job of photoJobs) {
  if (!existsSync(job.src)) {
    console.warn(`SKIP missing ${job.src}`);
    continue;
  }
  await convert(job.src, job.out, job.widths);
}

// Everything in images/work/ → public/work at case-study widths
const workDir = "images/work";
if (existsSync(workDir)) {
  await mkdir("public/work", { recursive: true });
  for (const file of await readdir(workDir)) {
    if (!/\.(png|jpe?g)$/i.test(file)) continue;
    const base = path.parse(file).name.toLowerCase().replace(/[^a-z0-9-]+/g, "-");
    await convert(path.join(workDir, file), `public/work/${base}`, [1600, 800]);
  }
}
```

- [ ] **Step 2: Run it**

Run: `npm run images`
Expected output includes:
```
wrote public/photos/bootcamp-1600.webp
wrote public/photos/bootcamp-800.webp
wrote public/photos/portrait-640.webp
```

- [ ] **Step 3: Verify About renders the photo**

Run: `npm run dev`, open `/#about` → Expected: bootcamp photo in the uniform frame, slightly desaturated, mono caption beneath.

- [ ] **Step 4: Commit (derivatives are committed by design; originals stay ignored)**

```bash
git add scripts/optimize-images.mjs public/photos
git commit -m "feat: sharp image pipeline + About photo derivatives"
```

---

### Task 11: Footer — sticky reveal, IST clock, status line

**Files:**
- Create: `components/site/footer.tsx`, `components/site/ist-clock.tsx`
- Modify: `app/layout.tsx`
- Test: `tests/footer.test.ts`

**Interfaces:**
- Consumes: `site`, `StickyFooterReveal`.
- Produces: `<Footer />` inside `StickyFooterReveal` in the layout (all pages); exported pure function `formatIST(date: Date): string`.

- [ ] **Step 1: Write the failing test**

`tests/footer.test.ts`:
```ts
import { describe, it, expect } from "vitest";
import { formatIST } from "@/components/site/ist-clock";

describe("formatIST", () => {
  it("formats UTC noon as 17:30 IST", () => {
    const d = new Date(Date.UTC(2026, 0, 1, 12, 0));
    expect(formatIST(d)).toBe("17:30 IST");
  });

  it("formats UTC 20:00 as 01:30 IST next day", () => {
    const d = new Date(Date.UTC(2026, 0, 1, 20, 0));
    expect(formatIST(d)).toBe("01:30 IST");
  });
});
```

Run: `npx vitest run tests/footer.test.ts` → Expected: FAIL.

- [ ] **Step 2: `components/site/ist-clock.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";

export function formatIST(date: Date): string {
  const time = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "Asia/Kolkata",
  }).format(date);
  return `${time} IST`;
}

export function ISTClock({ className }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={className} suppressHydrationWarning>
      {now ? formatIST(now) : "—:— IST"}
    </span>
  );
}
```

- [ ] **Step 3: `components/site/footer.tsx`**

```tsx
import { ISTClock } from "@/components/site/ist-clock";
import { site } from "@/content/data";

export function Footer() {
  return (
    <footer className="flex h-full flex-col justify-between bg-ink text-paper">
      <div className="mx-auto w-full max-w-content px-6 pt-16">
        <p className="font-display text-4xl md:text-5xl">Let’s talk.</p>
        <a
          href={`mailto:${site.email}`}
          className="mt-4 inline-block font-mono text-sm underline underline-offset-4 hover:text-paper/70"
        >
          {site.email}
        </a>
      </div>
      <div className="mx-auto w-full max-w-content px-6 pb-8">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 border-t border-paper/20 pt-6 font-mono text-xs text-paper/70">
          <span>now: {site.statusLine}</span>
          <span>
            <ISTClock /> · {site.location}
          </span>
          <span className="flex gap-5">
            {site.links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="underline underline-offset-4 hover:text-paper"
              >
                {l.label}
              </a>
            ))}
          </span>
          <span>© 2026 {site.name}</span>
        </div>
      </div>
    </footer>
  );
}
```

- [ ] **Step 4: Mount in `app/layout.tsx`**

```tsx
import { Footer } from "@/components/site/footer";
import { StickyFooterReveal } from "@/components/fx/sticky-footer";

/* inside <body>, after the z-10 content div: */
        <StickyFooterReveal height="360px">
          <Footer />
        </StickyFooterReveal>
```

Also add `pb-24` to the content wrapper div (`relative z-10 bg-paper pb-24`) so the last section breathes before the reveal.

- [ ] **Step 5: Run tests + eyeball, then commit**

Run: `npx vitest run` → Expected: all pass.
Run: `npm run dev` → Expected: scrolling past About lifts the page to reveal the dark footer; clock ticks in IST.

```bash
git add components/site/footer.tsx components/site/ist-clock.tsx app/layout.tsx tests/footer.test.ts
git commit -m "feat: sticky-reveal footer with IST clock and status line"
```

---

### Task 12: Case-study infrastructure (MDX + shell + sidebar + metric + margin note)

**Files:**
- Create: `mdx-components.tsx`, `components/case-study/shell.tsx`, `components/case-study/sidebar.tsx`, `components/case-study/metric.tsx`, `components/case-study/margin-note.tsx`

**Interfaces:**
- Consumes: `flagships`, `NumberTicker`, `FramedImage`.
- Produces: `CaseStudyShell({ slug, children })` — renders kicker/title/dek from `flagships` + article/sidebar grid; `MetricRow({ children })` + `Metric(props: MetricType)`; `MarginNote({ children })`. MDX pages import these explicitly.

- [ ] **Step 1: `mdx-components.tsx`** (required by `@next/mdx` with App Router)

```tsx
import type { MDXComponents } from "mdx/types";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return { ...components };
}
```

- [ ] **Step 2: `components/case-study/sidebar.tsx`**

```tsx
import type { Flagship } from "@/content/data";

export function Sidebar({ project }: { project: Flagship }) {
  return (
    <aside className="mt-14 self-start font-mono text-sm lg:sticky lg:top-24 lg:mt-0">
      <dl className="space-y-7 border-t border-hairline pt-6">
        <div>
          <dt className="text-xs uppercase tracking-[0.15em] text-ink-muted">Role</dt>
          <dd className="mt-1.5">{project.role}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.15em] text-ink-muted">Timeline</dt>
          <dd className="mt-1.5">{project.timeline}</dd>
        </div>
        <div>
          <dt className="text-xs uppercase tracking-[0.15em] text-ink-muted">Stack</dt>
          <dd className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-ink-muted">
            {project.stack.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </dd>
        </div>
        {project.links.length > 0 ? (
          <div>
            <dt className="text-xs uppercase tracking-[0.15em] text-ink-muted">Links</dt>
            <dd className="mt-1.5 space-y-1.5">
              {project.links.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block underline decoration-hairline underline-offset-4 transition-colors hover:text-navy hover:decoration-navy"
                >
                  {l.label} ↗
                </a>
              ))}
            </dd>
          </div>
        ) : null}
      </dl>
    </aside>
  );
}
```

- [ ] **Step 3: `components/case-study/shell.tsx`**

```tsx
import Link from "next/link";
import { Sidebar } from "@/components/case-study/sidebar";
import { flagships } from "@/content/data";

export function CaseStudyShell({
  slug,
  children,
}: {
  slug: "nautos" | "cgpo" | "parsel";
  children: React.ReactNode;
}) {
  const project = flagships.find((f) => f.slug === slug);
  if (!project) throw new Error(`Unknown case study slug: ${slug}`);
  const index = flagships.indexOf(project) + 1;

  return (
    <div className="mx-auto max-w-content px-6 py-16">
      <Link
        href="/#work"
        className="font-mono text-xs text-ink-muted underline decoration-hairline underline-offset-4 hover:text-navy"
      >
        ← Index
      </Link>
      <header className="mt-10 border-b border-hairline pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">
          Case study — {String(index).padStart(2, "0")}
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,5vw,3.75rem)] leading-tight">
          {project.name}
        </h1>
        <p className="mt-4 max-w-[58ch] text-lg leading-relaxed text-ink-muted">
          {project.dek}
        </p>
      </header>
      <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-16">
        <article className="case-prose pt-10">{children}</article>
        <div className="pt-10">
          <Sidebar project={project} />
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 4: `components/case-study/metric.tsx`**

```tsx
import { NumberTicker } from "@/components/fx/number-ticker";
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
      <div className="font-mono text-2xl">
        {before ? (
          <span className="mr-2 text-ink-muted">
            {before} <span aria-hidden="true">→</span>
          </span>
        ) : null}
        <NumberTicker value={value} decimals={decimals} />
        {suffix}
      </div>
      <div className="mt-2 font-mono text-xs leading-5 text-ink-muted">{label}</div>
    </div>
  );
}
```

- [ ] **Step 5: `components/case-study/margin-note.tsx`**

```tsx
export function MarginNote({ children }: { children: React.ReactNode }) {
  return (
    <aside className="my-8 max-w-[44ch] border-l border-hairline pl-5 font-mono text-xs leading-5 text-ink-muted">
      {children}
    </aside>
  );
}
```

- [ ] **Step 6: Verify + commit**

Run: `npm run build` → Expected: success.

```bash
git add mdx-components.tsx components/case-study
git commit -m "feat: case-study shell, sidebar, metrics, margin notes"
```

---

### Task 13: Case study — CGPO (fully self-serve)

**Files:**
- Create: `app/work/cgpo/page.mdx`
- Create (generated): `public/work/cgpo-landing-1600.webp` (+800)

**Interfaces:**
- Consumes: `CaseStudyShell`, `MetricRow`/`Metric`, `MarginNote`, `FramedImage`, `flagships[1]` data.
- Produces: route `/work/cgpo`.

- [ ] **Step 1: Capture the landing screenshot**

```bash
npx playwright install chromium
npx playwright screenshot --viewport-size "1600,1000" --wait-for-timeout 4000 https://cgpo-project.vercel.app images/work/cgpo-landing.png
npm run images
```

Expected: `wrote public/work/cgpo-landing-1600.webp` (+ 800). Ask Vrushabh for one signed-in dashboard screenshot (graph + allocations view) → save as `images/work/cgpo-dashboard.png`, re-run `npm run images`. If he can't right now, ship with the landing shot only and leave the dashboard `FramedImage` out.

- [ ] **Step 2: Write `app/work/cgpo/page.mdx`** (copy grounded in the repo README; USER APPROVES before commit)

```mdx
import { CaseStudyShell } from "@/components/case-study/shell";
import { MetricRow, Metric } from "@/components/case-study/metric";
import { MarginNote } from "@/components/case-study/margin-note";
import { FramedImage } from "@/components/framed-image";

export const metadata = {
  title: "CGPO — Cognitive Graph Portfolio Optimizer",
  description:
    "A GNN + reinforcement-learning portfolio optimizer over a live market graph, with a research paper and a GPU backend that scales to zero.",
};

<CaseStudyShell slug="cgpo">

## Problem

Classical allocation treats assets as independent columns in a returns matrix.
But correlation structure is exactly that — structure — and a graph is its
natural representation. CGPO asks: if you hand a graph neural network the
market's correlation graph, can a reinforcement-learning agent learn
allocations that beat a benchmark? And can that live as an interactive system
rather than a notebook?

## Constraints

- One engineer, research timeline, and a **public demo on a GPU** — every
  design choice had to keep the cost surface bounded.
- Allocations must be **reproducible**: the same market state should always
  produce the same weights, or no one can trust a comparison.
- The dashboard had to be gated, but the system explorable without a briefing.

## Architecture

A Next.js client on Vercel talks to a FastAPI service on Modal with a T4 GPU.
For a chosen asset universe, the backend pulls recent price history, computes
per-asset features (return, volatility, momentum, RSI), and connects assets
whose returns correlate — that graph feeds a GCN with a skip connection, whose
per-asset scores become portfolio weights. An Advantage Actor-Critic agent is
rewarded for **excess return over the benchmark, with a volatility penalty**
discouraging erratic allocations. Trained weights persist to a Modal Volume,
so the model survives the backend scaling to zero.

## Decisions

- **Deterministic readout at inference.** Exploration belongs to training;
  serving is a pure function of market state. Same graph in, same weights out.
- **Reward shaping over raw return.** Optimizing raw return taught the agent
  to swing; excess-return-minus-volatility taught it to allocate.
- **Scale-to-zero over always-on.** A public GPU endpoint is a cost surface —
  inference is rate-limited per IP (60/min), training to 3 runs/hour, and the
  container spins down when idle.
- **Persist the model, not the session.** Cold starts reload weights from the
  Volume: restarts are invisible to users, and a trained model is never lost.

<MarginNote>
  The landing page took three redesigns. The first two were rejected for
  changing colors instead of structure.
</MarginNote>

## Outcomes

A live system anyone can sign into: pick a universe (Tech Giants, Finance,
Healthcare, India Bluechips, or custom tickers), run inference, trigger a
training run with live progress, and chart the portfolio against the S&P 500,
Nasdaq 100, Dow Jones, Nifty 50, or Sensex across multiple time windows —
with expected return, volatility, and Sharpe ratio surfaced next to
plain-language reasoning for every allocation. The approach and results are
written up in the accompanying research paper.

<FramedImage
  src="/work/cgpo-landing-1600.webp"
  alt="CGPO landing page explaining the graph-based portfolio optimizer"
  width={1600}
  height={1000}
  caption="cgpo-project.vercel.app — public landing page"
/>

</CaseStudyShell>
```

- [ ] **Step 3: Verify route + get copy approval, then commit**

Run: `npm run build` → Expected: `/work/cgpo` in output.
Run: `npm run dev`, read the page → sticky sidebar shows Role/Timeline/Stack/Links (Live, Code, Paper); prose does not animate.
**Gate:** Vrushabh approves the copy verbatim or edits it.

```bash
git add app/work/cgpo public/work
git commit -m "feat: CGPO case study"
```

---

### Task 14: Case study — Parsel

**Files:**
- Create: `app/work/parsel/page.mdx`
- Create (generated): `public/work/parsel-*.webp`

**Interfaces:** same pattern as Task 13, `slug="parsel"`.

- [ ] **Step 1: Screenshots (USER-INPUT GATE)**

Ask Vrushabh for 1–2 PNGs of the running app: the main window with a parsed manual, and the preview dialog (real data, per spec). Save into `images/work/` as `parsel-main.png`, `parsel-preview.png`; run `npm run images`.

- [ ] **Step 2: Write `app/work/parsel/page.mdx`** (grounded in the repo README; USER APPROVES before commit)

```mdx
import { CaseStudyShell } from "@/components/case-study/shell";
import { MetricRow, Metric } from "@/components/case-study/metric";
import { MarginNote } from "@/components/case-study/margin-note";
import { FramedImage } from "@/components/framed-image";

export const metadata = {
  title: "Parsel — deterministic PDF table extraction",
  description:
    "A fully offline, rule-based engine that extracts spare-parts tables from PDF manuals — and beat the ML tier it replaced, byte for byte.",
};

<CaseStudyShell slug="parsel">

## Problem

Maritime spare-parts manuals arrive as PDFs — often scanned — and their
tables must land in a fixed 14-column Excel schema. The environment rules out
cloud anything: documents cannot leave the machine, so every stage has to run
locally, offline, on ordinary Windows hardware, operated by people who are not
developers.

## Constraints

- **No network, ever.** No API calls, no model downloads, no telemetry.
- Scanned pages are routine, so OCR had to ship **inside** the app.
- The deliverable is an `.exe` a non-technical operator can run — no Python,
  no installers-of-installers.

## Architecture

A five-stage pipeline: `pdf_extractor → semantic_mapper → transformer →
qc_validator → Excel`, with a preview window before anything touches disk.
PyMuPDF reconstructs tables from text blocks scored by header quality; pages
without a text layer are detected and routed through bundled RapidOCR (ONNX),
which rebuilds rows from word-level bounding boxes. Headers map onto the
schema by exact alias lookup first, edit-distance fuzzy matching second.
A reconciliation check compares detected item numbers against extracted rows,
so silent row loss is surfaced rather than hidden — and a failure on one page
never aborts the rest of the file.

## Decisions

| Choice | Why |
| --- | --- |
| PyMuPDF only — no Camelot, no pdfplumber | Camelot needs a separate Ghostscript install and is GPL. pdfplumber took ~13 minutes to open a 492-page manual; PyMuPDF took 0.2 seconds, with no loss in extraction quality. |
| No ML for column mapping | A semantic-embedding tier (sentence-transformers + PyTorch) produced **byte-identical** results to exact + fuzzy matching on real manuals — while adding ~1 GB, ~18 s of startup, and a DLL conflict with Qt. Removed. |
| PyInstaller `--onedir`, not `--onefile` | `--onefile` re-extracts on every launch: slower, antivirus-prone, DLL-fragile. |
| `config.json` beside the exe, not frozen in | Business rules stay editable after the build — new column aliases don't need a release. |
| Language detection off by default | Unreliable on short part-name strings; gated behind a setting and a length guard. |

<MarginNote>
  The embedding experiment is the whole thesis in one line: measure the ML
  tier against the rules, and keep whichever earns it. Here, the rules won —
  byte for byte, a gigabyte lighter.
</MarginNote>

## Outcomes

<MetricRow>
  <Metric
    before="13 min"
    value={0.2}
    decimals={1}
    suffix=" s"
    label="to open a 492-page manual — PyMuPDF vs pdfplumber"
  />
  <Metric value={117} label="tests in the suite" />
  <Metric value={150} suffix=" MB" label="packaged, fully offline" />
</MetricRow>

A self-contained Windows build that starts instantly, extracts and validates
against the schema, flags QC failures on their own sheet, and shows the
operator exactly what will be written before it is. Deterministic where it
matters — OCR, the one learned component, only at the edge where scanned
pages force it.

<FramedImage
  src="/work/parsel-preview-1600.webp"
  alt="Parsel preview dialog showing extracted spare-parts rows before export"
  width={1600}
  height={1000}
  caption="The preview gate — nothing is written to disk without review"
/>

</CaseStudyShell>
```

- [ ] **Step 3: Verify + approval + commit**

Run: `npm run build` → Expected: `/work/parsel` in output. Metrics tick up on scroll; table and prose static.
**Gate:** Vrushabh approves the copy.

```bash
git add app/work/parsel public/work
git commit -m "feat: Parsel case study"
```

---

### Task 15: Case study — NAUTOS (interview-dependent)

**Files:**
- Create: `app/work/nautos/page.mdx`
- Create (generated): `public/work/nautos-*.webp`

**Interfaces:** same pattern, `slug="nautos"`.

- [ ] **Step 1: Fold in Task 3 interview answers + screenshots (USER-INPUT GATE)**

Update the draft below wherever facts arrived in the interview (document types, users, scale, stack, what 22→40 measures). He provides 1–2 screenshots of cleared views → `images/work/nautos-*.png` → `npm run images`.

- [ ] **Step 2: Write `app/work/nautos/page.mdx`** — draft below is complete but every claim must survive his review (this page describes work IP; nothing ships unapproved)

```mdx
import { CaseStudyShell } from "@/components/case-study/shell";
import { MetricRow, Metric } from "@/components/case-study/metric";
import { MarginNote } from "@/components/case-study/margin-note";
import { FramedImage } from "@/components/framed-image";

export const metadata = {
  title: "NAUTOS — maritime document intelligence",
  description:
    "A multi-tenant document-intelligence SaaS in production at Martech Systems — built and operated by one engineer.",
};

<CaseStudyShell slug="nautos">

## Problem

Vessel operations run on paper: certificates, surveys, manuals, forms —
different layouts from every yard, registry, and manufacturer, and all of it
transcribed by hand into operational systems. Slow, error-prone, and it
doesn't scale with a fleet.

## Constraints

- **Production from day one.** Real operations teams depend on the output;
  there is no research-mode grace period.
- **Multi-tenant.** Every customer's documents and extractions must be
  isolated — one schema error can never leak across tenants.
- **One engineer.** Architecture, extraction pipeline, frontend, deploys,
  and support — the system has to be operable by the person who built it.

## Outcomes

<MetricRow>
  <Metric
    before="22 min"
    value={40}
    suffix=" sec"
    label="per-document processing time"
  />
</MetricRow>

NAUTOS is in production at Martech Systems, processing maritime documents for
operations teams daily.

<FramedImage
  src="/work/nautos-main-1600.webp"
  alt="NAUTOS document processing view"
  width={1600}
  height={1000}
  caption="NAUTOS — document intelligence view (shared with permission)"
/>

</CaseStudyShell>
```

(Architecture and Decisions sections are added from interview facts in this
step — the sections above are the floor, not the ceiling. If he provides
stack + pipeline details, mirror the CGPO/Parsel structure: Problem →
Constraints → Architecture → Decisions → Outcomes.)

- [ ] **Step 3: Verify + approval + commit**

Run: `npm run build` → Expected: `/work/nautos` in output.
**Gate:** Vrushabh approves every claim (work IP).

```bash
git add app/work/nautos public/work
git commit -m "feat: NAUTOS case study"
```

---

### Task 16: Metadata, OG images, JSON-LD, sitemap, robots, analytics

**Files:**
- Create: `components/og-card.tsx`, `app/opengraph-image.tsx`, `app/work/cgpo/opengraph-image.tsx`, `app/work/parsel/opengraph-image.tsx`, `app/work/nautos/opengraph-image.tsx`, `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg`
- Modify: `app/layout.tsx`

**Interfaces:**
- Consumes: `SITE_URL`, `site`, `flagships`, `@fontsource/fraunces` (woff file read from node_modules), `@vercel/analytics`.
- Produces: per-page OG images, Person JSON-LD, sitemap, robots, favicon, analytics beacon.

- [ ] **Step 1: `components/og-card.tsx`** (shared OG layout — nodejs runtime so we can read the font file)

```tsx
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };

export async function ogCard(kicker: string, title: string) {
  const fraunces = await readFile(
    path.join(
      process.cwd(),
      "node_modules/@fontsource/fraunces/files/fraunces-latin-600-normal.woff",
    ),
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
          fontFamily: "Fraunces",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, color: "#55524C" }}>
          {kicker.toUpperCase()}
        </div>
        <div style={{ fontSize: 84, lineHeight: 1.08, maxWidth: 980 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div style={{ height: 6, width: 160, background: "#1B3A5B" }} />
          <div style={{ fontSize: 24, color: "#55524C" }}>
            Vrushabh Jain — AI Engineer, Mumbai
          </div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: "Fraunces", data: fraunces, weight: 600, style: "normal" as const }],
    },
  );
}
```

If the exact `@fontsource/fraunces` filename differs (check with `ls node_modules/@fontsource/fraunces/files | grep "latin-600-normal"`), use the listed `.woff` (satori accepts ttf/otf/woff, NOT woff2).

- [ ] **Step 2: OG routes**

`app/opengraph-image.tsx`:
```tsx
import { ogCard, OG_SIZE } from "@/components/og-card";

export const runtime = "nodejs";
export const alt = "Vrushabh Jain — AI Engineer, Mumbai";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  return ogCard(
    "AI Engineer · Mumbai",
    "AI systems that read documents, model markets, and run in production.",
  );
}
```

`app/work/cgpo/opengraph-image.tsx` (same shape for parsel/nautos with their name + dek):
```tsx
import { ogCard, OG_SIZE } from "@/components/og-card";
import { flagships } from "@/content/data";

export const runtime = "nodejs";
export const alt = "CGPO case study";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OpengraphImage() {
  const f = flagships.find((p) => p.slug === "cgpo")!;
  return ogCard(`Case study — ${f.name}`, f.dek);
}
```

Repeat for `parsel` and `nautos` (change the slug string and `alt`).

- [ ] **Step 3: Root metadata + JSON-LD + analytics in `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import { SITE_URL } from "@/lib/site";
import { site } from "@/content/data";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vrushabh Jain — AI Engineer, Mumbai",
    template: "%s · Vrushabh Jain",
  },
  description: site.thesis,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  url: SITE_URL,
  address: { "@type": "PostalAddress", addressLocality: "Mumbai", addressCountry: "IN" },
  sameAs: site.links.map((l) => l.href),
};

/* in <body>, before </body>: */
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <Analytics />
```

- [ ] **Step 4: `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg`**

```ts
// app/sitemap.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { flagships } from "@/content/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...flagships.map((f) => ({ url: `${SITE_URL}/work/${f.slug}`, priority: 0.8 })),
  ];
}
```

```ts
// app/robots.ts
import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
```

```svg
<!-- app/icon.svg — mono "vj." mark on paper -->
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" fill="#FAFAF8"/>
  <text x="16" y="21" font-family="monospace" font-size="13" fill="#1B3A5B" text-anchor="middle">vj.</text>
</svg>
```

- [ ] **Step 5: Verify + commit**

Run: `npm run build && npm run start`, then open `http://localhost:3000/opengraph-image` and one case-study OG URL → Expected: paper-and-ink card in Fraunces. Check `/sitemap.xml`, `/robots.txt`.

```bash
git add components/og-card.tsx app/opengraph-image.tsx app/work/*/opengraph-image.tsx app/sitemap.ts app/robots.ts app/icon.svg app/layout.tsx
git commit -m "feat: OG images, JSON-LD, sitemap, robots, analytics"
```

---

### Task 17: Accessibility + performance gate

**Files:**
- Modify: whatever the audits flag (expected: minor).

- [ ] **Step 1: Full test suite + lint**

Run: `npx vitest run && npm run lint` → Expected: all green.

- [ ] **Step 2: Keyboard walk**

`npm run dev`; Tab from page top → Expected: skip-link appears first; every nav item, hero link, card, sidebar link reachable with a visible navy outline; no traps.

- [ ] **Step 3: Reduced-motion walk**

Windows Settings → Accessibility → Visual effects → Animation effects OFF. Reload → Expected: no reveal animations anywhere; all text instantly visible; ticker shows final values.

- [ ] **Step 4: Lighthouse (production build)**

```bash
npm run build
npm run start
npx lighthouse http://localhost:3000 --preset=desktop --output=json --output-path=./lighthouse-home.json --quiet --chrome-flags="--headless=new"
node -e "const r=require('./lighthouse-home.json').categories; for (const k of ['performance','accessibility','best-practices','seo']) console.log(k, Math.round(r[k].score*100))"
```

Expected: all four ≥ 95. Repeat for `/work/parsel`. Fix anything below (usual suspects: image `sizes`, contrast, unlabeled links). Delete the report files afterward (`rm lighthouse-*.json`) — don't commit them.

- [ ] **Step 5: Commit any fixes**

```bash
git add -u
git commit -m "fix: a11y and performance audit findings"
```
(Skip if nothing changed.)

---

### Task 18: Publish — GitHub public repo + Vercel deploy

**Files:**
- Create: `README.md`
- Modify: none (Vercel is dashboard config).

- [ ] **Step 1: `README.md`** (the repo doubles as a code sample)

```markdown
# vrushabhjain — portfolio

Personal site of Vrushabh Jain — AI Engineer, Mumbai. An engineer's
monograph: three production case studies, typography-first, light mode only.

**Live:** (Vercel URL — added after first deploy)

## Stack
Next.js (App Router) · TypeScript · Tailwind CSS v4 · MDX · `motion` · Vercel

## Develop
    npm install
    npm run dev     # http://localhost:3000
    npm test        # vitest
    npm run build

All structured content lives in `content/data.ts`; case studies are MDX in
`app/work/<slug>/page.mdx`. Design spec and implementation plan are in
`docs/superpowers/`.
```

- [ ] **Step 2: Pre-publish sweep (public repo hygiene)**

Run: `git ls-files | findstr /i "jpg jpeg png pdf"` → Expected: ONLY `public/` derivatives (no `Certificates/`, no `images/` originals).
Run: `git log --oneline` → sensible history, no secrets ever staged (this project has none — verify nothing surprising: `git grep -iE "api[_-]?key|secret|password" -- ':!package-lock.json'` → expect no hits outside innocuous words).

- [ ] **Step 3: Create the public repo and push (USER-VISIBLE ACTION — confirm with him first)**

```bash
gh auth status
gh repo create Vru-Jain/portfolio --public --source . --push
```

Expected: repo live at github.com/Vru-Jain/portfolio with `main` pushed.

- [ ] **Step 4: Vercel import (USER-INPUT GATE — browser)**

He (or we, with his login) imports the repo at vercel.com/new → framework auto-detected (Next.js) → deploy. Then in Project Settings → Environment Variables add `NEXT_PUBLIC_SITE_URL=https://<assigned>.vercel.app` (all environments) and redeploy; enable Web Analytics in the dashboard.

- [ ] **Step 5: Drop in `cv.pdf` when he has it**

Place at `public/cv.pdf`, `git add public/cv.pdf && git commit -m "content: add CV" && git push`. Until then the hero CV link 404s — acceptable per spec (drop-in pending input), but chase it before he shares the URL anywhere.

- [ ] **Step 6: Live verification**

- Open the production URL: hero reveal plays; all three case studies load.
- Paste the URL and one case-study URL into https://www.opengraph.xyz (or LinkedIn Post Inspector) → OG cards render.
- `curl -s https://<url>/sitemap.xml` → 4 entries.
- Click every external link (GitHub ×2+, LinkedIn, Stack Overflow, CGPO live, paper, AQI) — no 404s.
- Update README with the live URL; commit and push:

```bash
git add README.md
git commit -m "docs: README with live URL"
git push
```

---

## Self-review (performed at write time)

- **Spec coverage:** §1–3 (positioning/concept/stack) → Tasks 1–3, 7. §4 site map → Tasks 7–9, 11, 13–15 (`/cv.pdf` wired T7, file T18; no contact form — confirmed absent). §5 visual system → Tasks 2, 6, 8. §6 personality touches → pull-quote T9, local-business + climate line + bootcamp in `about.bio` T3, margin notes T13–15, IST clock + status line T11, "Mumbai, unapologetically" hero T7. §7 palette table → Task 4 role table, one role each. §8 guardrails → Global Constraints + banned-copy test T3 + student test T9. §9 architecture → Tasks 1, 3 (data model), 16 (OG/SEO), 17 (budget/a11y), 18 (deploy). §10 → declared non-goal. §11 content inputs → T3/T9/T10 (certs/photos), T18 (CV). §12 → this plan.
- **Placeholder scan:** the only unfilled values are behind explicitly declared USER-INPUT GATES (`// INTERVIEW` markers with a test that fails until filled, screenshots, CV) — every other step carries full code/copy.
- **Type consistency:** `Flagship`/`Metric` (T3) match usage in `Sidebar`/`Metric`/`CaseStudyShell` (T12) and MDX props (T13–15); fx prop names checked against call sites in T7–T9, T11.
- **Known judgment calls (flag to user):** (1) home cards are typographic, no screenshots — deviation rationale recorded in T8; (2) spec §4 said Parsel used a "local LLM at edges" — the repo README says no LLMs at all (OCR is the learned edge); copy follows the README because it's the truth; (3) case studies live at `app/work/<slug>/page.mdx` rather than a `/content` collection — same content-model intent, fewer moving parts, recorded in T12/header.
