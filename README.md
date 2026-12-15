<p align="center">
  <img src="public/images/fspgpedia-logo-horizontal.png" alt="FSPGpedia" height="56" />
</p>

<h1 align="center">FSPGpedia</h1>

<p align="center">
  Digital encyclopedia and historical competition archive for <strong>Festival Seni Pemuda Gereja (FSPG) GMIM</strong>.
  <br />
  <a href="https://fspgpedia.web.id"><strong>fspgpedia.web.id »</strong></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Astro-7-BC52EE?logo=astro&logoColor=white" alt="Astro" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Output-Static_SSG-0F172A" alt="Static Site" />
</p>

---

## Overview

**FSPGpedia** consolidates multi-year competition results, final scores, medal standings, performance schedules, official competition guides, venue maps, and livestreams for **Festival Seni Pemuda Gereja (FSPG) GMIM** into a fast, mobile-first static web archive.

Built with zero runtime backend or database dependencies, the entire site compiles into static HTML/CSS/JS at build time with strict schema and referential integrity validation.

### Archive Snapshot

- **791 statically generated pages** (`astro build` in ~9s)
- **614 canonical GMIM congregations** across **139 Wilayah**
- **7 archived editions** (`2019`, `2021`, `2022`, `2023`, `2024`, `2025`, `2026`)
- **128 official competition series** spanning Choirs (*Big Choir, Small Choir, Equal Choir, Male Choir*), *Vocal Group*, *CCPG*, *Band Rohani*, *Teater Rohani*, *Tarian Kreatif*, *Rebana*, *Banners*, *Youth Singer*, *Kolintang*, and *Masamper*

---

## Key Features

- **Edition Landing Pages (`/[year]`):** Dedicated edition portals with official logos, themes, host regions, dates, and category indices.
- **Competition Standings (`/[year]/[category]/[seri]`):** Podium summaries, full score tables or knockout brackets, medal filters (*Gold / Silver / Bronze*), stage schedules, Google Maps venue pins, official YouTube livestreams, and local committee (*Panlok*) Instagram directories.
- **Congregation Profiles (`/jemaat/[slug]`):** Auto-generated encyclopedia profile for every congregation with a wiki-style infobox, all-time competition history, podium & medal counts, all-time highest score, latest known *Seri*, and optional Markdown narrative bios (`src/content/jemaat-bio/`).
- **FSPGpedia Score (`/peringkat`):** Independent build-time historical achievement rating and leaderboard (`S`, `A`, `B`, `C`) across 607 scored congregations, incorporating a 4-tier category hierarchy, *Seri* multipliers, recency decay weighting, anti-spam participation caps, and Wilayah filtering.
- **Instant Global Search:** Client-side search on the homepage across editions, competition categories, congregations, and Wilayah with zero server round-trips.
- **Technical SEO:** Per-edition `1200×630` Open Graph preview images, dynamic XML sitemap with `<lastmod>`, `WebSite` / `Organization` / `Event` / `BreadcrumbList` JSON-LD structured data, and `site.webmanifest`.

---

## Tech Stack & Architecture

| Layer | Technology |
| --- | --- |
| Framework | [Astro](https://astro.build) (Static Site Generation) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`) |
| Data & Validation | YAML flat-file archive + Astro Content Collections & Zod schemas |
| Build-Time Analytics | Custom TypeScript engines (`jemaatStats.ts`, `fspgTier.ts`) |

### Project Structure

```text
FSPGpedia/
├── public/
│   ├── images/              # Brand logos, official edition logos, OG cards
│   ├── favicon.png
│   ├── apple-touch-icon.png
│   ├── robots.txt
│   └── site.webmanifest
├── src/
│   ├── components/          # Reusable UI (StandingsTable, Podium, Infobox, notices)
│   ├── content/
│   │   └── jemaat-bio/      # Optional Markdown narrative bios per congregation
│   ├── data/
│   │   ├── jemaat.yaml      # Canonical registry of 614 GMIM congregations
│   │   └── events/          # Per-edition / category / seri competition YAML files
│   ├── layouts/
│   │   └── BaseLayout.astro # Shared shell, navigation, SEO meta & JSON-LD
│   ├── lib/
│   │   ├── constants.ts     # Editions, categories, Seri mappings, helpers
│   │   ├── stats.ts         # Competition standings & bracket calculations
│   │   ├── jemaatStats.ts   # Build-time aggregation & strict ID validation
│   │   ├── fspgTier.ts      # FSPGpedia Score rating & tiering engine
│   │   ├── panduan.ts       # Edition metadata & official guide excerpts
│   │   └── seo.ts           # BreadcrumbList & Event JSON-LD builders
│   ├── pages/
│   │   ├── index.astro      # Portal homepage & global live search
│   │   ├── peringkat.astro  # FSPGpedia Score leaderboard
│   │   ├── sitemap.xml.ts   # Dynamic XML sitemap
│   │   ├── jemaat/          # Congregation directory & profile routes
│   │   └── [year]/          # Edition hubs & competition standings routes
│   └── content.config.ts    # Astro Content Collections & Zod schemas
├── astro.config.mjs
└── package.json
```

---

## Local Development

### Prerequisites

- Node.js 20+ and npm

### Commands

```bash
# Install dependencies
npm install

# Start local dev server (http://localhost:4321)
npm run dev

# Run strict schema/data validation and build static site into ./dist
npm run build

# Preview production build locally
npm run preview
```

> **Build-Time Data Integrity:** `npm run build` validates every YAML file against `src/content.config.ts` and verifies that every `jemaat_id` in `src/data/events/` maps to a canonical entry in `src/data/jemaat.yaml`. Any mismatch or typo fails the build immediately.

---

## Disclaimer

Competition records are indexed from official **KPPS GMIM** recaps (with partial non-KPPS editions clearly marked in the UI). **FSPGpedia Score** is an independent historical achievement index calculated automatically from archived results and is **not** an official *Seri* classification by KPPS GMIM.

---

## Maintainer & Corrections

Managed by **William Jeremy Gigir**

- Website: [https://fspgpedia.web.id](https://fspgpedia.web.id)
- Instagram: [@williammjeremy](https://www.instagram.com/williammjeremy/)
- Email: `wiliamjeremy8912@gmail.com`

Have archived FSPG results from earlier editions or spotted a data correction? Feel free to reach out via Instagram or email.
