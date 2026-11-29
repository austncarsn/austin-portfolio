# Portfolio and Integrated Storefront Redesign Brief

The confirmed direction is a portfolio with an integrated storefront. The recovered portfolio contains 13 project records, and the separate storefront contains eight showcase pieces. VectorStudio and nine further source-based records bring the preview to 23 projects. See `docs/projects/README.md` for the new documentation and review limits. The approved editorial direction is implemented on the preview branch while the live domain continues to display maintenance.

## Prerequisites

Use `austncarsn/austin-portfolio` as the source repository and `production` as the production branch. Vercel is connected to that repository and branch. Use the verified Vercel project `austincarson-dev-production`, ID `prj_0hBEDXuwHMl2ltqUiri7SaTf092y`. Validate content claims before republication.

## Confirmed Direction

The portfolio remains the primary purpose. The storefront belongs within the same site navigation. The eight existing pieces have `showcase` status and `null` prices in the source catalog, so the first storefront version should present work and support inquiries.

The approved shop uses text inquiry links only. Cart, bag, and checkout are excluded from this release. Every inquiry opens an email draft addressed to `austncarsn@gmail.com`; opening a draft does not send a message.

## Proposed Page Structure

The approved homepage order is intro, work, shop, about, contact. Preserve existing routes and content on the separate preview branch. The reference routes retain their original interface in a separately loaded archive application.

| Route | Purpose | Existing material | Proposed placement |
| --- | --- | --- | --- |
| `/` | Introduction and selected work | Hero, project collection, AI systems, footer | Primary entry |
| `/work` | Full portfolio index | 23 project records | Primary navigation |
| `/work/:projectId` | Individual case study | Existing project routes and screenshots | Linked from project index |
| `/about` | Background, role, and working approach | Confirmed biography content required | Primary navigation |
| `/shop` | Integrated storefront catalog | Eight pieces from The Accents | Primary navigation |
| `/shop/:slug` | Individual piece with images and inquiry action | Existing catalog fields and piece pages | Linked from catalog |
| `/contact` | Consistent portfolio and storefront contact | Existing contact components; confirmed shared address | Primary navigation |
| `/playbook` | Methods and reference material | Existing Playbook page | Secondary navigation |
| `/workbench` | Interface experiments | Existing Workbench page | Secondary navigation |
| `/history` | Previous website versions | Existing SiteHistory page | Secondary navigation |

The storefront title `The Accents` comes from the existing catalog. Its continued use is approved. The proposed About and Contact routes are additions, not replacements for existing project URLs.

## Portfolio Inventory

The following list contains the original 13 records plus the newly identified VectorStudio project in `src/data/projects.ts` (non-exhaustive). The nine later additions are documented in `docs/projects/README.md`. Status values are copied from the source and are not verified statements of current availability. Every screenshot path returned by the source screenshot helper exists locally.

| Project | Existing route | Source status |
| --- | --- | --- |
| VectorStudio | `/work/svg-converter` | In Progress |
| Signal Arcade | `/work/signal-arcade` | Live |
| Austin's Simple Syrup | `/work/simple-syrup-brand` | Prototype |
| English Grammar | `/work/english-grammar-swift` | In Progress |
| PromptVault | `/work/promptvault` | Live |
| Montana Civic Data | `/work/montana-civic-data` | Live |
| AI Text Sanitizer | `/work/ai-text-sanitizer` | Prototype |
| Cookie Mike | `/work/cookie-mike` | Live |
| Cameo Web | `/work/cameo-web` | Live |
| Alien Baby | `/work/alienbaby` | Live |
| The Ironic Precision | `/work/the-ironic-precision` | In Progress |
| East Texas Heritage | `/work/east-texas-heritage` | Live |
| REF/MAKE | `/work/refmake` | Live |
| Cowboy 2050 Demo Shop | `/work/cowboy-2050` | Prototype |

VectorStudio leads the featured row after the user identified `https://image-svg-converter-phi.vercel.app/` as current work. PromptVault and Montana Civic Data remain the companion candidates from the draft. Signal Arcade remains in the full project list. English Grammar, Austin's Simple Syrup, and REF/MAKE have the dedicated `problem`, `myRole`, `approach`, `outcome`, and `nextImprovements` fields populated. Other records may express similar information in different fields and require editorial review.

