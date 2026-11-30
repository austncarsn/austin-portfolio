# Austin Carson Portfolio, Codex Instructions

## Project Overview

You are working on Austin Carson's personal portfolio site.

Austin is a creative technologist, design engineer, AI prompt engineer, and builder of refined web interfaces, AI powered tools, component systems, and experimental digital products.

The site should feel editorial, refined, strange, quiet, personal, professional, and intentionally unusual. Do not turn it into a generic startup landing page, dashboard theme, or SaaS template.

Preserve the archive, catalog, gallery, and art object feeling. Preserve light and dark theme support, the ornamental/personal visual details where they are intentional, and the flower footer element unless explicitly asked to remove it.

## Tech Stack

- Vite
- React 18
- TypeScript
- React Router
- Tailwind CSS
- CSS Modules for selected component styling
- Global CSS in `src/styles/globals.css`
- Framer Motion for restrained motion only
- Lucide React for icons
- Playwright for visual tests
- Vercel config in `vercel.json`

Redesign entry:
- `src/redesign/main.tsx`
- `src/redesign/App.tsx`
- `src/redesign/styles.css`

Preserved application:
- `src/main.tsx`
- `src/App.tsx`

Main routes:
- `/`
- `/work`
- `/work/:projectId`
- `/films`
- `/history`
- `/playbook`

Project data and case study content live in `src/data/projects.ts`.

## Commands

- Install: `npm install`
- Dev: `npm run dev`
- Lint: `npm run lint`
- Typecheck: `npm run typecheck`
- Test: `npm test`
- Visual test: `npm run test:visual`
- Visual snapshot update: `npm run test:visual:update`
- Build: `npm run build`
- Preview: `npm run preview`
- Screenshot capture: `npm run screenshots`
- Uncodixfy check: `npm run check:uncodixfy`

The preview branch runs `tests/redesign.spec.ts` with `npm test` and responsive review checks with `npm run test:visual`. Previous visual specifications and baselines remain preserved but are excluded from the active test configuration.

## Design System Rules

- Light theme background: `#F7F7F2`.
- Dark theme background: `#0B0C0E`.
- Keep the initial HTML background and browser theme color aligned with the selected theme.
- Use the shared typography scale. Main reading text is 18px, controls are 16px, and labels are at least 14px at the default root size.
- Use near black text on light theme.
- Use warm off white text on dark theme.
- Talivo Text is the primary font for UI, body text, metadata, navigation, labels, buttons, forms, captions, and project descriptions.
- Talivo Display Regular is used for page titles, the large homepage name, and major homepage section headings.
- Keep the packaged font version explicit. The preview uses Talivo 0.10.3, a development candidate. Do not change the font source project or substitute an unreviewed working build.
- Set homepage section headings and the hero label INDEPENDENT PORTFOLIO & STUDIO in uppercase. Omit homepage section numbers. Use sentence case for other UI text and keep the name austin carson lowercase. Preserve proper project names, acronyms, source records, paths, and URLs.
- The hero uses two columns from 768px: centered introduction on the left and a separate shelf column on the right. Stack the columns on phones. Place Explore the work beneath the shelves in the shelf column. Keep the text still. Three faint blue forms rise slowly from the bottom like a lava lamp. Include a pause control and respect reduced motion. The shelves use warm white powder-coated surfaces with a thin #C83A2B red front edge. Preserve the original chrome components.
- Work uses histology-inspired project slides. The homepage shows only the three selected projects. The searchable, filterable 23-project library lives at /work. A red edge identifies selected work. One slide opens at a time.
- Gazpacho uses a separately cleaned copy of the original pet sprite sheet at the top of the introduction, above INDEPENDENT PORTFOLIO & STUDIO. Keep Gazpacho stationary with head nods and quiet idle actions. Do not render the desert backdrop or walking and hopping frames. Preserve pause, offscreen suspension, and reduced-motion behavior. Preserve the original sheet and exact frame geometry. Use the pixel-identical lossless WebP display copy. Schedule sprite updates only at frame boundaries and sleep through idle poses.
- The film library is a separate pure-black #000000 starfield theater at `/films`. Its restrained amber, ice, and violet accents are intentional. Size each video fluidly without cropping or stretching. Preserve the portfolio theme when leaving the exhibit.
- The crystal banana shelf decoration is deferred. Do not substitute the banana sticker.
- The Raptor trial font is retired. Preserve the archived application styling separately.
- Avoid gradients, flashlight hover, cursor glow, noisy animation, excessive glow, and decorative motion.
- Prefer clean spacing, thin borders, subtle background shifts, typography, hierarchy, and small transforms.
- Keep cards and panels quiet. Avoid generic SaaS cards, neon tech styling, fake metrics, fake testimonials, and overbuilt dashboard aesthetics.
- Avoid emoji, em dashes in visible copy, the word "intersection" in visible copy, and hyphen heavy visible copy where avoidable.

## Interaction Rules

- Keep interaction design restrained: border changes, text color shifts, subtle background shifts, opacity, and very small transforms only.
- Keep primary navigation sticky and account for its measured height in scroll and focus offsets.
- Use visible focus states on all interactive elements.
- Respect `prefers-reduced-motion`.
- Do not add cursor following effects, pointer tracked radial highlights, flashlight hovers, scan animations, or glow trails. The requested falling hot dog is an exception for ornamental motion: one fall per browser tab session, only on the homepage, a random horizontal position, a pause control, hidden-tab suspension, and no animation with reduced motion. The requested slowly rising hero haze is also an allowed exception.
- Project specific interactive exhibits may keep their identity when required for the case study, but site chrome and portfolio navigation should remain calm.

## Case Study Rules

Case studies must explain:
- Project context
- Role
- Problem
- Approach
- Interface evidence
- Outcome
- Next improvements or learnings when available

Use truthful, specific content from the project data model. Do not invent metrics, testimonials, client claims, or outcomes. Avoid vague archive-only copy that hides hiring value.

## Accessibility Expectations

- Preserve readable contrast in light and dark themes.
- Maintain semantic HTML.
- Maintain keyboard access and focus styles.
- Ensure the theme toggle has a visible focus state and at least a 40px hit area.
- Do not remove accessible labels from links, buttons, forms, modals, or media.
- Keep text readable on mobile and avoid clipped descriptions.

## Code Principles

Before editing:
1. Inspect the project structure.
2. Identify the framework, routes, styling system, data files, and scripts.
3. Identify the specific files relevant to the request.
4. Explain the files you plan to change.

While editing:
1. Make the smallest high impact changes.
2. Preserve existing routing unless obviously broken.
3. Prefer reusable components.
4. Avoid unnecessary dependencies.
5. Keep data models clean and scalable.
6. Use accessible semantic HTML.
7. Add visible focus states.
8. Respect reduced motion.
9. Prefer token and component level fixes over one off CSS hacks.
   Use generated responsive thumbnails in closed project cases. Keep original screenshots for open previews and case studies. Run scripts/optimize-portfolio-images.py to regenerate hashed display copies; original assets remain intact.
10. Do not compensate for layout bugs with extra wrappers, masks, or overlays unless necessary.

After editing:
1. Run available checks when scripts exist.
2. Fix errors caused by your changes.
3. Report changed files.
4. Report checks run.
5. Report unresolved issues honestly.

## Verification Rules

After meaningful code changes, run:
- `npm run lint`
- `npm run typecheck`
- `npm run build`

Run `npm run test:visual` when layout, responsive behavior, or visual styling changes. Report any command failures honestly, including pre-existing failures or environment blockers.
