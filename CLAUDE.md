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
- No em dashes in site copy, ever (tested in tests/data.test.ts). Rewrite with commas, colons, or periods.
- Type: Charter for everything; Iosevka strictly for data (clock, dates, stacks, metrics, status). Never decorative mono, never uppercase tracked labels.
- Color is reserved for live data: the contribution graph and the footer status dot are the only chromatic elements. No accent color exists.
- Motion: hero rise on load, one-time scroll reveals on home sections (components/reveal.tsx), the contribution-graph sweep, and hover/focus transitions. Everything ≤500ms, once, strong ease-out, honoring prefers-reduced-motion. No scramble/blur/cut-reveal kits.
