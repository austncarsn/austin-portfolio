# assets-src

Source and archival assets that must NOT ship in production deploys.
Everything in `public/` is copied verbatim into `dist/` by Vite, so oversized
originals, unused artwork, backups, and trial-licensed fonts live here instead.

- `fonts/` — RaptorV3 trial font (retired from production; do not re-add without a license)
- `images/` — original/unreferenced artwork and full-resolution masters
- `simple-syrup-backups/` — pre-edit backups of Simple Syrup renders
- Optimized web derivatives (e.g. `shrimp-frame.webp`) are generated from these masters into `public/`.
