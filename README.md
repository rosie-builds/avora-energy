# Avora Energy Group — website

A large, multi-page website for a **fictional** global energy group: upstream oil and gas, refining and chemicals, and renewables. Built as a static site (hand-written HTML generated from a small Node build script, no runtime framework), deployed on Vercel.

**Live:** https://avora-energy.vercel.app
**Arabic (RTL):** https://avora-energy.vercel.app/ar/

> Avora Energy Group is a fictional company created for a design demonstration. Sites, people, projects, reports and every figure on the site are illustrative and do not describe any real company.

## Screenshots

| Home | Operations map |
| --- | --- |
| ![Home](screenshots/home-desktop.png) | ![Operations map](screenshots/operations-map.png) |

| Sustainability pathway | Arabic home (RTL) |
| --- | --- |
| ![Sustainability](screenshots/sustainability-chart.png) | ![Arabic](screenshots/arabic-home.png) |

| Mobile |
| --- |
| <img src="screenshots/home-mobile.png" alt="Mobile home" width="320"> |

## What is in it

26 routes, rendered in English and Arabic (52 pages):

- **Home** — hero with motion from first paint, KPI strip, business pillars, footprint, emissions teaser, projects, news.
- **Group** — purpose, values, leadership roles, history timeline, investment mix.
- **Upstream**, **Refining & chemicals**, **Renewables** — capabilities, operating-asset tables, carbon/performance detail, related projects.
- **Operations** — custom SVG world map (Natural Earth land geometry, equirectangular projection) with 14 clickable sites, segment filters, a detail panel and a full site register.
- **Projects** — filterable list plus six project detail pages with facts, milestones, highlights and related projects.
- **Sustainability** — interactive emissions-pathway chart (2019 → 2040), targets table, governance and disclosure accordions, investment mix bars.
- **HSE**, **Investor centre** (with four downloadable PDFs), **Suppliers** (registration form), **Newsroom** + six article pages, **Careers** (six roles, hiring process), **Contact**.

Design and engineering details:

- English default, full Arabic version at `/ar/` with `dir="rtl"` and the **El Messiri** typeface (Sora + Manrope for English), all self-hosted.
- Light/dark theme toggle that persists, and a language preference that persists across pages.
- Rounded cards, motion on scroll and on load, `prefers-reduced-motion` respected.
- AI-generated imagery only, no stock photography.
- No invented clients, awards, rankings or real-world figures: every number is labelled illustrative.
- No dead links: all internal references resolve to real pages, and investor reports are real generated PDFs.

## Run locally

```bash
node build.mjs          # renders dist/
python3 images.py       # converts PNG sources to WebP + OG image
python3 -m http.server -d dist 8080
```

`./make.sh` runs the first two steps. `./deploy.sh` builds nothing and deploys `dist/` to Vercel and re-points the production alias.

## Structure

```
build.mjs        page list, sitemap, robots, PDF generation, asset hashing
src/data.mjs     all content (bilingual {en, ar} pairs)
src/ui.mjs       layout, header, footer, shared components
src/pages-*.mjs  page bodies
src/viz.mjs      SVG charts and the world map
src/styles.css   design system
src/app.js       theme, language, nav, motion, map, charts, filters, forms
src/world.mjs    world land geometry (derived from Natural Earth 110m, public domain)
assets/img/      generated imagery (PNG sources; WebP produced by images.py)
```

## Notes

Forms are demonstrations: they validate and show a success state, and nothing is transmitted. Report PDFs are generated text-only documents produced for this demonstration.
