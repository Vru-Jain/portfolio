# portfolio

Vrushabh Jain's portfolio site. Editorial-minimal, light mode only.

- Spec (all design decisions): docs/superpowers/specs/2026-07-06-portfolio-design.md (§13 = current visual system)
- Work cards & motion: docs/superpowers/specs/2026-09-03-show-not-tell-work-cards-design.md (§5 = why Parsel has no screenshot; do not undo)
- Plans: docs/superpowers/plans/2026-07-07-portfolio-site.md (v1 build), docs/superpowers/plans/2026-07-10-v2-monograph-redesign.md (v2 reskin)

## Commands
- `npm run dev` / `npm run build` / `npm test` / `npm run lint`
- `npm run images` — regenerate public/ derivatives from images/ and Certificates/
- `npm run contributions` — refresh the committed GitHub-contributions snapshot

## Rules
- ALL structured content lives in content/data.ts — add projects/certs there, never in layout.
- Case studies: app/work/<slug>/page.mdx wrapped in <CaseStudyShell>.
- /images and /Certificates are untracked originals. Never commit them. app/fonts IS committed (with licenses).
- Type: Charter for everything; Iosevka strictly for data (clock, dates, stacks, metrics, status). Never decorative mono, never uppercase tracked labels.
- Color is reserved for live data: the contribution graph and the footer status dot are the only chromatic elements. No accent color exists.

## Voice
- The word "student" must not appear in site copy (tested in tests/data.test.ts).
- No em dashes in site copy, ever (tested in tests/data.test.ts). Rewrite with commas, colons, semicolons, or periods.
- No marketing buzzwords: streamline, empower, leverage, unleash, seamless, world-class, enterprise-grade, next-gen, cutting-edge, game-changer, revolutionize, "passionate about", "crafting scalable solutions". If a sentence could describe any project, rewrite it to describe this one specifically.
- Real data over decoration: every number, screenshot, and claim ties to something checkable. Never invent a metric; mark unconfirmed facts with an INTERVIEW/TODO comment rather than guessing.
- First-person, factual, technical register, not a marketing one. An occasional short punchy line is fine as genuine voice (the home pull-quote is an actual quote of his), but don't reach for "serious statement, then punchy short rebuttal" as a repeated stylistic tic — that cadence is a known AI-writing tell.

## Motion
Purposeful animation is welcome here and in future frontend work on this project — this rule exists to keep motion tasteful, not to cap how much of it there can be. Before adding an animation, it should be motivated (hierarchy, feedback, storytelling, or a state change), not decoration for its own sake.

Hard bans (the specific AI-portfolio tells, not animation in general):
- The v1 fx kit that got torn out in the v2 redesign: scramble-hover, blur-fade-on-every-section, vertical-cut-reveal, letter-swap-hover, sticky-footer-reveal. Don't recreate these or their equivalents.
- Applying one identical entrance effect to every unrelated section as a reflex ("uniform reflex" — see the site's actual reveal system for the better pattern: real list items stagger individually, static sections don't animate just to animate).
- Bounce/elastic easing on UI transitions; no "everything spins/pulses forever" ambient loops.

Non-negotiable regardless of how elaborate the motion gets:
- `prefers-reduced-motion: reduce` must always have a real fallback (instant/static, never removed content).
- Use real easing curves (ease-out for entrances, not linear or bounce).
- If reaching for something more ambitious than the current site's fades/reveals, that's fine — just apply the emil-design-eng / impeccable judgment (duration fits the moment, not a fixed ceiling; interruptible transitions over restarting keyframes; GPU-cheap properties).

Current examples for reference, not a locked list: hero rise on load (components/site/hero.tsx), one-time scroll reveals with per-item stagger (components/reveal.tsx), the contribution-graph sweep, hover/focus transitions.
