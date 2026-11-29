# White Shelf and Lowercase Review

The portfolio uses lowercase text and Talivo 0.10.3.
The hero shelves have a white powder-coated finish with thin red front edges.
The home link and browser tab use Austin's clearer hot-dog image.

The subsequent [Typography Audit](TYPOGRAPHY_AUDIT.md) records the near-black theme and refined reading hierarchy.

## Prerequisites

Use the review branch `redesign/portfolio-storefront`.
Review the preview before production publication.

## Typography

The five WOFF2 files match the source package's `SHA256SUMS.txt`.
The source package is `Talivo-v0.10.3/web/` in the separate font project.
Binary revision is `0.913`.
The font remains a development candidate.
The [font manifest](talivo-font-manifest.json) records every copied file and fingerprint.

`src/redesign/typography.css` provides the font definitions and lowercase presentation.
The shared entry loads this stylesheet for the portfolio and reference pages.
Source spelling and case remain intact in data and links.
For example, `VectorStudio` renders as `vectorstudio` while the project record retains `VectorStudio`.
Text embedded in original screenshots and artwork remains part of those preserved assets.

## Shelf and Logo

`PowderShelfSystem.tsx` preserves the original three-tier proportions.
The top surface is `#FFFEFA`, the front surface is `#F4F3EE`, and the red edge is `#C83A2B`.
Each front edge uses a 1.6-unit stroke in the 340-unit SVG coordinate system.
The shelves stay white in both themes.
Mobile placement remains below the introduction.
The original chrome components remain unchanged.

The logo is copied unchanged from `public/assets/cursors/premium-hot-dog.png` in the original `personal-website` checkout.
The portfolio copy is `public/assets/icons/hotdog-logo.png`.
The 128px transparent image renders at 40px inside a 48px home link.
The home link retains its accessible name and keyboard focus outline.
The old cursor graphic and favicon remain preserved.

## Verification Procedure

1. Run lint, typecheck, and build with Node.js 24.
2. Run functional checks, including rendered lowercase text and the new font URLs.
3. Run responsive checks at 375px, 768px, and 1440px in both themes across Chromium, Firefox, and WebKit.
4. Inspect the deployed hero and logo in both themes.
5. Verify the deployed font files and original asset preservation.
6. Verify that the production maintenance deployment remains unchanged.

## Deliverables

- Lowercase presentation: complete.
- Five verified Talivo 0.10.3 fonts: complete.
- White shelf finish and corrected logo: pending review.
- Original fonts, chrome components, and public assets: complete.
- Production publication: pending review.

## Open Items

Final visual approval remains pending review.
Talivo final design approval and commercial release remain [incomplete].
Font licensing and distribution terms remain [unknown].
Existing portfolio content decisions remain listed in the preceding review reports.
Production publication remains pending review.
