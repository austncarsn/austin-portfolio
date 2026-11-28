# Claude project memory

This repository is Austin Carson's portfolio: a multi-route site built with React 18, Vite,
TypeScript, Tailwind CSS (utilities only — most styling lives in `src/styles/globals.css` and
CSS modules), Framer Motion, and react-router-dom v6.

## Architecture facts (verified 2026-07)
- Routes live in `src/App.tsx`: `/` (Hero, Projects, AISystems, Footer), `/work`,
  `/work/:projectId` (case studies), `/history`, `/workbench`, `/playbook`.
- Typography: Inter variable (400–900) loaded via `<link>` in `index.html` — not
  `@fontsource/inter`, and not a CSS `@import`. Font roles are CSS variables
  (`--font-display`, `--font-body`, etc.) defined in `globals.css`. The former "Raptor"
  trial-licensed display font was retired; do not reintroduce unlicensed fonts.
- Dark mode is class-based on `<html>`, controlled from `src/App.tsx`, with a pre-paint
  inline script in `index.html` to prevent theme flash.
- The hero name uses the `.hc-name` class; keep name styling on that class, not the `h1` rule.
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
- Keep the visual system minimal: near-white/near-black palette, strong typography,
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

Automated tests are **not configured**. `npm run test` is a temporary placeholder that
prints a notice and exits 0. It does not provide real coverage. Do not treat a passing
`test` run as meaningful validation. Vitest is deferred until there is logic worth testing.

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
