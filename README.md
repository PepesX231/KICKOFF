# AI Kickoff — Hamster Hub (`https://hamsterhub.co/kickoff`)

Single-file, zero-build, single-screen Christmas landing page for **AI Kickoff** by **Hamster Hub**, built to merge directly into `hamsterhub.co` via the Hamster Hub site-sync script (`ROUTE: kickoff`).

## Structure
- `index.html` — Complete self-contained single-screen Christmas landing page (HTML + inline `<style>` + inline `<script>`).
- `img/layer-*.webp` — Multi-layer parallax winter pine forest and official Hamster Hub mascot artwork (transparent WebP).
- `img/star-*.webp` — Custom 3D Star Pass pop-out sprites (`star-hamster-pole.webp` soidao hamster + `star-cat-friends.webp` cat holding lucky ticket with cheering friends).
- `img/title-aikickoff.webp` — Bespoke snow-capped festive hand-lettered `AI Kickoff` display logotype.
- `img/icon-*.webp` — Official Hamster Hub fluffy illustrated navigation icons (`icon-overview`, `icon-schedule`, `icon-benefits`, `icon-vibe`).
- `img/chip-*.webp` — Official Hamster Hub fluffy illustrated modal highlight chip icons (`chip-ai`, `chip-media`, `chip-portfolio`, `chip-game`, `chip-friends`, `chip-laptop`).
- `img/step-*.webp` — 3-step illustrated story creation visual flow (`step-image`, `step-audio`, `step-story`) for the `เนื้อหา` tab.
- `img/art-*.webp` — Festive modal accents (`art-gift.webp`, `art-bauble.webp`, `art-holly.webp`).
- `img/logo.png` & `img/favicon.png` — Official Hamster Hub mascot logo and browser tab icon.
- `img/og.jpg` — `1200×630` Open Graph social preview image for Facebook / LINE.
- `img/benefits-poster.jpg` & `img/vibe-poster.jpg` — Poster preview frames for the example AI story and Discord classroom videos.
- `vid/benefits.mp4` — Compressed vertical 9:16 real AI-created story showcase video (`สิ่งที่ได้` tab, autoplays muted on open).
- `vid/vibe.mp4` — Compressed `1280×710` H.264/AAC (`faststart`) real Hamster Hub Discord classroom highlight clip (`บรรยากาศ` tab, autoplays with audio on open).

## Layouts
- **Desktop / tablet (wider than 760px):** single-screen no-scroll poster with hanging topic cards that open the detail sheet.
- **Mobile (760px and below):** separate one-screen, no-scroll layout inside the same `index.html` (`.m-app`), designed for phones with all buttons in the thumb zone: round logo, title, snow scene (trees + hamster + cat, reusing the desktop layers), then a snowbank with the event ticket, a 2x2 grid of snow-capped topic tiles and the register button. Topic tiles open the same detail sheet as a swipe-to-close bottom sheet.
- **3D Star Pass Card (`#starModal`):** Triggered from the invite-10-friends mission cards in both `เนื้อหา` and `สิ่งที่ได้` tabs (or via `#star-ticket`). A solid 3D gold card (front, back and edge thickness) spins in from deep space, lands with a gold light burst, unfolds a layered depth portal with the Hamster Hub logo medallion, then slowly orbits; drag or hover to tilt. Rendered in real-time WebGL with Three.js r160 + GSAP 3.12 (loaded lazily from jsDelivr via an import map, only when the card opens), using the official mascot art as pop-out depth layers, a 3D logo coin, bloom and spark particles. If WebGL or the CDN is unavailable, it falls back to the pure CSS 3D card. One-click invite link copy.

## Editable Course Data (`const COURSE`)
All mutable course values (course name, price, dates, time, platform, registration deadline, seats) are centralized in `const COURSE` at the top of the `<script>` tag inside `index.html`.
Note: If date or price changes, also update the static SEO copy in `<title>` and `<meta>` tags.

## Merge Notes
- Registration CTAs use the exact URL `https://www.hamsterhub.co/kickoff`.
- Top logo links to `https://www.hamsterhub.co/`.
- All local media assets use relative paths (`img/...`, `vid/...`) with zero leading slashes.
- No `package.json`, no external local CSS/JS files, no custom registration forms/popups.
