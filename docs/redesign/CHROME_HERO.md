# Chrome Shelf Hero and Icon

This record documents the preceding chrome version.
The current material and logo revision is documented in [WHITE_SHELF_REVIEW.md](WHITE_SHELF_REVIEW.md).

The hero uses Austin's existing modular chrome shelf artwork beside the introduction.
The existing hot-dog icon serves as the top-left home link and browser tab icon.
Talivo typography, portfolio content, and the inquiry storefront remain intact.

## Prerequisites

Use the review branch `redesign/portfolio-storefront`.
Review the deployed preview before production publication.

## Sources

The shelf components come from `src/components/ModularShelfSystem.tsx` and `src/components/ChromeShelf.tsx` in the existing local `personal-website` checkout.
The source files remain unchanged.
The imported copies live in `src/redesign/shelf/`.
The adaptation replaces dependencies on the old global positioning utilities with isolated classes and proportional coordinates.
The chrome geometry and material colors remain from the original artwork.

The logo uses the existing `public/assets/icons/hotdog-cursor.svg` without modifying the asset.
The filename records its earlier use as a cursor.
This update uses it as an ordinary image inside a home link.
No custom cursor is enabled.

## Layout and Accessibility

The hero uses two columns above 640px, with shelves on the right.
At 640px and below, the shelves follow the introduction.
For example, the 375px layout keeps the full hero copy above a centered shelf.
Both light and dark shelf materials follow the existing theme control.
The shelf illustration has one accessible description.
Its individual SVG elements remain decorative.
The logo link retains the accessible name `Austin Carson home` and a 56px target.
The footer retains the text name.

## Verification Procedure

1. Run lint, typecheck, and build with Node.js 24.
2. Run the existing route and keyboard checks.
3. Check 375px, 768px, and 1440px layouts in both themes.
4. Confirm that the shelf is beside the introduction on larger screens and below it on mobile.
5. Confirm that the logo loads and remains keyboard accessible.
6. Verify the deployed preview and the unchanged maintenance domain.

## Deliverables

- Original chrome shelf integration: pending review.
- Existing icon as home link and browser tab icon: pending review.
- Responsive layout and theme support: complete.
- Original source and asset preservation: complete.

## Open Items

Final visual approval remains pending review.
Production publication remains pending review.
