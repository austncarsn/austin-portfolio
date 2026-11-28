# Portfolio and Storefront Structure Preview

This branch provides a single-page structure preview for the portfolio and integrated storefront. The preview uses neutral black text, a white background, system typography, and semantic HTML. The production branch continues to serve the maintenance entry.

## Prerequisites

Use branch `redesign/portfolio-storefront`. Run `npm ci --no-audit --no-fund` before local checks. Read `BRIEF.md` for the confirmed direction and content decisions.

## Preview Scope

The preview contains Home, Work, Shop, About, and Contact sections. Work includes all 13 existing project records as expandable summaries. Shop includes all eight existing piece records and email inquiry links using the confirmed address `austncarsn@gmail.com`.

This is an outline for reviewing content order and navigation. It does not implement the final multipage routing, payment flow, bag, or new visual system. Those items remain [incomplete]. Existing React routes, styling, application code, and source data remain preserved without modification.

## Preserved Assets

The storefront images are copied into `public/storefront/` with their existing filenames. The original storefront remains unchanged in its separate checkout and backup. The Obsidian profile image is marked pending review because its source mapping points to `tulip-relief.webp`.

The original portfolio assets remain at their existing paths. The preview imports no old global stylesheet, JavaScript application, or custom font. It includes `noindex, nofollow` metadata for search engines.

## Review Procedure

1. Open the preview and use each navigation link.
2. Open project summaries and inspect their text and images.
3. Review the storefront name, piece names, and image pairings.
4. Check that inquiry links target `austncarsn@gmail.com` without sending a message.
5. Review the page at desktop and mobile widths.
6. Confirm content order before the multipage build and visual design.

## Deliverables

- Neutral structure preview: complete.
- Thirteen portfolio records and eight storefront records: complete.
- Confirmed contact address in inquiry links: complete.
- Final multipage routing, bag, checkout, and visual system: pending review; [incomplete].

## Open Items

The storefront name, image pairings, featured projects, biography, and final visual direction remain pending review. Prices, fulfillment details, payment readiness, and evidence for existing numerical claims remain [unknown]. This preview must not replace the maintenance production branch before review.
