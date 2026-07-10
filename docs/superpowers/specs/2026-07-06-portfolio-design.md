# Portfolio Website — Design Spec

**Date:** 2026-07-06
**Owner:** Vrushabh Jain (Vru-Jain)
**Status:** Design approved section-by-section in brainstorming session. Content inputs received 2026-07-07 (certs + photos; CV still pending — non-blocking). Ready for implementation planning after curation decisions in §11.

---

## 1. Purpose & audience

Personal portfolio site presenting Vrushabh professionally across GitHub, LinkedIn, and direct links.

- **Primary audience: recruiters** (banks / big tech / AI roles — active JPMC & Citi applications). Optimize every trade-off for a 45-second recruiter skim.
- Secondary: freelance/consulting clients. Tertiary: dev community.
- **Positioning: AI Engineer / Software Developer.** Graduated (NOT a student — never frame as one). Currently solo dev at Martech Systems building NAUTOS. GitHub README leans "Quantitative Developer & Data Scientist"; the site reconciles both: *an AI engineer who builds production systems, with quant research depth.*

**Thesis line (hero, draft — refine at build):**
> **Vrushabh Jain** — AI Engineer, Mumbai.
> *I build AI systems that read documents, model markets, and run in production — for maritime, finance, and agriculture.*

## 2. Concept

**"An engineer's monograph."** Editorial-minimal, magazine-profile treatment of real shipped work. The claim: work that is *in production, for people who depend on it* — not "things I made." Cohesive, professional, with his other sites always one click away.

## 3. Approach (decided)

