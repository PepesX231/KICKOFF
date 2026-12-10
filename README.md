# AI Kickoff — Hamster Hub (`https://hamsterhub.co/kickoff`)

Single-file, zero-build, single-screen Christmas landing page for **AI Kickoff** by **Hamster Hub**, built to merge directly into `hamsterhub.co` via the Hamster Hub site-sync script (`ROUTE: kickoff`).

## Structure
- `index.html` — Complete self-contained single-screen Christmas landing page (HTML + inline `<style>` + inline `<script>`).
- `img/layer-*.png` — Multi-layer parallax winter pine forest and official Hamster Hub mascot artwork (transparent PNGs).
- `img/title-aikickoff.png` — Bespoke snow-capped festive hand-lettered `AI Kickoff` display logotype.
- `img/art-*.png` — Festive modal accents (`art-pine-corner.png`, `art-gift.png`, `art-bauble.png`, `art-holly.png`).
- `img/logo.png` & `img/favicon.png` — Official Hamster Hub mascot logo and browser tab icon.
- `img/og.jpg` — `1200×630` Open Graph social preview image for Facebook / LINE.
- `img/vibe-poster.jpg` — Video poster preview frame for the `บรรยากาศ` classroom clip.
- `vid/vibe.mp4` — Compressed `1280×710` H.264/AAC (`faststart`) real Hamster Hub Discord classroom highlight clip shown in the `บรรยากาศ` tab.

## Editable Course Data (`const COURSE`)
All mutable course values (course name, price, dates, time, platform, registration deadline, seats) are centralized in `const COURSE` at the top of the `<script>` tag inside `index.html`.
Note: If date or price changes, also update the static SEO copy in `<title>` and `<meta>` tags.

## Merge Notes
- Registration CTAs use the exact URL `https://www.hamsterhub.co/kickoff`.
- Top logo links to `https://www.hamsterhub.co/`.
- All local media assets use relative paths (`img/...`, `vid/...`) with zero leading slashes.
- No `package.json`, no external local CSS/JS files, no custom registration forms/popups.
