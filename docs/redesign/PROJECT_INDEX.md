# Personal homepage and project index

The homepage introduces Austin, offers a direct email link, and displays the studio shelf. The full catalog lives at `/work`. The `/projects` alias and old homepage section links open the same index. Individual case studies still use `/work/<slug>`.

## Changing projects

1. Edit the records in [projects.ts](../../src/data/projects.ts). Keep a published slug when revising its project so existing links still work. The count, search results and case study routes follow the data.
2. Check the project category in [projectContent.ts](../../src/redesign/projectContent.ts). Each category belongs to one filter group. The `featuredSlugs` list sets the leading rows and the remaining projects follow source order. The same sequence drives Next project.
3. Add screenshots with alt text and captions when available. Run `python3 scripts/optimize-portfolio-images.py` after changing a lead image. The index uses the generated thumbnails. Expanded previews and case studies keep the original images.
4. Keep live apps as external links unless they support embedding. [projectEmbeds.ts](../../src/redesign/projectEmbeds.ts) lists the embeds.
5. Run `npm test` after editing. The tests cover every recorded project, filter coverage, case study navigation and keyboard access. Update project-specific examples if you replace those entries.

The homepage does not depend on a featured project or import the catalog. To revise the personal introduction, see [Hero.tsx](../../src/redesign/Hero.tsx). Check the page description in `index.html`, the biography in `src/redesign/content.ts` and the link preview in `public/assets/social/studio.png` when the copy changes.

## Design review

| Finding | Change | How to check |
| --- | --- | --- |
| Three homepage previews repeated the catalog. | The introduction leads to one Projects link. The project code and images load on demand. | Open the homepage in a fresh browser context and check the network requests. At 390 pixels wide the full page shrank from 2,347 to 931 pixels. |
| The wheel menu obscured About and Contact. | All five destinations remain visible. The header wraps on small screens. | Tab through the header at 320 pixels and at desktop widths. |
| The search field was hard to distinguish. | Its border now has 3.48 to 1 contrast in light mode and 4.50 to 1 in dark mode. | Check the border against the page background in both themes. |
| Project controls contained more text than their accessible names. | Each title acts as the button. Its category supplies the description. | Click a thumbnail, use the arrow keys and press Enter to open another project. |
| Back to projects lost the current filter. | The return link keeps the search and category and restores keyboard focus. | Start at `/work?category=design-systems&q=Korwin`, open the case study and return. |

The illustrated shelf, Talivo fonts, AC monogram and Gazpacho remain part of the studio identity. Reduced motion shows Gazpacho at rest. The shelf artwork is intentional and remains in place after review of the Impeccable illustration advisory.

## Verification

Use Node.js 24 and the project lockfile. Run `npm run lint`, `npm run typecheck`, `npm run build`, `npm test` and `npm run test:visual`. The responsive tests use Chromium, Firefox and WebKit in both themes. A separate check exercises a filtered index at 320 pixels with text up to 200%.

The focused Uncodixfy check accepts file paths, for example `npm run check:uncodixfy -- src/redesign/hero.css src/redesign/project-slides.css src/redesign/styles.css`. The repository-wide scan also checks historical styles, standalone exhibits, documentation and the film player.

Production is a separate release. The public deployment contained changes beyond the default branch when this review began. This branch carries forward the deployed shelf assets, About text, and standalone PromptVault route.
