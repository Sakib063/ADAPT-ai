# ADAPT: AI-Driven Automation & Productivity Training

Two-page React (Vite) site that explains what we do and how we do it: AI training and
workflow design for experienced, non-technical teams.

## Run it

```
npm install
npm run dev
```

Open http://localhost:5173. `npm run build` creates a static site in `dist/` that can be
hosted anywhere (Netlify, Vercel, GitHub Pages, any web server).

## Edit the content

The site is in English and Bangla, with a language switch in the header. All text is in
`src/content.js` (English) and `src/content.bn.js` (Bangla): brand name, contact email, headings,
departments, packages and FAQ. Both files have the same structure, so make every change in both.

There are two pages: the home page (`index.html`, `src/App.jsx`) and "What is AI?" at `/ai-basics/`
(`ai-basics/index.html`, `src/BasicsPage.jsx`, with its demos in `src/interactive.jsx` and the
three.js scenes in `src/scenes.js`). The home page's scenes are in `src/homeInteractive.jsx` and
`src/homeScenes.js` (staircase) and `src/storyScene.js` (the scroll story). The header and language switch they share are in
`src/site.jsx`, and styles are in `src/styles.css` (one newsprint colour scheme, set at the top; the 3D scenes read it too).

Before going live, replace the placeholders:
- `brand.email` (hello@example.com), in both content files
- The four `team` entries ("Team member name"): real names, roles and bios
- The before/after times in `results`, which are illustrative, not measured