## Storefront Integration

Keep the existing Vite and React project as the production application. Port the storefront catalog and presentation into isolated modules for the new `/shop` routes. Copy required assets into a dedicated storefront asset directory, preserving the original files and their filenames in the backup.

Use the existing piece names, descriptions, and images as review material. Verify the correspondence between each image and its description before release. For example, `obsidian-profile` currently references `/assets/tulip-relief.webp`; the intended pairing is [unknown].

Use clear showcase and inquiry wording while prices and fulfillment remain [unknown]. Do not enable purchases for this release. For example, a piece with a `null` price uses an inquiry link without a price or purchase action.

## Content Decisions

The confirmed shared contact address is `austncarsn@gmail.com`. The original storefront catalog uses `austincarsn@gmail.com`; update that value in the integrated storefront copy during implementation. The archived original remains preserved.

The following structured metrics require supporting evidence before republication. This is a non-exhaustive claim review because descriptive copy also contains numerical claims.

| Project | Source claim | Evidence status |
| --- | --- | --- |
| PromptVault | Average prompt reuse: `3.2 per session` | [unknown] |
| PromptVault | Copy-to-clipboard rate: `72%` | [unknown] |
| Montana Civic Data | Indexed places: `1,324` | [unknown] |
| Montana Civic Data | Average session length: `3m 14s` | [unknown] |
| Alien Baby | Component examples: `24` | [unknown] |
| Alien Baby | Token variables: `48` | [unknown] |

Preserve these claims in the backup. Omit unsupported claims from new public copy until evidence is supplied or checked. For example, a project can explain its intended outcome without presenting an unverified usage percentage.

The approved visual direction uses warm white `#F7F7F2`, charcoal `#242421`, generous whitespace, large project and piece imagery, and restrained interaction. Existing dark theme support remains available. The main application loads only `src/redesign/styles.css`; the original global styles load only on preserved reference routes and the Signal Arcade exhibit.

The user selected the font developed in the separate Talivo project. The available package is Talivo `0.10.1`; the request spelled the name Talvino. The preview uses Talivo Display Regular for major headings and Talivo Text for reading copy. The exact files and development status are documented in `TALIVO_FONT.md`. Korwin remains a project entry while its inclusion is pending review.

The About page now has a two-paragraph draft based on the confirmed role and documented projects. Final wording remains pending review. Project dates and the final Obsidian image are [unknown]. The Obsidian placeholder remains because the supplied draft permits it and does not confirm removal.

## Implementation Procedure

1. Finish the GitHub and Vercel source connection and verify the maintenance deployment from the `production` branch.
2. Review this page structure and use the confirmed contact address `austncarsn@gmail.com`.
3. Create a redesign branch from `production`.
4. Build a semantic page structure with shared navigation, portfolio routes, and isolated storefront routes.
5. Add verified content and the selected project and piece images.
6. Review the page structure at desktop and mobile widths before choosing the new visual system.
7. Implement the approved visual direction without importing the old global visual layer into the new layout.
8. Run lint, typecheck, build, keyboard checks, responsive checks, and route checks.
9. Deploy the redesign branch to a Vercel preview and verify it independently of the maintenance domain.
10. Review the preview before publishing the redesigned interface.

## Deliverables

- Confirmed portfolio with integrated storefront direction: complete.
- Portfolio and storefront source inventory: complete.
- Approved page structure and inquiry-only shop: complete.
- Editorial homepage, 23 project pages, and eight piece pages: pending review.
- Node.js 24 configuration: complete.

## Open Items

VectorStudio role details, problem statement, and lessons learned are [unknown]. The entry is based on the user-supplied URL, the observed interface, and source commit `54997df26ed1a366d1f53d656506ff7f182bbc51` from `austncarsn/image-svg-converter`. Conversion accuracy was not retested for the portfolio entry. The final featured selection, biography, Obsidian image, and project copy remain pending review. Supporting evidence for historical claims and current availability of external projects remain [unknown]. Unsupported numerical claims are omitted from the new interface. Existing screenshots remain archive evidence. The reference pages retain their previous visual design. Production publication remains pending review.
