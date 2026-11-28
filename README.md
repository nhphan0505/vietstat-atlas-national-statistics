# vietstat-atlas-national-statistics

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/nhphan0505/vietstat-atlas-national-statistics/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/nhphan0505/vietstat-atlas-national-statistics/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

VIETSTAT ATLAS is an offline-first national statistical yearbook and 6-region socio-economic explorer for Vietnam (2014–2025), featuring source-cited GSO/NSO, VHLSS, Customs, EVN, and MOH series, interactive SVG charts, a 17-cohort population pyramid, regional choropleth comparison, chained CPI purchasing-power calculators, and CSV/citation export.

## Architecture & Chapters

- **First-Load Shell (`17.7 KB gzip-9`)**: `app/index.html`, `app/styles/editorial-atlas.css`, `app/core/router-shell.js`, `app/data/headline-macro-series.js`, and `app/views/national-overview.js`.
- **Deferred Analytical Chapters (`import()`)**:
  - `#economy-prices` — 11-group CPI basket weights, GDP sectoral structure, labor market, and realized FDI (`app/views/economy-prices-labor.js`)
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
