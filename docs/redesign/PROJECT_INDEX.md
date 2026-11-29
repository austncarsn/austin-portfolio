# Project Index Layout Review

The project index uses aligned editorial rows with existing project summaries.
The same layout serves the homepage and Work search results.
Project records, ordering, routes, and assets remain preserved.

## Prerequisites

Use Node.js 24.x and the `redesign/portfolio-storefront` branch.
The layout uses the existing Talivo 0.10.3 fonts and theme colors.

## Changes

Desktop rows align the project number, title and discipline, summary, and navigation arrow.
At widths of 640px or less, each summary moves below its title and discipline.
Summaries wrap fully without truncation.

Featured projects retain numbers 01 through 03.
The remaining index continues at 04 through 23.
Filtering preserves each project's number.
For example, Chronoflora Studio remains 04 when it is the only search result.

The index heading includes the displayed project count.
Each row has one keyboard-accessible link with its title as the accessible name and its summary as the accessible description.
Hover and focus states use a subtle surface change and underline.
The existing reduced-motion preference disables transition effects.

## Verification

1. Run `npm run lint`.
2. Run `npm run build`, including typechecking.
3. Run `npm test` for search, stable numbering, keyboard navigation, and preserved routes.
4. Run `npm run test:visual` for 375px, 768px, and 1440px layouts in both themes across Chromium, Firefox, and WebKit.
5. Review the generated project-index images for spacing and readability.
6. Verify the preview deployment and confirm the production maintenance page remains unchanged.

## Deliverables

- Shared project index layout and mobile formatting: complete.
- Existing summaries and stable project numbering: complete.
- Responsive and keyboard checks: complete; 126 functional and 18 responsive checks passed locally.
- Preview publication: pending review.

## Open Items

Visual approval remains pending review.
Native Safari, physical-device, and assistive-technology checks remain [incomplete].
Production publication requires approval of the complete preview.
