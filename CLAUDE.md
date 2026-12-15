# portfolio

Vrushabh Jain's portfolio site (v3.1, 2026-12-16): cool paper page, dark stages for the interactive parts, results first. Light mode only.

- Current spec: docs/superpowers/specs/2026-12-16-semantic-map-redesign.md (its "Amendment v3.1" section is the live visual system)
- Plan and ledger: docs/superpowers/plans/2026-12-16-semantic-map-redesign.md
- History: docs/superpowers/specs/2026-07-06-portfolio-design.md (v1/v2), 2026-09-03-show-not-tell-work-cards-design.md (§5 = why Parsel has no screenshot; still true)

## Commands
- `npm run dev` / `npm run build` / `npm test` / `npm run lint`
- `npm run images` — regenerate public/ derivatives from images/ and Certificates/
- `npm run contributions` — refresh the committed GitHub-contributions snapshot

## Rules
- ALL structured content lives in content/data.ts — add projects/certs there, never in layout.
- Case studies: app/work/<slug>/page.mdx wrapped in <CaseStudyShell>.
- /images and /Certificates are untracked originals. Never commit them. app/fonts IS committed (with licenses).
- Type: Archivo for headings (wide, `[font-stretch:112%]`+) and body; Iosevka strictly for data (numbers, dates, data lines). Never decorative mono, never uppercase tracked labels.
- Colour has meaning, never decoration: cobalt = checked / result / tuned model; red = hostile input / base model / failure. Neutral ideas stay neutral. On the dark stage use the `-lt` tones (cobalt-lt, red-lt); plain cobalt and red fail contrast there.
- Every chart's server render is its result (progress defaults to 1); motion only travels toward the truth.
- No Sharpe figure for CGPO anywhere, including inside screenshots (2026-12-03 audit). No NAUTOS.
- Plates are AI-generated (agy) and always captioned "Illustration, AI-generated."

## Voice
- The word "student" must not appear in site copy (tested in tests/data.test.ts).
- No em dashes in site copy, ever (tested in tests/data.test.ts). Rewrite with commas, colons, semicolons, or periods.
- No marketing buzzwords: streamline, empower, leverage, unleash, seamless, world-class, enterprise-grade, next-gen, cutting-edge, game-changer, revolutionize, "passionate about", "crafting scalable solutions". If a sentence could describe any project, rewrite it to describe this one specifically.
- Real data over decoration: every number, screenshot, and claim ties to something checkable, with its source named in content/data.ts. Never invent a metric; mark unconfirmed facts with an INTERVIEW/TODO comment rather than guessing.
- First-person, factual, technical register, not a marketing one. Don't reach for "serious statement, then punchy short rebuttal" as a repeated stylistic tic; that cadence is a known AI-writing tell.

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

Current motion, each tied to a meaning: the 3D map (components/site/map-scene.tsx, physics in lib/map-physics.ts) assembles on load and answers the pointer; the pinned results stage crossfades and its charts scrub from start to result (components/site/results.tsx); the injected line dissolves into particles (components/charts/injection-stream.tsx); plates open as an aperture; the REANA branches draw into main; the contribution graph sweeps once. The 3D loop sleeps at rest and off screen; three.js is code-split and only loads where it runs.
