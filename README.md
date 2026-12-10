# AI Kickoff — Hamster Hub (`hamsterhub.co/kickoff`)

Single-screen, zero-scroll Christmas-themed landing page for **AI Kickoff** by **Hamster Hub** — *"ใช้ AI เป็นใน 2 ชั่วโมง · ของขวัญวันปีใหม่ ให้เด็กไทยทุกคน"*.

## Highlights
- **1-Screen No-Scroll Layout (`100dvh`)**: Keeps the Core Message front and center with frosted-glass interactive modals (`กดดูเพิ่มเติม`) for Event Content, Timeline, Outcomes, and Learning Atmosphere.
- **Hamster Hub Winter / Christmas Art Style**: Soft pastel winter sky gradient, snow-capped pines & gifts, midnight navy typography, golden sparkles, and the signature Hamster Hub vertical timeline.
- **Zero Build Required**: Pure HTML, CSS, and vanilla JavaScript — ready to deploy immediately to GitHub Pages, Cloudflare Pages, Netlify, or Vercel.

## Project Structure
- `index.html` — Single-screen layout, winter SVG scenery, and frosted-glass modals.
- `styles.css` — Design tokens, no-scroll responsive layout, and subtle animations.
- `data.js` — All event copy, schedule, Discord/registration URLs, and benefits (edit here to update content).
- `app.js` — Modal tabs, keyboard accessibility, share-link copy, and gentle snowfall canvas.
- `assets/hamster-hero.svg` — Custom Christmas AI Hamster mascot vector illustration (easy to swap for a PNG/SVG cover image anytime).
- `assets/favicon.svg` — Hamster Hub Christmas browser tab icon.

## Quick Local Preview
Open `index.html` directly in a browser, or run a local server:

```bash
npx serve .
```

## Updating Links & Content
Edit `data.js` to update:
- `discordInviteUrl` / `registerUrl`
- `schedule`, `contents`, `benefits`, `atmosphere`
- `introClipUrl` (when the 1-minute intro video is ready)
