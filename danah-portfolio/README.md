# Danah Al-Abdallah — Portfolio

A React + TypeScript + Vite portfolio starter with a forest-green / warm-ivory visual direction, organic motion, a pinned horizontal EUPHORIA showcase on desktop, experience timeline, and photography gallery.

## Run locally

1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

4. Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

## Where to update content

- `src/data.ts` — name, email, links, skills, experience, education, photography captions and image paths.
- `src/App.tsx` — section structure and project copy.
- `src/styles.css` — colors, typography, layout, animation and responsive styling.

## Replace the photography placeholders

The six current images in `public/images/` are original SVG placeholders, not your real photographs. Replace them with your own image files and update the matching `src` paths in `src/data.ts`.

Current paths:
- `/images/photo-aley.svg`
- `/images/photo-jabal-safi.svg`
- `/images/photo-sayda.svg`
- `/images/photo-beach.svg`
- `/images/photo-paris-canal.svg`
- `/images/photo-rahbe.svg`

## Replace the EUPHORIA visual

The EUPHORIA section currently uses an HTML/CSS concept mockup so the page works without external image assets. When you are ready, we can replace it with real screenshots from the frontend.

## Notes

- The portrait and writing section have intentionally been left out.
- The project showcase uses a horizontal pinned interaction on desktop and a natural vertical layout on mobile.
- GSAP ScrollTrigger powers entrance reveals and the desktop project sequence.
- Google Fonts are loaded from Google Fonts; system fallbacks are included.
- Check all wording, dates, skills, and links before publishing.
