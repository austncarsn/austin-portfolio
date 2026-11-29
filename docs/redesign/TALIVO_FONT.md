# Talivo Portfolio Typography

The portfolio preview uses Austin's Talivo 0.10.3 development package.
The user requested this font for the portfolio on November 28, 2026.
The available package is named Talivo, while the request used the spelling Talvino.
The existing family names remain unchanged.
This is the latest packaged version found in the font project outputs during this update.

## Prerequisites

Use the portfolio review branch `redesign/portfolio-storefront`.
Keep production publication separate from preview review.
For example, review the Vercel preview before merging into `production`.

## Source and Version

Source package: `Talivo-v0.10.3/web/` in the separate Continue Talivo commercial build project.
Package version: `0.10.3`.
Binary revision recorded by the source report: `0.913`.
Version name recorded by the source report: `Version 0.913; Talivo 0.10.3`.
The source report is `Talivo-v0.10.3-Development-Report.md` from that package.
The copied files are listed in [talivo-font-manifest.json](talivo-font-manifest.json).

## Application

Talivo Display Regular is used for page titles and major homepage section headings.
For example, the homepage name uses Display Regular at a responsive size.
Talivo Text handles navigation, descriptions, project titles, labels, and controls.
For example, project notes use Text Medium for small-size readability.
Larger introductory copy uses Text Regular, while the wordmark and small labels use Semibold.
The shared presentation layer renders text in lowercase.
The source project names, source copy, file paths, and links retain their original casing.
Text Italic handles italic emphasis.
Synthetic weights and italics are disabled.
Missing characters use the system fallback font.
The Display and Text regular files are preloaded.

## Update Procedure

1. Identify the exact packaged Talivo version to review.
2. Copy the required WOFF2 files into a new versioned directory under `public/assets/fonts/`.
3. Update the font URLs in `src/redesign/typography.css` and `index.html`.
4. Update the file fingerprints in `talivo-font-manifest.json`.
5. Run lint, typecheck, build, functional tests, and responsive tests.
6. Inspect the homepage, a case study, and About in both themes.
7. Deploy the review branch and verify the served font files.
8. Record approval before production publication.

## Deliverables

- Five unchanged WOFF2 files: complete.
- Display and Text integration: pending review.
- Font source preservation: complete.
- Final commercial font release: in progress.

## Open Items

The source report identifies the font as a development candidate.
Final font approval, commercial licensing terms, and distribution terms remain [unknown] or [incomplete] in that report.
No new font license is assigned by this portfolio change.
The earlier 0.10.1 files remain preserved in the repository.
Newer working revisions require a separate versioned update.
Final spelling for any public typeface credit remains [unknown].
