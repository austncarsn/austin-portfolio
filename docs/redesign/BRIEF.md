# Portfolio and Integrated Storefront Redesign Brief

The confirmed direction is a portfolio with an integrated storefront. The recovered portfolio contains 13 project records, and the separate storefront contains eight showcase pieces. This brief organizes those existing materials for review while the live domain continues to display maintenance.

## Prerequisites

Use `austncarsn/austin-portfolio` as the source repository and `production` as the production branch. Vercel is connected to that repository and branch. Use the verified Vercel project `austincarson-dev-production`, ID `prj_0hBEDXuwHMl2ltqUiri7SaTf092y`. Validate content claims before republication.

## Confirmed Direction

The portfolio remains the primary purpose. The storefront belongs within the same site navigation. The eight existing pieces have `showcase` status and `null` prices in the source catalog, so the first storefront version should present work and support inquiries.

Payment readiness is [unknown]. The source includes an optional Stripe checkout path, but no payment flow has been verified. The current inquiry fallback returns inquiry details without sending or storing them. For example, its returned reference does not establish that a studio inquiry was delivered.

## Proposed Page Structure

This structure is pending review. Preserve all existing route definitions and content while building replacements on a separate branch.

| Route | Purpose | Existing material | Proposed placement |
| --- | --- | --- | --- |
| `/` | Introduction and selected work | Hero, project collection, AI systems, footer | Primary entry |
| `/work` | Full portfolio index | 13 project records | Primary navigation |
| `/work/:projectId` | Individual case study | Existing project routes and screenshots | Linked from project index |
| `/about` | Background, role, and working approach | Confirmed biography content required | Primary navigation |
| `/shop` | Integrated storefront catalog | Eight pieces from The Accents | Primary navigation |
| `/shop/:slug` | Individual piece with images and inquiry action | Existing catalog fields and piece pages | Linked from catalog |
| `/contact` | Consistent portfolio and storefront contact | Existing contact components; confirmed shared address | Primary navigation |
| `/playbook` | Methods and reference material | Existing Playbook page | Secondary navigation |
| `/workbench` | Interface experiments | Existing Workbench page | Secondary navigation |
| `/history` | Previous website versions | Existing SiteHistory page | Secondary navigation |

The storefront title `The Accents` comes from the existing catalog. Its continued use remains pending review. The proposed About and Contact routes are additions, not replacements for existing project URLs.

## Portfolio Inventory

The following list contains all 13 project records found in `src/data/projects.ts`. Status values are copied from the source and are not verified statements of current availability. Every screenshot path returned by the source screenshot helper exists locally.

| Project | Existing route | Source status |
| --- | --- | --- |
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

Choose featured projects after reviewing their evidence and relevance. English Grammar, Austin's Simple Syrup, and REF/MAKE have the dedicated `problem`, `myRole`, `approach`, `outcome`, and `nextImprovements` fields populated. Other records may express similar information in different fields and require editorial review.

## Storefront Integration

Keep the existing Vite and React project as the production application. Port the storefront catalog and presentation into isolated modules for the new `/shop` routes. Copy required assets into a dedicated storefront asset directory, preserving the original files and their filenames in the backup.

Use the existing piece names, descriptions, and images as review material. Verify the correspondence between each image and its description before release. For example, `obsidian-profile` currently references `/assets/tulip-relief.webp`; the intended pairing is [unknown].

Use clear showcase and inquiry wording while prices and fulfillment remain [unknown]. Enable purchases only after prices, availability, fulfillment, and payment behavior have been verified. For example, a piece with a `null` price should not display a fabricated price or an enabled purchase action.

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
- Proposed page structure and integration approach: pending review.
- New visual system and redesigned preview: pending review; implementation [incomplete].

## Open Items

The final page structure, storefront title, featured projects, biography, and visual direction remain pending review. Prices, payment readiness, fulfillment details, and support for existing numerical claims remain [unknown]. The complete machine-readable source inventory is `site-content-inventory.json` beside this brief. The live domain remains on the maintenance entry until a redesigned release is reviewed.
