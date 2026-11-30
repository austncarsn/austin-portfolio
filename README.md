# Austin Carson Website

This repository contains the production source for [austincarson.dev](https://austincarson.dev/). The `production` branch displays an isolated maintenance page. The `redesign/portfolio-storefront` branch contains the editorial portfolio and inquiry-only storefront preview. The `production` branch is the authoritative source for the maintenance site and subsequent reviewed releases.

## Prerequisites

Use Node.js 24.15.0 from `.nvmrc` and the dependencies recorded in `package-lock.json`. Use a Vercel account with access to team `handoff-iq` for deployment operations.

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

1. Clone this repository and check out `redesign/portfolio-storefront` to review the redesign.
2. Run `nvm install` and `nvm use` if Node Version Manager is installed.
3. Run `npm ci --no-audit --no-fund`.
4. Run `npm run dev` to inspect the redesign locally.
5. Keep redesign changes on the preview branch.
6. Run `npm run lint`, `npm run typecheck`, `npm run build`, `npm test`, and `npm run test:visual` before requesting review.
7. Review a Vercel preview before releasing a redesigned interface.

The production source checks run the installation, lint, typecheck, and build commands for changes to `production` and pull requests targeting that branch. A pull request is a proposed branch change reviewed before merging. For example, a redesign branch should propose its changes to `production`.

## Preservation

`preserved/index.html` contains the former application entry. `src/App.tsx`, `src/components/`, and `src/styles/` retain the original React application. `src/redesign/` is the isolated new entry. The reference pages and Signal Arcade exhibit load the original app separately. `preserved/structure-preview.html` retains the approved outline. `public/` retains the original public assets. `REDESIGN_HANDOFF.md` documents source recovery and rollback procedures.

The separate Next.js storefront remains in its original checkout and local backup. Its eight showcase records and images are copied into the new Vite interface. The original checkout and payment code are not used. Generated build output and the separately ignored Remotion project remain in the complete production archive.

## Deliverables

- Recovered production source and maintenance entry: complete.
- Backup branch and historical branches: complete.
- Production source check workflow: complete.
- Redesigned interface: pending review.

## Open Items

Featured projects, final bio, and project copy remain pending review. The Obsidian profile uses the verified dark cameo image stored as `public/storefront/tulip-relief.webp`. Historical metrics are not published as verified outcomes. The retained reference pages use their original design. Existing dependency deprecation warnings and stale Browserslist data remain. Legacy screenshot specifications and images remain preserved; the active tests target the redesigned pages and capture review screenshots without asserting pixel baselines. Production release and removal of preview `noindex` metadata remain pending review.
