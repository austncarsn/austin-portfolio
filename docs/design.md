# design.md, austincarson.dev

Version 1.1, 21 Dec 2026. Every page and every Codex brief for the site uses this file. When a value is not listed here, it does not go in the code.

## Faces

| Role | Final face | Stand-in until the fonts ship |
| --- | --- | --- |
| Display and titles | Eosin Display 0.14 (Hairline, Light, Regular); Eosin Text Light Italic for stained words | none, shipped in `public/assets/fonts/eosin-0.14.0` |
| Everything people read at length, labels, UI | Hematoxylin Mono 0.340, plain zero (Light, Regular) | none, shipped in `public/assets/fonts/hematoxylin-0.340` |

Rules:

- Eosin is used only for display and titles. Body text, tables, forms and nav are always set in Hematoxylin.
- Never use Inter, Roboto, Fraunces, Advent Pro or Righteous. JetBrains Mono and Urbanist belong only to the retired Main direction.

## Color

| Token | Hex | Use |
| --- | --- | --- |
| paper | #F7F6F2 | Page background |
| ink | #1B1830 | Text, rules, borders |
| muted | #5E5A70 | Secondary text (6.1:1 on paper) |
| label | #FBFBF8 | Cards, fields, slide labels |
| glass | #E3E7EA | Glass slide, callouts |
| glass-edge | #B9C1C6 | Table rules |
| eosin | #D46A9E | Fills, buttons, decorative type |
| eosin-text | #B8336A | Eosin as text |
| hematoxylin | #3B2F8F | Links, second accent |
| shrimp | #EE7429 | Shrimps accent fill |
| shrimp-text | #A9431A | Shrimps accent as text |
| pass | #2F6B3A | Pass badges |
| fail | #B3261E | Fail badges |

Accent by part:

| Part | Accent |
| --- | --- |
| Work | Cassette colors |
| Type | The two stains |
| Vault | eosin |
| Shrimps | shrimp |

## Type scale

| Token | Face | Size | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| display-xl | Eosin | clamp(64px, 8.5vw, 128px) | 0.92 | -0.02em | The h1 on home and section covers, one per page |
| display-l | Eosin | clamp(48px, 6.4vw, 96px) | 0.92 | -0.02em | Section h1 (Vault, Shrimps) |
| display-m | Eosin | clamp(40px, 4.4vw, 64px) | 0.92 | -0.02em | Part openers A to E |
| title-l | Eosin | 44px | 1 | 0 | h2 inside a page |
| title-m | Eosin | 32px | 1 | 0 | h3, card titles, big numerals |
| title-s | Hematoxylin | 24px | 1.05 | 0.02em | Record IDs (SH-001, PV-D006) |
| lead | Hematoxylin | 18px | 1.55 | 0 | Intro paragraph |
| body | Hematoxylin | 16px | 1.6 | 0 | Running text |
| small | Hematoxylin | 14px | 1.5 | 0 | Notes, captions, table cells |
| label | Hematoxylin | 13px, uppercase | 1.3 | 0.06em | Requisition fields, tags, nav |

Exceptions: two oversized decorative sizes are allowed only inside the H&E glass slide on home: clamp(130px, 15vw, 240px) and clamp(170px, 21vw, 330px). They are aria-hidden.

## Measure

Prose widths are set in ch, never px:

| Text | Max width |
| --- | --- |
| lead | 56ch |
| body | 60ch |
| small | 72ch |

## Spacing

The 9-step scale:

| Token | px | Typical use |
| --- | --- | --- |
| space-1 | 4 | Icon to text |
| space-2 | 8 | Tag padding |
| space-3 | 12 | Label to value |
| space-4 | 16 | Field padding |
| space-5 | 24 | Inside a card |
| space-6 | 32 | Grid gutter |
| space-7 | 48 | Block to block |
| space-8 | 64 | Page margin |
| space-9 | 96 | Section to section |

Hairlines (1px and 1.5px borders) are not spacing and sit outside the scale.

## Grid

| Width | Columns | Gutter | Margin |
| --- | --- | --- | --- |
| 1440 and up | 12 × 80px | 32px | 64px (1312px content) |
| 1024 to 1439 | 12 | 24px | 48px |
| 720 to 1023 | 8 | 24px | 32px |
| under 720 | 4 | 16px | 20px |

Page margin in CSS: `padding-inline: clamp(20px, 4.45vw, 64px)`. Content max width 1440px, centered.

## Rules

1. **Floor:** no text below 13px. Hematoxylin Mono sets narrower than the Courier stand-in, so v1.1 raised the four text sizes by 1px.
2. **No fake bold:** Hematoxylin has no bold cut yet. Use size, case and rules for emphasis; `font-synthesis: none` stays on.
3. **Tracking:** only three values (-0.02em display, 0.02em on 24px IDs, 0.06em labels).
4. **Headings:** one h1 per page. h2 for parts, h3 for cards. Visual size never decides the heading level.
5. **Contrast:** body text at least 4.5:1, and labels too. Every color ratio printed on the site is measured with the WCAG 2.2 formula, never typed by hand.
6. **Bleed:** at most one deliberate bleed per page (the Hematoxylin word on the home slide).
7. **No decoration defaults:** no purple to blue gradients, soft floating shadows, emoji chips or stock abstract illustrations. Real renders and real swatches only.
8. **References:** when briefing another tool, point at a real reference and this file. Do not use adjectives like clean or sleek.

## CSS tokens

```css
:root {
  --paper: #F7F6F2; --ink: #1B1830; --muted: #5E5A70; --label: #FBFBF8;
  --glass: #E3E7EA; --glass-edge: #B9C1C6;
  --eosin: #D46A9E; --eosin-text: #B8336A; --hematoxylin: #3B2F8F;
  --shrimp: #EE7429; --shrimp-text: #A9431A; --pass: #2F6B3A; --fail: #B3261E;

  --font-display: "Eosin Display", "Eosin Text", Georgia, serif;
  --font-text: "Hematoxylin Mono", ui-monospace, Menlo, monospace;

  --display-xl: clamp(64px, 8.5vw, 128px);
  --display-l: clamp(48px, 6.4vw, 96px);
  --display-m: clamp(40px, 4.4vw, 64px);
  --title-l: 44px; --title-m: 32px; --title-s: 24px;
  --lead: 18px; --body: 16px; --small: 14px; --label-size: 13px;

  --space-1: 4px; --space-2: 8px; --space-3: 12px; --space-4: 16px;
  --space-5: 24px; --space-6: 32px; --space-7: 48px; --space-8: 64px; --space-9: 96px;

  --track-display: -0.02em; --track-id: 0.02em; --track-label: 0.06em;
  --measure-lead: 56ch; --measure-body: 60ch; --measure-small: 72ch;
}
```

## Audit log

| Date | Change |
| --- | --- |
| 20 Dec 2026 | v1 written. Eight boards, with Main excluded as the retired direction, were snapped to the system. |
| 21 Dec 2026 | v1.1: real fonts replace the stand-ins; text sizes +1px; no-bold rule. Production code lives in `src/specimen/specimen.css`. |

The 20 Dec 2026 audit, before and after:

| Measure | Before | After |
| --- | --- | --- |
| Distinct font sizes | 35 | 13 |
| Text spots under 12px | 139 | 0 |
| Tracking values | 6 | 3 |
| Paragraph width values | 6, all px | 3, all ch |
