# Portfolio Typography Audit

The audit identified small labels, inconsistent heading sizes, and a warm charcoal dark background.
The revision establishes a shared type scale and changes the dark page background to `#0B0C0E`.
Talivo 0.10.3 and lowercase presentation remain in use.

## Prerequisites

Use `redesign/portfolio-storefront` and Node.js 24.
Review the portfolio in both themes at 375px, 768px, and 1440px.
The audit covers the redesigned portfolio interface.
Preserved reference pages retain their original layout and font choices with the shared lowercase presentation.

## Findings and Improvements

| Finding | Previous behavior | Applied improvement |
| --- | --- | --- |
| Dark surface | Warm charcoal `#191A18` | Near-black `#0B0C0E` in theme variables and initial loading background |
| Browser theme color | Light color remained after theme changes | Theme control updates the browser theme color |
| Small labels | Several metadata labels used 11px or 12px | Shared 14px label size |
| Interface text | Navigation and action links varied from 12px to 14px | Navigation and primary links use 16px |
| Reading text | Project summaries used 14px; case-study text inherited 16px | Main reading copy uses 18px |
| Heading consistency | Page and item headings had separate desktop and mobile size overrides | Shared title, section, item, and subheading sizes |
| Lowercase labels | Letter spacing retained the former uppercase treatment | Label spacing reduced from 0.12em to 0.04em |
| Case-study rhythm | Headings and paragraphs had limited weight contrast | Semibold 28px section headings, 18px text, 1.75 line height, and paragraph gaps |
| Line length | Case-study column used a fixed 720px maximum | Reading column limited to 62ch |

The CSS `ch` unit uses the width of the font's zero character.
For example, `62ch` gives the reading column a limit that follows the font's proportions.
It does not guarantee exactly 62 characters per line.

## Type Scale

| Role | Size at the default 16px root | Family and weight |
| --- | --- | --- |
| Homepage name | 64px to 128px; mobile retains its responsive 53px to 97px range | Talivo Display Regular |
| Page title | 48px to 88px | Talivo Display Regular |
| Main section heading | 36px to 48px | Talivo Display Regular |
| Project and shop title | 24px to 30px | Talivo Text Medium |
| Case-study section heading | 28px | Talivo Text Semibold |
| Case-study step heading | 20px | Talivo Text Semibold |
| Introduction | 22px to 28px | Talivo Text Regular |
| Main reading copy | 18px | Talivo Text Medium |
| Navigation and primary links | 16px | Talivo Text Medium |
| Labels and captions | 14px | Talivo Text Medium or Semibold |

The homepage name remains the strongest element.
Section headings, project titles, and reading copy follow in descending size.
The project index and supporting notes remain smaller than featured work.

## Theme and Contrast

| Theme | Background | Primary text | Primary contrast | Secondary text | Secondary contrast |
| --- | --- | --- | --- | --- | --- |
| Light | `#F7F7F2` | `#242421` | 14.48:1 | `#66665E` | 5.39:1 |
| Dark | `#0B0C0E` | `#F2F2E9` | 17.38:1 | `#AFB2B8` | 9.21:1 |

Secondary text on the image placeholder surface measures 4.92:1 in light theme and 8.45:1 in dark theme.
The white shelves retain their powder-coated finish and `#C83A2B` red edges.
These are calculated text-color ratios, not a complete accessibility certification.

## Verification Procedure

1. Run lint, typecheck, and build.
2. Run the functional route, search, keyboard, lowercase, and font-loading checks.
3. Run responsive checks in Chromium, Firefox, and WebKit at all three target widths in both themes.
4. Confirm the computed dark background is `rgb(11, 12, 14)`.
5. Confirm the homepage size order is name, section heading, project title, then reading copy.
6. Confirm visible homepage text is at least 14px and main reading text is at least 18px.
7. Inspect the homepage and a case study visually.
8. Review the final deployed preview before production publication.

## Deliverables

- Near-black theme and matching loading background: complete.
- Shared typography scale and reading improvements: complete.
- Audit findings and contrast calculations: complete.
- Final visual approval: pending review.
- Production publication: pending review.

## Open Items

Native Safari, physical-device, and assistive-technology review remain [incomplete].
Font reader testing and final Talivo release approval remain [incomplete].
Existing portfolio content decisions remain pending review.
Production publication remains pending review.
