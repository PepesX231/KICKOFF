# AI Kickoff — Hamster Hub (`https://hamsterhub.co/kickoff`)

Single-file, zero-build, single-screen Christmas landing page for **AI Kickoff** by **Hamster Hub**, built to merge directly into `hamsterhub.co` via the Hamster Hub site-sync script (`ROUTE: kickoff`).

## Structure
- `index.html` — Complete self-contained single-screen interactive Christmas landing page (HTML + inline `<style>` + inline `<script>`).
- `img/hero-scene.jpg` — Full-bleed 16:9 Hamster Hub Christmas winter wonderland illustration.
- `img/logo.png` — Official Hamster Hub mascot logo.
- `img/favicon.png` — Official Hamster Hub browser tab icon.
- `img/og.jpg` — `1200×630` Open Graph social preview image for Facebook / LINE.

## Editable Course Data (`const COURSE`)
All mutable course values (course name, price, dates, time, platform, registration deadline, seats) are centralized in `const COURSE` at the top of the `<script>` tag inside `index.html`.
Note: If date or price changes, also update the static SEO copy in `<title>` and `<meta>` tags.

## Merge Notes
- Registration CTAs use the exact URL `https://www.hamsterhub.co/kickoff`.
- Top logo links to `https://www.hamsterhub.co/`.
- No `package.json`, no external local CSS/JS files, no custom registration forms/popups.
