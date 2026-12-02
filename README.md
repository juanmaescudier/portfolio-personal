# Juanma Escudier — Portfolio

![Juanma Escudier — Cloud & DevOps Junior](public/og-image.png)

[![Live](https://img.shields.io/badge/live-juanmaescudier.com-00C853?style=flat-square)](https://www.juanmaescudier.com)
[![Astro](https://img.shields.io/badge/Astro-static-141414?style=flat-square&logo=astro&logoColor=white)](https://astro.build/)
[![Three.js](https://img.shields.io/badge/Three.js-3D%20hero-141414?style=flat-square&logo=three.js&logoColor=white)](https://threejs.org/)
[![Cloudflare Pages](https://img.shields.io/badge/deploy-Cloudflare%20Pages-F38020?style=flat-square&logo=cloudflare&logoColor=white)](https://pages.cloudflare.com/)

Personal portfolio for **Juan Manuel Escudier Vázquez** — Cloud & DevOps Junior.
A static site built with **Astro**, sharing the same visual language ("paper and ink") as my runbook, and deployed on **Cloudflare Pages**.

🔗 **Live:** https://www.juanmaescudier.com

---

## Features

- **Two languages, two real versions** — `/es/` (default) and `/en/`, each one static HTML with `hreflang` links, so search engines index both.
- **3D hero** — a field of connected nodes that follows the mouse (Three.js), paused when the tab is hidden or the hero is off screen, with a button to turn animation off (remembered in `localStorage`).
- **Light / dark mode** with no flash on load.
- **Case studies** with hand-built architecture diagrams (inline SVG).
- **Mobile-first details** — all mobile changes live inside media queries; nothing overflows horizontally.
- **SEO** — canonical URLs, Open Graph, JSON-LD, bilingual sitemap and 301 redirects from the old `.html` URLs.

## Tech stack

| Area | Choice |
|---|---|
| Framework | Astro (static build to `dist/`) |
| 3D | Three.js |
| Fonts | Archivo, Inter and JetBrains Mono, self-hosted with `@fontsource-variable` |
| Hosting | Cloudflare Pages |

## Project structure

```
.
├── astro.config.mjs
├── package.json
├── public/                  # copied as-is: favicon, og-image, CV, robots, sitemap, _headers, _redirects
└── src/
    ├── componentes/         # Barra (top bar) and Pie (footer)
    ├── datos/jsonld.js      # schema.org data per page
    ├── estilos/global.css   # runbook styles + this site's components
    ├── i18n/                # texts (ES/EN), page titles and routes
    ├── layouts/Base.astro   # <head>, fonts, SEO, theme
    ├── pages/es/ · pages/en/
    ├── scripts/             # app.js (theme, animation, reveal) and portada-3d.js (3D hero)
    └── vistas/              # one view per page, shared by both languages
```

## Run locally

```powershell
npm install
npm run dev       # http://localhost:4321
npm run build     # static output in dist/
npm run preview
```

## Deployment

Cloudflare Pages connected to this GitHub repository: build command `npm run build`, output directory `dist`, production branch `main`. Every push to `main` publishes a new version.

## License

See [LICENSE](LICENSE). All rights reserved.
