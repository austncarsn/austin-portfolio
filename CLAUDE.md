# Claude project memory

This repository is Austin Carson's portfolio: a multi-route site built with React 18, Vite,
TypeScript, Tailwind CSS (utilities only — most styling lives in `src/styles/globals.css` and
CSS modules), Framer Motion, and react-router-dom v6.

## Architecture facts (verified 2026-12-21)
- `index.html` loads `src/specimen/main.tsx`, the H&E specimen site. Routes live in
  `src/specimen/App.tsx`: `/`, `/work`, `/work/:projectId`, `/type`, `/shrimps`, `/films`, `/shop`,
  `/shop/:slug`, `/contact` (`/about` redirects to `/contact`). `/history`, `/playbook` and
  `/workbench` still load the archived `src/App.tsx`. `src/redesign/` is the previous
  launch, kept for rollback; it is no longer the entry.
- Design rules and tokens: `docs/design.md`. All specimen styling is in
  `src/specimen/specimen.css`; use its tokens, not new values.
- Typography: Austin's own fonts, self-hosted. Eosin 0.14 in
  `public/assets/fonts/eosin-0.14.0` (Talivo was renamed Eosin) and Hematoxylin 0.340 in
  `public/assets/fonts/hematoxylin-0.340`. Do not add Inter, Google Fonts or unlicensed fonts.
  Hematoxylin has no bold cut; keep `font-synthesis: none`.
- Light theme only on the specimen site.
- `assets-src/` holds font/image masters, backups, and unused artwork. Everything in
  `public/` ships verbatim in deploys — never put oversized originals or backups there.
  Generate optimized web derivatives (webp) into `public/` from `assets-src/` masters.

## Default behavior
- Work in small, focused increments.
- Explain the plan briefly before changing code.
- Name the files you expect to edit.
- Prefer surgical edits over broad rewrites.
- Preserve the current architecture unless the task clearly requires structural change.

## Project-specific rules
- Do not add new routes or pages unless explicitly requested.
- Add or edit project entries only in `src/data/projects.ts`.
- New projects must fill `slug`, `title`, `category`, `label`, `description`, `learned`,
  `url`, and `filterTags` (drives the Work section filters — no regex matching).
- Reuse existing patterns before adding new abstractions.
- Do not add new dependencies unless they materially simplify the work and have been
  approved. Animation is `framer-motion` only — do not add the `motion` package back.
- Follow `docs/design.md`: paper and ink with the two stain accents, strong typography,
  restrained motion. No gradients, glassmorphism, or gimmick hover effects.

## Code standards
- Keep TypeScript strict and avoid weakening types.
- Preserve semantic HTML and accessible interactions.
- Keep components readable and composable.
- Avoid unrelated file churn.

## Validation
After meaningful changes, run all three — all must pass before shipping:
- `npm run build` — tsc type check + Vite production build
- `npm run typecheck` — standalone `tsc --noEmit`
- `npm run lint` — ESLint across `src/**/*.{ts,tsx}`

Playwright covers the specimen site: `npm test` runs `tests/specimen.spec.ts` (routes,
navigation, filters, forms) and `npm run test:visual` runs `tests/specimen-layout.spec.ts`
(no overflow, 13px text floor, real fonts loaded, contrast). The older `redesign*` and
`visual` specs test the retired launch and are not matched by the config.

If a command fails:
- identify the actual root cause
- fix the smallest thing that resolves it
- rerun the relevant checks

## Output expectations
At the end of a task:
1. Summarize the change.
2. List files touched.
3. Report verification results.
4. Call out any risks, tradeoffs, or follow-up work.
