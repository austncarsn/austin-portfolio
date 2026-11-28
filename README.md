# Austin Carson Website

This repository contains the production source for [austincarson.dev](https://austincarson.dev/). The public entry displays an isolated maintenance page while the original application, content, routes, assets, and styles remain preserved. The `production` branch is the authoritative source for the maintenance site and subsequent reviewed releases.

## Prerequisites

Install Node.js 24 and the dependencies recorded in `package-lock.json`. Use a Vercel account with access to team `handoff-iq` for deployment operations.

## Project Identity

| Item | Value |
| --- | --- |
| Repository | `austncarsn/austin-portfolio` |
| Production branch | `production` |
| Vercel project | [austincarson-dev-production](https://vercel.com/handoff-iq/austincarson-dev-production) |
| Project ID | `prj_0hBEDXuwHMl2ltqUiri7SaTf092y` |
| Team ID | `team_uyZfYX3TzGWcg7Ya6l8nQFDO` |
| Public domain | `austincarson.dev` |

Vercel is connected to this repository and tracks `production` for production deployments. GitHub also uses `production` as its default branch. `PROJECT_IDENTITY.json` records the stable project identifiers. The earlier `main` and feature branches remain historical source. The backup branch `backup/production-before-maintenance-2026-11-28` preserves the recovered source before the maintenance entry.

## Local Procedure

1. Clone this repository and check out `production`.
2. Run `npm ci --no-audit --no-fund`.
3. Run `npm run dev` to inspect the maintenance entry locally.
4. Create a separate branch for redesign work.
5. Run `npm run lint`, `npm run typecheck`, and `npm run build` before requesting review.
6. Review a Vercel preview before releasing a redesigned interface.

The production source checks run the installation, lint, typecheck, and build commands for changes to `production` and pull requests targeting that branch. A pull request is a proposed branch change reviewed before merging. For example, a redesign branch should propose its changes to `production`.

## Preservation

`preserved/index.html` contains the former application entry. `src/` retains the original React application. `public/` retains the original public assets. `REDESIGN_HANDOFF.md` documents source recovery and rollback procedures.

The separate Next.js storefront remains in its original checkout and local backup. It is not part of this Vite deployment. Generated build output and the separately ignored Remotion project remain in the complete production archive.

## Deliverables

- Recovered production source and maintenance entry: complete.
- Backup branch and historical branches: complete.
- Production source check workflow: complete.
- Redesigned interface: pending review.

## Open Items

The confirmed direction is a portfolio with an integrated storefront and shared contact address `austncarsn@gmail.com`. `docs/redesign/BRIEF.md` records the proposed structure and remaining decisions. Existing content claims and external project availability require validation before republication. Legacy visual tests still target the former interface and do not run in the production source check workflow. The package permits newer Node.js versions than the Node.js 24 project setting; the prior Vercel build selected Node.js 26.13.1.
