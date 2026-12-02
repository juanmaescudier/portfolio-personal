# Juanma Escudier — Portfolio

<p align="center">
  <a href="https://www.juanmaescudier.com"><img src="public/og-image.png" alt="Juanma Escudier — Cloud &amp; DevSecOps Junior" width="100%"></a>
</p>

<p align="center">
  <a href="https://www.juanmaescudier.com"><img alt="Live" src="https://img.shields.io/badge/live-juanmaescudier.com-00C853?style=flat-square"></a>
  <a href="https://astro.build/"><img alt="Astro" src="https://img.shields.io/badge/Astro-BC52EE?style=flat-square&amp;logo=astro&amp;logoColor=white"></a>
  <a href="https://threejs.org/"><img alt="Three.js" src="https://img.shields.io/badge/Three.js-000000?style=flat-square&amp;logo=threedotjs&amp;logoColor=white"></a>
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&amp;logo=javascript&amp;logoColor=black">
  <a href="https://pages.cloudflare.com/"><img alt="Cloudflare Pages" src="https://img.shields.io/badge/Cloudflare%20Pages-F38020?style=flat-square&amp;logo=cloudflarepages&amp;logoColor=white"></a>
  <img alt="ES · EN" src="https://img.shields.io/badge/i18n-ES%20%C2%B7%20EN-5E6A7B?style=flat-square">
</p>

<p align="center">
  My personal portfolio. I'm <strong>Juan Manuel Escudier Vázquez</strong>, Cloud &amp; DevSecOps Junior.<br>
  I built it as a static site with <strong>Astro</strong>, using the same visual language ("paper and ink") as my runbook, and I deploy it on <strong>Cloudflare Pages</strong>.
</p>

<p align="center">🔗 <strong>Live:</strong> <a href="https://www.juanmaescudier.com">www.juanmaescudier.com</a></p>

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
