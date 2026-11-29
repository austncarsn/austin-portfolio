# Portfolio Publication Audit

The November 29, 2026 audit prepares the existing portfolio for its first public release on austincarson.dev. The publication request authorizes replacing the maintenance page after verification. The histology slides, Talivo typography, shelves, Gazpacho, studio collection, and film theater remain part of the portfolio.

## Prerequisites

The source repository is `austncarsn/austin-portfolio`. The Vercel project is `austincarson-dev-production`, ID `prj_0hBEDXuwHMl2ltqUiri7SaTf092y`, under team `team_uyZfYX3TzGWcg7Ya6l8nQFDO`. The production branch is `production`. Node.js `24.x` is required.

## Findings and Changes

| Finding | Change | Status |
| --- | --- | --- |
| The featured projects had the same emphasis as the rest of the catalog. | The first three slides now use larger previews above their labels on desktop and mobile. | complete |
| Closed cases required opening before their purpose became clear. | Every case now includes its existing project summary and a visible exploration label. | complete |
| Case navigation disagreed with the index order. | The index, catalog numbers, and next-project link use one ordered project list. | complete |
| Case pages lacked a visible distinction between prototypes and finished work. | Existing project type and status now appear beneath the introduction. | complete |
| Generic screenshot captions replaced more specific source captions. | Case pages retain the existing project-specific captions. | complete |
| Long case pages needed clearer section breaks. | Section rules and a stationary desktop facts column improve scanning. The facts column returns to normal flow on mobile. | complete |
| The preview blocked indexing. | Vercel production builds emit indexable HTML, robots.txt, and a sitemap with 37 routes. Preview builds retain noindex and disallow crawling. | complete |
| Shared links lacked basic public metadata. | Canonical and Open Graph metadata identify austincarson.dev. Project navigation updates page metadata. | complete |

## Verification

1. Run `npm run lint` with Node.js 24.
2. Run `npm run build` to verify TypeScript and the preview build.
3. Run `npm test` for functional behavior in Chromium, Firefox, and WebKit.
4. Run `npm run test:visual` for 375, 768, and 1440 pixel layouts in light and dark themes.
5. Run `VERCEL_ENV=production npm run build` and inspect the generated robots metadata, robots.txt, and sitemap.xml.
6. Merge the verified change into `production` and inspect the Vercel deployment result.
7. Verify austincarson.dev, direct project routes, the film theater, studio pages, and preserved assets.

The final deployment identifiers and verification results are recorded in the workspace publication report after release. Native Safari and physical devices are separate from the WebKit automation checks.

## Reversible Backup

`backup/portfolio-before-launch-2026-11-29` preserves `e292985d8fad47f47017fff6ffa5687e2a56f18b`. `backup/maintenance-before-launch-2026-11-29` preserves `7f5468394df351a6ec5f7a243c46e47745d4955e`. Both branches were pushed before editing. The maintenance deployment is `dpl_AThQQWxrx4cqi9ebCmcob9bqWv4z`.

## Deliverables

- Layout and case refinements: complete.
- Publication metadata and source backups: complete.
- Production deployment and live verification: in progress.

## Open Items

Project authorship details, measured outcomes, and dates remain [unknown] where the source lacks evidence. The Obsidian profile image remains pending review. The crystal banana remains deferred. Talivo 0.10.3 remains the existing development candidate. The film collection retains its documented provenance limits. Search engines and social previews may need JavaScript to read route-specific metadata.
