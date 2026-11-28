# Personal Website Redesign Handoff

The maintenance entry is standalone semantic HTML with black text, a white background, and system typography. The original application, route definitions, assets, content, data, and styles remain preserved. The separate Next.js storefront has a separate backup.

## Prerequisites

Use the authenticated Vercel account `austncarsn` with access to `handoff-iq`. Use a Node.js version accepted by `scripts/check-node-version.mjs` and install the locked dependencies with `npm ci`.

## Production Identity

The domain `austincarson.dev` belongs to project `austincarson-dev-production`, project ID `prj_0hBEDXuwHMl2ltqUiri7SaTf092y`, team ID `team_uyZfYX3TzGWcg7Ya6l8nQFDO`. The project was formerly named `personal-website`. Its stable project ID did not change.

Open [the production project dashboard](https://vercel.com/handoff-iq/austincarson-dev-production). This project is saved as a Vercel favorite. `PROJECT_IDENTITY.json` records the current name, domain, project ID, and team ID. The local `.vercel/project.json` links this redesign checkout to the same project.

The previous production deployment is `dpl_DH8Top869FzteaNN5JZkGib5WsXA`, at `personal-website-l8bmij9aj-handoff-iq.vercel.app`. Vercel records source `cli`, repository `austncarsn/austin-portfolio`, branch `ci/add-github-actions`, and commit `e1a9dc5b1282373141954c4909963bd170165b5b`. The project has no active Git connection. The deployed source differs from that commit and from the original local working directory.

All 310 deployed source files were recovered and matched to their Vercel SHA-1 checksums. A checksum is a content fingerprint used to confirm that files match. For example, `preserved/production-file-tree.json` records each deployed file and its fingerprint.

## Preserved Material

The exact production source is archived in `../personal-website-production-before-maintenance-2026-11-28.tar.gz`. The unchanged local working directory is archived in `../personal-website-local-before-maintenance-2026-11-28.tar.gz`. The separate storefront is archived in `../austin-carson-storefront-before-maintenance-2026-11-28.tar.gz`. `../backup-manifest.json` records archive checksums and exclusions.

The local branch `backup/production-before-maintenance-2026-11-28` preserves the recovered application source. The complete production archive also contains generated build output and the separately ignored Remotion project. The branch `maintenance/2026-11-28` contains the maintenance entry and this handoff.

## Maintenance Entry

`index.html` displays the maintenance message. It does not load `src/main.tsx`, `src/App.tsx`, global styles, custom fonts, theme initialization, navigation, or animations. `preserved/index.html` contains the exact former HTML entry.

`vercel.json` remains unchanged. Its existing fallback serves the maintenance entry for application paths. Route definitions remain in `src/App.tsx`. Static files under `public/` retain their paths and contents.

## Redesign Procedure

1. Confirm the GitHub repository and branch that will hold the current recovered source. The historical repository is `austncarsn/austin-portfolio`, but its recorded commit does not match the recovered production source.
2. Publish the preserved backup branch and current maintenance source to the confirmed repository. Verify that the remote files match this checkout before enabling automatic Vercel deployments.
3. Connect the verified repository to project `prj_0hBEDXuwHMl2ltqUiri7SaTf092y` and select the intended production branch.
4. Create a new working branch from `maintenance/2026-11-28`.
5. Review the preserved route definitions in `src/App.tsx` and content in `src/data/`. Confirm the replacement page structure and the separate storefront's role before implementation.
6. Implement the replacement entry and visual styles on the new branch.
7. Reconnect the application entry only when the replacement interface is ready for review.
8. Run `npm run lint`, `npm run typecheck`, and `npm run build`.
9. Verify the replacement interface at desktop and mobile widths.
10. Create and inspect a Vercel preview before promoting a redesign to production.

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

The authoritative GitHub repository and production branch remain [unknown]. The current source is local and Vercel has no active Git connection. The redesign itself remains pending review. Deployment identifiers and final validation results are recorded in `../DEPLOYMENT_REPORT.md`. Current Vercel organization details are recorded in `../VERCEL_PROJECT_REFERENCE.md`.
