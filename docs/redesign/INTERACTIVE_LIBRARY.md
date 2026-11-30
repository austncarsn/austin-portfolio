# Interactive Portfolio Libraries

Work uses glass slides with project labels and previews.
Gazpacho roams around the desert farm between the hero and Work.
The separate film library uses a black starfield and theater presentation with six review clips.

## Prerequisites

Use Node.js 24.x and the `redesign/portfolio-storefront` branch.
Review the deployment before publishing production.

## Project Slides

All 23 projects remain in the library.
VectorStudio, PromptVault, and Montana Civic Data appear first.
The slide layout replaces the preceding project list and featured cards without changing project records or detail routes.

1. Select a slide with a pointer, Enter, or Space.
2. Use the live app when available.
3. Use View preview to switch to the stored image.
4. Use Project notes to open the complete project page.
5. Use Close to collapse the slide and return focus to its button.
6. Use the up and down arrow keys, Home, or End to move between slide buttons.

One app frame mounts at a time.
Closing a slide or changing search results removes its frame.
Escape closes an open slide while keyboard focus remains in the portfolio.
Keys inside an external app belong to that app.
The external Close control remains available.

The [header audit](embed-header-audit.json) records the 16 live project URLs checked on November 28, 2026.
Fifteen responses had no observed frame restriction.
VectorStudio returned `X-Frame-Options: DENY` and uses its preview with an external link.
No remote app security settings changed.

An iframe load event does not prove an external app rendered successfully.
The interface therefore always provides preview and external-link recovery controls.
This follows the [iframe behavior documented by MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/iframe#error_and_load_event_behavior).
Header checks do not establish that every feature in every remote app works inside a frame.

## Gazpacho

The connected Pets account identified Gazpacho as the active custom pet.
The downloaded sprite sheet exactly matched the existing local copy.
The image is 1536 by 2288 pixels with 192 by 208 pixel cells.
Rows 1 and 2 supply right-facing and left-facing movement.
Rows 0, 3, 4, 6, and 8 supply idle, greeting, hopping, looking, and inspecting poses.

The unchanged sprite sheet has SHA-256 `a59b26a728510b483f89b97dab8afc0c0a3e0f3f0d338e2bdaa17e85904baa66`.
The website uses a separate cleaned copy of that sheet.
The [edge-cleanup record](gazpacho-edge-cleanup.json) records the exact source and output hashes.
The cleanup preserves every alpha value, frame position, and the 1536 by 2288 canvas.
Only magenta edge colors are replaced with neighboring character colors.
The original file remains unchanged.

Gazpacho chooses varied walking destinations and occasional greetings, hops, looking, and inspecting gestures.
Quiet pauses of 3.5 to 7.5 seconds separate activities.
Travel is limited to 18 pixels per second with gentle acceleration and stopping.
Position updates follow each display frame using transforms.
Sprite poses update separately without redrawing the whole scene every frame.
Walking destinations stay nearby, and idle poses include a longer still hold.
The control pauses or resumes the current activity.
Motion pauses when the scene is offscreen or the browser tab is hidden.
Reduced motion shows a still pose near the farm.
The original ChatGPT pet remains unchanged.

## Film Library

The homepage entry and navigation open `/films`.
The page uses pure black `#000000`, amber `#F1B66D`, ice `#9DDCDE`, and violet `#B9AEF4`.
The design retains restrained starship-console accents around a full-width theater screen.
The starfield is static.
The screen responds to the film dimensions and viewport height.
Landscape, square, and portrait films remain uncropped.
No franchise logos or copied interface assets were added.

1. Open the film library.
2. Select a category or a film.
3. Use Play film or the native player controls.
4. Pause playback before changing tasks if desired.
5. Use Return to the portfolio to restore the portfolio theme.

Playback never starts automatically.
Only the selected video is mounted.
Film selection is represented by the `film` query parameter.
For example, `/films?film=celestial-ram` opens Celestial ram.

The [film manifest](film-manifest.json) records source filenames, source fingerprints, playback fingerprints, sizes, and unresolved metadata.
Austin confirmed six named AI exports as the initial review collection.
Titles and descriptions describe the source filenames and observed visuals.
Model versions and original prompts remain [unknown].
Playback copies use H.264 video, AAC audio where present, and metadata positioned for streaming.
The originals remain unchanged.
Source watermarks remain in the playback copies.

## Verification

Run lint, typechecking, build, functional checks, and responsive checks before deployment.
The functional checks cover one-frame behavior, keyboard controls, fallback previews, Gazpacho controls, film filters, playback, and theme restoration.
Responsive checks cover 375px, 768px, and 1440px in both themes across Chromium, Firefox, and WebKit.
Local and deployed results are recorded in the external review report.

## Deliverables

- Project slide interaction: complete.
- Gazpacho edge cleanup, randomized activities, and desert scene: complete.
- Film library and six playback copies: complete.
- Named AI exports as a review collection: complete.
- Final visual and film curation approval: pending review.

## Open Items

The crystal banana decoration is deferred at the user's request.
VectorStudio does not currently support embedding.
Remote embedding policies and behavior may change.
Final film curation and publication rights remain pending review.
Source prompts and exact model versions remain [unknown].
Cosmic stardust, Celestial ram, and Amethyst orbit now have English WebVTT tracks. Draft cues were based on analysis of the decoded audio, including sound classification and speech recognition. The remaining three exports have no audio stream and are identified as silent in the player. A human listening review of the cues remains open.
Native Safari, physical-device, and assistive-technology checks remain [incomplete].
Production publication remains pending review.
