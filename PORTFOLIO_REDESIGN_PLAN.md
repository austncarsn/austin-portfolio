# Portfolio Redesign Plan

## Summary

Refine the portfolio into a quieter, more recruiter-readable digital archive. Keep the unusual personal tone, but remove gimmicky visual effects that compete with the work. The implementation should preserve routing, project data, case study URLs, light/dark support, and the existing React/Vite structure.

## Visual System

- Set the light theme page background to `#F7F7F2`.
- Set the dark theme page background to `#0B0C0E`.
- Use near black primary text on light theme and warm off white primary text on dark theme.
- Use Inter for UI, body, metadata, navigation, labels, buttons, project summaries, forms, and case study prose.
- Add Raptor as a local display font and reserve it for the Austin Carson wordmark, large hero name, and major section headings.
- Remove gradients, flashlight hover, cursor glow, noisy animation, excessive glow, and ornamental motion from core portfolio chrome.
- Keep interaction states restrained: border changes, subtle background shifts, opacity, and very small transforms.

## Homepage And Project Archive

- Preserve the homepage positioning sentence: "Design engineer building refined interfaces, AI tools, and visual systems for the web."
- Keep the editorial hero, but make the first viewport calmer and easier to read.
- Remove featured card atmosphere/glow and large hover lift.
- Convert project cards from sticky notes and shelf styling into quiet archive objects with clear title, category, summary, screenshot, and CTA.
- Keep project filters keyboard accessible.
- Make hover/focus states visible without pointer tracked light effects.

## Case Studies

- Preserve the route and data lookup for `/work/:projectId`.
- Use project data to foreground context, role, problem, approach, interface evidence, outcome, and learnings.
- Keep live preview and screenshots when available, but present them as clear evidence rather than decorative exhibits.
- Avoid fake metrics or inflated claims. Remove or rewrite any metric that cannot be substantiated.
- Keep project-specific interactive exhibits scoped to the relevant case study.

## Responsive And Accessibility

- Keep text readable on mobile.
- Avoid clipped descriptions and layout overflow.
- Maintain semantic headings, links, buttons, forms, and figure captions.
- Preserve visible focus states.
- Respect `prefers-reduced-motion`.
- Ensure theme backgrounds apply to `html`, `body`, `#root`, and `.app-shell`.

## Implementation Checkpoints

1. Update project instructions in `AGENTS.md`.
2. Add this planning document.
3. Copy the Raptor variable webfont into `public/assets/fonts/`.
4. Wire theme and font tokens in `src/styles/globals.css`.
5. Remove pointer tracked project card effects in `src/components/Projects.tsx`.
6. Simplify homepage, header, logo, and featured card styles.
7. Replace project card shelf/sticky-note styling with restrained archive card styling.
8. Refactor case study presentation toward recruiter-readable sections.
9. Sweep playbook/footer/contact/history surfaces for theme consistency and excessive decorative motion.
10. Run lint, typecheck, build, and visual tests.
11. Fix only failures caused by this redesign and document any unresolved issues.

## Verification Checklist

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- `npm run test:visual`
- Desktop homepage visual pass
- Mobile homepage visual pass
- Case study route visual pass
- Light and dark theme check
- Keyboard focus check for header, filters, project links, contact, and theme toggle
