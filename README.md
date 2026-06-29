# Techne Automation — React site

A React + Vite + Tailwind rebuild of the Techne Automation Solutions marketing
site, with the original look & feel and a bilingual (English / Spanish) toggle.

## Stack

- **Vite + React 18 + TypeScript**
- **Tailwind CSS v4**
- Bilingual content driven by `src/content/en.json` and `src/content/es.json`
  through a lightweight `LanguageContext` (header EN/ES switch, persisted to
  `localStorage`). Add a language by dropping in another JSON of the same shape.

## Develop

```bash
npm install
npm run dev      # http://localhost:5173
```

## Build

```bash
npm run build    # outputs to dist/
npm run preview  # serve the production build locally
```

## Deploy to GitHub Pages

`.github/workflows/deploy.yml` builds and publishes `dist/` on every push to
`main`. In the repo settings, set **Settings → Pages → Source = GitHub Actions**.

`vite.config.ts` uses `base: './'`, so the build works whether it's served from
a user/org page or a project subpath (`/<repo>/`) without further config.

## Structure

```
src/
  components/      one component per page section
  content/         en.json, es.json (all copy) + types.ts
  context/         LanguageContext (EN/ES)
  lib/asset.ts     base-path-aware image URL helper
public/images/     brand logo, section photos, value icons
```
