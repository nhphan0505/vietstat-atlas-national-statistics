# vietstat-atlas-national-statistics

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nhphan0505/vietstat-atlas-national-statistics/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nhphan0505/vietstat-atlas-national-statistics/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

VIETSTAT ATLAS is an offline-first national statistical yearbook and 6-region socio-economic explorer for Vietnam (2014–2025), featuring source-cited GSO/NSO, VHLSS, Customs, EVN, and MOH series, interactive SVG charts, a 17-cohort population pyramid, regional choropleth comparison, chained CPI purchasing-power calculators, and CSV/citation export.

## Architecture & Chapters

- **First-Load Shell (`16.3 KB gzip-9`, 5 files)**: `app/index.html`, `app/styles/editorial-atlas.css`, `app/core/router-shell.js`, `app/views/national-overview.js`, and `app/data/headline-macro-series.js`.
- **Deferred Analytical Chapters & Tools (`import()`, 9 files)**:
  - `app/data/indicator-search-catalog.js` — Live 52-indicator search catalog loaded on demand
  - `#economy-prices` — 11-group CPI basket weights (`100.00%` weight sum, `+3.31%` weighted YoY), GDP sectoral structure, labor market, and realized FDI (`app/views/economy-prices-labor.js`)
  - `#demographics` — Interactive 17-cohort age-sex pyramid (`2014` / `2025` / `2034`) paired with live CPI & regional income quintile calculators (`app/views/demographics-pyramid.js`)
  - `#regions-map` — Vietnam 6 socio-economic regions choropleth & 12 key provinces head-to-head comparator (`app/views/regional-atlas-explorer.js`)
  - `#trade-industry` — Merchandise exports/imports (`$930.05B`), EVN power generation vs capacity mix, healthcare, and education (`app/views/trade-energy-social.js`)
  - `#calculators` — Chained CPI deflator, regional living-cost planner, and UTF-8 CSV / APA / BibTeX citation exporter (`app/views/action-calculators-lab.js`, `app/core/csv-citation-exporter.js`)

## Run it

```sh
node serve.ts
```

Build and verify `/output` dossier locally:

```sh
MAKEFUN_OUTPUT_DIR=./out-verify node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?ref=33843bkt&utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