**Next.js (App Router) + TypeScript + Tailwind v4 + MDX case studies, deployed on Vercel free tier.**
Chosen over Astro (new framework for a one-shot build; doesn't showcase his interview stack) and static HTML (case studies unmaintainable). His proven stack — shipped 3× (AQI, CGPO, NAUTOS). Repo is public and doubles as a code sample.

## 4. Site map & content tiering

```
/                          Home — the 45-second skim
├── Hero                   name, thesis line, GitHub / LinkedIn / CV / email
├── Selected Work          3 flagship editorial cards (large)
│     1. NAUTOS            maritime document-intelligence SaaS — production, solo dev
│     2. CGPO              GNN + RL portfolio optimizer — research paper + GPU deploy
│     3. Parsel            deterministic PDF extraction — engine design, local LLM at edges
├── Also Built             compact row: agri-hub-policy · AQI Dashboard · Sana & Co · Mahalaxmi Jewellers
├── About                  short bio, portrait photo, certifications, education
└── Footer                 contact, socials, IST clock, status line

/work/nautos  /work/cgpo  /work/parsel
   Case studies: problem → constraints → architecture → decisions → outcomes
   with real numbers → screenshots. Sticky sidebar: role, timeline, stack, Live ↗, Code ↗.
/cv.pdf                    downloadable CV
```

- **Tiering rationale:** NAUTOS = strongest recruiter signal (production multi-tenant SaaS, solo). CGPO = research depth + paper (speaks to quant applications). Parsel = engineering judgment ("deterministic core, LLM only at edges"). agri-hub-policy stays in Also Built (decided; promotable later).
- **Work IP: cleared** — names + screenshots OK for NAUTOS/Martech and Parsel (user confirmed).
- quant-research notebook folds into CGPO page as supporting material.
- Contact = `mailto:` + socials. **No contact form** (nothing to spam, nothing to break).

## 5. Visual system (Editorial Minimal — decided over Engineering Dossier, Graph & Signal dark, Refined Dark + Signature)

- **Typography carries the design.** Display serif (Fraunces or Newsreader) set huge (clamp 3.5–6rem hero); body sans (Inter/Geist) 16–18px; Geist Mono for the technical layer — stack labels, metrics, section numbers `01 02 03`.
- **Color: paper & ink, one accent.** Bg warm off-white `#FAFAF8`; text near-black `#1A1A1A`; accent deep maritime navy (`#1B3A5B` territory — ties to maritime/finance, institutional-grade). Accent used sparingly: links, hovers, key phrase of thesis.
- **Light mode only for v1** (one mode polished > two half-done; dark mode possible later).
- **Imagery uniformly treated:** every screenshot in the identical frame — same corner radius, hairline border, subtle shadow, same bg tint. Portrait: single consistent treatment, slightly desaturated.
- **Layout:** max content width ~1100px, asymmetric editorial grid (NOT centered-everything), generous whitespace, hairline rules between sections, numbered sections in mono.

## 6. Personality touches (all true facts, placed deliberately)

1. **Pull-quote on home:** *"Deterministic where it matters. AI only at the edges."* (his engineering worldview, from Parsel).
2. **Local-business story in About:** an invoice app a Mumbai logistics firm uses daily (Sana & Co); a website for a jewellers in Kalyan (Mahalaxmi). "The shops near me run my software."
3. **Honest margin notes in case studies** (small mono asides), e.g. CGPO: "The landing page took three redesigns. The first two were rejected for changing colors instead of structure."
4. **Mumbai, unapologetically:** "AI Engineer, Mumbai" in hero; live IST clock in footer (mono).
5. **Living status line in footer:** `now: building NAUTOS at Martech · training A2C agents on rented GPUs` (NO student references).
6. British Council **Climate Skills — Seeds for Transition India** participation (Nov 2025, with HSBC/HSNC University) — one line in About, not in the certifications list.
7. **UK-India Advanced AI Bootcamp** (Network Science × UK Government, pre-summit of the AI Impact Summit) — he has a strong 6000×4000 photo speaking with a mic there. Candidate for the About-page image or a documentary moment. *Caption needs his confirmation of role (presented vs. participated).*

## 7. Component palette (each used EXACTLY once, in one role)

Sources: Fancy Components (fancycomponents.dev — the distinctive/rare pick), Motion Primitives (motion-primitives.com), Magic UI (magicui.design), React Bits (reactbits.dev), 21st.dev for browsing. All copy-paste → vendored into `/components/fx`, restyled to our system.

| Moment | Component | Effect |
|---|---|---|
| Name on load | Fancy **Vertical Cut Reveal** | headline slices in once — signature moment |
| Thesis line | Motion Primitives **TextEffect** | per-word blur-fade, ~600ms total |
| Nav/links hover | Fancy **Letter Swap Hover** | letters flip in place |
| Section numbers hover | Fancy **Scramble Hover** | mono digits scramble — engineer wink |
| Case-study metrics | **Number Ticker** | counts up in view ("22 min → 40 sec") |
| Section reveals | Magic UI **Blur Fade** | 300ms, once, on scroll |
| Footer | Fancy **Sticky Footer** | page lifts to reveal footer beneath |

**Restraint rules:** ≤ ~500ms each; all respect `prefers-reduced-motion`; nothing animates on case-study reading surface; no other motion anywhere. (Component availability verified at build time; substitute like-for-like if a source changed.)

**Amendment (2026-07-08, user feedback "looks bland" + refs skiper-ui.com / cult-ui.com / ruixen portfolio):**

| Moment | Component | Effect |
|---|---|---|
| Site navigation | **Floating Dock** (owned; ruixen-inspired, made ours) | bottom-center pill, proximity magnification, mono tooltips, live status-dot + IST-clock cap — the "production console" |
| Work-card hover | **Hover Peek** (owned) | screenshot preview floats with the cursor; renders only when the project has a cover image |
| Thesis key phrase | navy accent | "run in production" set in navy (spec §5 always called for this) |

Top header reduced to the wordmark only (LetterSwapHover's role moves there); nav lives in the dock. Both new components are hover-driven (no autonomous motion), keyboard-accessible, and reduced-motion safe — the restraint rules above still hold.

## 8. Anti-"vibe-coded" guardrails (hard rules)

- **Banned:** purple/teal gradient meshes; glassmorphism; emoji section headers; tech-logo marquees; icon+title+blurb 3-col feature grids; "passionate about crafting scalable solutions" filler; default-shadcn-looking cards; AI-generated imagery; student framing.
- **Required:** all copy written from his actual repos, in his voice, user-approved; real screenshots with real data; real numbers (vessels, latency, GPU hours); asymmetric editorial grid; serif/mono pairing; hairline rules.
- **The test for every element:** "would a human who actually did this work have made this?"

## 9. Architecture & implementation shape

- New **public repo `portfolio`** (this repo). Next.js App Router + TS + Tailwind v4.
- **Content model:** case studies = MDX in `/content`; projects/certifications/links in ONE typed data file (`/content/data.ts`) — adding a project later = editing data, not layout.
- `/components/fx` = vendored animation components (owned, restyled).
- **OG images** via `next/og` per page — links unfurl professionally on LinkedIn.
- **SEO:** Person + article JSON-LD, sitemap, per-page metadata.
- **Performance budget:** Lighthouse ≥ 95 all categories; `next/font` self-hosted (no CLS); `next/image` everywhere; JS minimal (animation layer only).
- **A11y:** WCAG AA contrast, full keyboard nav, reduced-motion.
- **Deploy:** Vercel free tier, push-to-deploy from `main`, **free vercel.app subdomain for v1** (decided; custom domain attachable later with redirects). Vercel Analytics (free).

## 10. Beyond the site (same story, three surfaces)

- **GitHub curation:** pin the 6 real projects (CGPO, parsel, AQI-Dashboard, agri-hub-policy, FL, ANN_Project); coursework/practicals repos stay unpinned; rewrite profile README to match site thesis (keep Market Pulse auto-updater — it's good).
- **LinkedIn:** Featured section links the three case studies + site.
- Links inventory: GitHub `Vru-Jain` · LinkedIn `/in/vru-jain` · StackOverflow `users/22717445` · email `vrushabhjain2016@gmail.com` · live: `cgpo-project.vercel.app`, `aqi-dashboard-eight.vercel.app` · CGPO paper PDF in repo `LogBook/`.

## 11. Content inputs (received 2026-07-07, except where noted)

### Certifications — files in `/Certificates` (originals; web derivatives generated at build)

| # | Certificate | Issuer | Date | Notes |
|---|---|---|---|---|
| 1 | Financial Markets — **with honors** | Yale University (Robert J. Shiller) via Coursera | Oct 2023 | Strongest finance/quant signal (JPMC/Citi). Verify: `coursera.org/verify/XCHPWFC4BD5V` |
| 2 | Career Essentials in Data Analysis | Microsoft × LinkedIn | Mar 2023 | Skills: Data Analysis, Visualization, Analytics |
| 3 | SS&C Blue Prism RPA Professional Certificate | SS&C Blue Prism via LinkedIn Learning | Mar 2023 | Ties to the automation/Martech story |
| 4 | Crash Course on Python | Google via Coursera | Jun 2021 | Entry-level, oldest — candidate to omit from site (curation question below) |
| 5 | Climate Skills — Seeds for Transition India | British Council × HSBC (at HSNC University) | Nov 2025 | Participant cert. Planned as About one-liner (§6.6), NOT in certifications list |

### Photos — files in `/images`

- `1G2A9557.JPG` — 6000×4000, speaking with mic at **UK-India Advanced AI Bootcamp** (Network Science × UK Government). **Decided 2026-07-07: he presented there** — this is the About-page image; caption says he presented at the bootcamp. Also earns a mention in About copy.
- `WhatsApp Image 2024-07-02...jpg` — 640×640 B&W waterside portrait. Fits the desaturated editorial treatment; resolution caps it at small display sizes (~300px max).

**Asset policy:** originals in `/Certificates` and `/images` stay **untracked** (repo goes public; no raw 5.8MB originals or full-res certificate scans in history). Build step produces optimized derivatives into `public/`.

### Curation decisions (user, 2026-07-07)

- **Certifications on site: strongest 3 only** — Yale Financial Markets (with honors), Microsoft Data Analysis, SS&C Blue Prism RPA. Google Python omitted. British Council stays an About one-liner.
- **Bootcamp photo: use it; he presented** at the UK-India Advanced AI Bootcamp — About-page image with "presented" caption.

### Still pending

1. **CV PDF** for `/cv.pdf` — not delivered as of 2026-07-07. Drop-in file; does not block planning or build. Wire the CV link to `/cv.pdf` regardless; add file when it arrives.

## 12. Next step

User reviews this spec → then invoke **superpowers:writing-plans** to produce the implementation plan. Implementation only after that plan exists.

---

## 13. v2 redesign — "Monograph in a ruixen frame" (2026-07-10, supersedes §5, §7, and the 2026-07-08 amendment)

**Trigger:** user verdict — the built site still reads generic/"vibecoded" despite §8's guardrails. Diagnosis: the guardrails ban clichés but the *chosen ingredients* are themselves the 2024–26 AI-portfolio kit: Fraunces + Inter + Geist Mono, mono `01 02 03` section numbers, uppercase tracked kickers, floating dock, sticky-footer reveal, blur-fade/cut-reveal motion set. Passing §8 while using these still pattern-matches to generated sites.

**Base reference (user-chosen):** the ruixen portfolio (`portfolio-ruixens-projects.vercel.app`) — narrow centered column, hairline dividers, quiet text header, live GitHub data, compact project cards, near-monochrome. We adopt its skeleton and quietness; the voice, type, and signature elements below are ours.

### 13.1 Typography (replaces §5 type)

- **Charter** (Matthew Butterick's free webfonts; `next/font/local`, files committed) for everything: name, headings, body, links, buttons.
- **Iosevka** (OFL; two weights, subset) strictly for *data*: IST clock, dates, stack lists, metrics, status line. Never decorative — no uppercase tracked kickers, no mono section labels anywhere.
- Body 18px / 1.6 / 65ch. Fraunces, Inter, Geist Mono removed entirely.

### 13.2 Color (replaces §5 color)

- Paper `#FAFAF8` + ink `#1A1A1A` + hairline only. **No accent color** — navy demoted to nothing; rubric red considered and rejected (user: overused by generated sites).
- **Rule: color is reserved for live data.** The only chromatic elements on the site are the GitHub contribution graph's green and the footer status dot. Links underline in ink; thesis emphasis is italic, not colored.

### 13.3 Layout & structure

- **Home = single centered column (~680px)**, sections separated by hairline rules (replaces the 1100px asymmetric grid on home only).
- **Header:** wordmark left, `Work · About · CV` text links right. Not sticky. Dock deleted.
- **Hero (title-page inversion):** name set small as a byline; the **thesis is the largest text on the site**, Charter roman; "run in production" italic. Links become one plain sentence ("GitHub, LinkedIn, CV, or email me"), real underlines. No load animation.
- **Selected Work:** ruixen-style compact cards, monograph-voiced — uniform framed screenshot (§5 imagery treatment: identical radius, hairline border, subtle shadow), Charter project name, one-line tagline, single Iosevka metric line (e.g. `22 min → 40 sec`). Whole card is the link. (Table-of-contents/leader-dots concept dropped — user 2026-07-10.)
- **Contribution graph:** Vru-Jain's real GitHub contributions, fetched/snapshotted at build, restyled to sit on paper. One of only two colored elements.
- **Certificates promoted to visual content:** the 3 curated certificate scans (Yale PDF rasterized; Microsoft, Blue Prism PNGs) shown as framed images in About — same uniform frame as screenshots — each linking to its verification URL. Pipeline: `scripts/images.mjs` extended, `Certificates/` → `public/certificates/` (originals stay untracked).
- **Footer = colophon:** "Set in Charter & Iosevka. Built in Mumbai." + IST clock + live status line + socials. Sticky-reveal deleted.
- **Case studies:** keep wider shell; §6.3 margin asides become true Tufte-style sidenotes in the margin on desktop. Reading surface stays animation-free.

### 13.4 Motion (replaces §7)

- `components/fx` emptied: vertical-cut-reveal, text-effect, blur-fade, scramble-hover, letter-swap, number-ticker, sticky-footer, dock, hover-peek all deleted (incl. uncommitted dock work — superseded).
- Remaining motion: hover underline/color transitions and focus styles only. Stillness is the signature.

### 13.5 Misc

- OG images re-set in Charter to match.
- "Pronounce my name" feature considered, skipped (user 2026-07-10).
- §8 guardrails still apply, plus new bans: Fraunces/Inter/Geist-Mono stack, mono numbered sections, floating docks, cursor-chasing previews, accent-colored links.

### 13.6 Next step

User reviews this v2 → **superpowers:writing-plans** → implement: fonts → layout restructure → deletions → live-data elements → certificates.
