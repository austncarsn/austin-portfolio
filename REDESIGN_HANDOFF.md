# Personal Website Redesign Handoff

The maintenance entry is standalone semantic HTML with black text, a white background, and system typography. The original application, route definitions, assets, content, data, and styles remain preserved. The separate Next.js storefront has a separate backup.

## Prerequisites

Use the authenticated Vercel account `austncarsn` with access to `handoff-iq`. Use a Node.js version accepted by `scripts/check-node-version.mjs` and install the locked dependencies with `npm ci`.

## Production Identity

The domain `austincarson.dev` belongs to project `austincarson-dev-production`, project ID `prj_0hBEDXuwHMl2ltqUiri7SaTf092y`, team ID `team_uyZfYX3TzGWcg7Ya6l8nQFDO`. The project was formerly named `personal-website`. Its stable project ID did not change.

Open [the production project dashboard](https://vercel.com/handoff-iq/austincarson-dev-production). This project is saved as a Vercel favorite. `PROJECT_IDENTITY.json` records the current name, domain, project ID, and team ID. The local `.vercel/project.json` links this redesign checkout to the same project.

The previous production deployment is `dpl_DH8Top869FzteaNN5JZkGib5WsXA`, at `personal-website-l8bmij9aj-handoff-iq.vercel.app`. Vercel records source `cli`, repository `austncarsn/austin-portfolio`, branch `ci/add-github-actions`, and commit `e1a9dc5b1282373141954c4909963bd170165b5b`. That deployment's source differs from the recorded commit and from the original local working directory.

Vercel is now connected to `austncarsn/austin-portfolio` with production branch `production`. The recovered source, backup branch, and maintenance branch are published to that repository. The earlier `main` and feature branches remain unchanged. GitHub's default branch is `production`.

All 310 deployed source files were recovered and matched to their Vercel SHA-1 checksums. A checksum is a content fingerprint used to confirm that files match. For example, `preserved/production-file-tree.json` records each deployed file and its fingerprint.

## Preserved Material

The exact production source is archived in `../personal-website-production-before-maintenance-2026-11-28.tar.gz`. The unchanged local working directory is archived in `../personal-website-local-before-maintenance-2026-11-28.tar.gz`. The separate storefront is archived in `../austin-carson-storefront-before-maintenance-2026-11-28.tar.gz`. `../backup-manifest.json` records archive checksums and exclusions.

The local branch `backup/production-before-maintenance-2026-11-28` preserves the recovered application source. The complete production archive also contains generated build output and the separately ignored Remotion project. The branch `maintenance/2026-11-28` contains the maintenance entry and this handoff.

## Maintenance Entry

On `production`, `index.html` displays the maintenance message. On `redesign/portfolio-storefront`, it loads `src/redesign/main.tsx`. The production maintenance entry does not load `src/main.tsx`, `src/App.tsx`, global styles, custom fonts, theme initialization, navigation, or animations. `preserved/index.html` contains the exact former HTML entry.

`vercel.json` remains unchanged. Its existing fallback serves the maintenance entry for application paths. Route definitions remain in `src/App.tsx`. Static files under `public/` retain their paths and contents.

## Redesign Procedure

1. Fetch `origin/production` from `austncarsn/austin-portfolio`.
2. Create a new redesign branch from `production`.
3. Review the preserved route definitions in `src/App.tsx` and content in `src/data/`.
4. Follow the confirmed direction: portfolio with an integrated storefront. Use `austncarsn@gmail.com` as the shared contact address.
5. Review `docs/redesign/BRIEF.md` and `docs/redesign/site-content-inventory.json` before changing page structure or content.
6. Implement the replacement entry and isolated visual styles on the redesign branch.
7. Reconnect the application entry only when the replacement interface is ready for review.
8. Run `npm run lint`, `npm run typecheck`, and `npm run build`.
9. Verify the replacement interface at desktop and mobile widths.
10. Push the redesign branch and inspect its Vercel preview before merging into `production`.

Every push to `production` creates a production deployment. Keep draft interface work on a separate branch. For example, a branch named `redesign/portfolio-storefront` should be reviewed in a preview before merging.

## Rollback Procedure

1. For an immediate live rollback, run `vercel rollback dpl_DH8Top869FzteaNN5JZkGib5WsXA --scope handoff-iq`.
2. Verify the domain alias and the rendered page at `https://austincarson.dev/`.
3. For a source restoration, copy `preserved/index.html` over `index.html` on a new branch.
4. Run the checks and build before creating a restored preview deployment.

## Deliverables

- Recovered production source and checksums: complete.
- Original local website and storefront backups: complete.
- Isolated maintenance entry: complete.
- Production deployment verification: complete.

## Open Items

The editorial direction and inquiry-only shop are approved. Final featured projects, biography, Obsidian image, project copy, and production release remain pending review. Supporting evidence for historical content claims remains [unknown]. `docs/redesign/BRIEF.md` records the current decisions. The local output folder contains deployment reports and complete backup archives.
