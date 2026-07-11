# Product

## Register

brand

## Users

Primary: recruiters and hiring managers at banks/big tech/AI teams, skimming for about 45 seconds to decide whether to move Vrushabh forward. Secondary: freelance/consulting clients. Tertiary: dev community and GitHub visitors. They arrive from a resume link, LinkedIn, or GitHub profile, so the site has to reconcile "AI Engineer" and "Quant Developer" framings rather than pick one.

## Product Purpose

A personal portfolio: "an engineer's monograph." It presents three shipped, in-production projects (NAUTOS, CGPO, Parsel) as real work built for people who depend on it, not a demo reel. Success is a recruiter reading the thesis, skimming three case-study cards, and clicking through to a real GitHub repo or live deploy within the first screen.

## Brand Personality

Restrained, editorial, still. Three words: quiet, precise, unhurried. Voice is factual and first-person, never "passionate about crafting scalable solutions" filler. The signature idea is "stillness is the signature": the whole site earns its calm by having real production numbers and real screenshots instead of decoration. Typography and real data carry the design; color and motion are rationed, not absent.

## Anti-references

The full AI-portfolio fingerprint kit is explicitly banned: Fraunces/Inter/Geist Mono as the identity stack, purple/teal gradient meshes, glassmorphism, emoji section headers, icon+title+blurb 3-col feature grids, mono `01 02 03` numbered sections, uppercase letterspaced mono kickers as decoration, floating macOS-style docks, cursor-chasing image previews, sticky-footer reveals, scramble/blur-fade/cut-reveal motion kits sprinkled everywhere, rubric-red or default-navy "safe" accents, fake metrics, and placeholder testimonials. The v1 build shipped several of these (Fraunces, a navy accent, a floating dock, scramble hovers) and they were deliberately torn out in the v2 "monograph" redesign.

## Design Principles

- Real data over decoration: live GitHub contribution graph, real certificate scans, real project numbers, never invented metrics.
- Color is reserved for live data (contribution-graph greens, one status dot), not for branding or emphasis.
- One signature moment, not a kit: spend the whole motion budget deliberately rather than animating every section identically.
- "Would a human who actually did this work have made this?" is the test for every element.
- The word "student" never appears; he is a graduated, employed engineer.

## Accessibility & Inclusion

WCAG AA target, full keyboard navigation, every animation respects `prefers-reduced-motion` (degrades to instant/static, never removed content). Light mode only by deliberate choice (v1 decision, still true).
