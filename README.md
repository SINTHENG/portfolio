# Sim Sintheng portfolio

React + Vite + Framer Motion. Dark mode first with a light/dark toggle.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

## Make it yours

- All text, projects, skills and links live in `src/data.js`. Replace every `TODO`.
- To make the contact form send email, create a free form at formspree.io and paste its URL into `formEndpoint` in `src/data.js`. Until then the form opens the visitor's email app.
- The project previews are drawn with CSS. To use real screenshots, save them as `.webp` files and replace the `<Mock>` in `src/Projects.jsx` with an `<img loading="lazy" ...>`.
- Colors are CSS variables at the top of `src/styles.css`.

## Deploy

Upload the `dist/` folder to Netlify, Vercel or GitHub Pages after `npm run build`.
