# Portfolio Editorial Review

The review identified presentation problems in the expanded portfolio.
The revised interface keeps all 23 projects and eight storefront pieces.
The changes focus on project discovery, reading order, and consistent typography.

## Prerequisites

Use the review branch `redesign/portfolio-storefront`.
Production remains on `production`.
Review the complete site before publishing the redesign.

## Findings and Changes

| Finding | Effect | Implemented change |
| --- | --- | --- |
| New case studies began with repeated review status and missing-data sections | The project narrative was interrupted by internal documentation | Supported content remains in the main reading flow. Source evidence and unresolved fields remain in a keyboard-accessible disclosure. |
| The full project index grew to 23 records | Finding a specific tool required scanning the whole list | The Work page now searches titles, categories, descriptions, tools, and focus areas. |
| The CSS named Inter without loading the font | Rendering depended on the device fallback font | The user's Talivo development font now loads locally, with Display for major headings and Text for reading copy. |
| The desktop Work list used large rows after the inventory expansion | The storefront was pushed farther down the page | Row spacing and typography are more compact while every project remains present. |
| About repeated the short homepage placeholder | The dedicated page added little context | Two paragraphs describe the confirmed background and documented project range. |

The approved section order remains intro, work, shop, about, and contact.
VectorStudio remains first in the featured row.
The storefront retains its three-column desktop layout and inquiry-only flow.

## Search Behavior

Search is case-insensitive and matches every entered word.
For example, `SVG converter` returns VectorStudio.
Search text is stored in the page URL so a result can be shared or reopened.
An empty result explains how to search again.
Clear search restores the selected projects and full index, with keyboard focus returned to the search field.

## Content Rules

Unresolved details remain [unknown].
The disclosure changes their placement, not their factual status.
For example, an unknown project role remains explicitly marked inside Sources and project notes.

The original project records and individual documentation files remain intact.
No missing outcome, date, role, or metric is inferred.
The expanded About copy uses the user's confirmed role and documented project subjects.
It remains pending editorial review.

## Typography

The user requested the font being developed in the separate Talivo project.
The request spelled the name Talvino; the available package and internal family names are Talivo.
This preview retains those exact package names.
Talivo 0.10.1 is served from `public/assets/fonts/talivo-0.10.1/`.
Talivo Display Regular is used for page titles and major homepage section headings.
Talivo Text Regular, Medium, and Semibold are used for reading copy and interface controls.
Text Italic is available for emphasis.
The font files are unchanged copies of the packaged development candidate.
File fingerprints and source details are recorded in [TALIVO_FONT.md](TALIVO_FONT.md).
The browser does not need a third-party font request at runtime.
The font source project remains untouched.
Newer working revisions are not imported automatically.

## Verification Procedure

1. Run lint, typecheck, and the production build with Node.js 24.
2. Check every project route and storefront route.
3. Verify search, URL state, empty results, and keyboard reset.
4. Verify expandable notes by keyboard and confirm that source evidence remains available.
5. Check 375px, 768px, and 1440px layouts in both themes.
6. Check Chromium, Firefox, and WebKit.
7. Compare all 65 original public assets with the preserved source.
8. Verify the Vercel preview and confirm that the live domain still serves maintenance.

## Deliverables

- Searchable Work index: pending review.
- Revised case-study presentation: pending review.
- Consistent local typography and tighter spacing: pending review.
- Expanded About page: pending review.
- Original content and asset preservation: complete.

## Open Items

Final biography wording, companion featured projects, and the Obsidian image remain pending review.
Missing project roles, dates, outcomes, and lessons remain [unknown].
Accession Trainer and Chronoflora Studio still need suitable publication images.
Additional game and 3D projects remain outside this implementation pass.
Production publication remains pending review.
Korwin remains in the project index while its inclusion is pending review.
Talivo remains a development candidate, not a final commercial release.

