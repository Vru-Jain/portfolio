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
