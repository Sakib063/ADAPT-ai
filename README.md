# ADAPT: AI-Driven Automation & Productivity Training

One-page React (Vite) site that explains what we do and how we do it: AI training and
workflow design for experienced, non-technical teams.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173. `npm run build` creates a static site in `dist/` that can be
hosted anywhere (Netlify, Vercel, GitHub Pages, any web server).

## Edit the content

All text is in `src/content.js`: brand name, contact email, sections, departments, packages
and FAQ. Layout is in `src/App.jsx`, styles in `src/styles.css` (light and dark mode).

Before going live, replace the placeholders:
- `brand.email` (hello@example.com)
- The four `team` entries ("Team member name"): real names, roles and bios
- The before/after times in `results`, which are illustrative, not measured
