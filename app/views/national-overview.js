// View 1: National Macroeconomic Overview (First-Load Landing Chapter)
// Renders 6 verified KPI cards with 12-year sparklines, interactive 2014–2025 GDP & CPI SVG chart,
// clickable 6-Region Vietnam Choropleth preview, and 2025 GDP sectoral breakdown.

import {
  ANNUAL_GDP_CPI_SERIES_2014_2025,
  GDP_SECTOR_SHARES_2025,
  HEADLINE_MACRO_KPIS_2025,
  MINI_REGION_SUMMARY_2024,
} from '../data/headline-macro-series.js';

function buildSparklineSvg(values, strokeColor) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const w = 156;
  const h = 26;
  const pts = values.map((v, idx) => {
    const x = (idx / (values.length - 1)) * (w - 8) + 4;
    const y = h - 4 - ((v - min) / span) * (h - 8);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const lastPt = pts[pts.length - 1].split(',');
  const areaPts = `4,${h - 2} ${pts.join(' ')} ${w - 4},${h - 2}`;
  return `<svg class="kpi-spark" viewBox="0 0 ${w} ${h}" aria-hidden="true">
    <polygon points="${areaPts}" fill="${strokeColor}" fill-opacity="0.11"/>
    <polyline points="${pts.join(' ')}" fill="none" stroke="${strokeColor}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="${lastPt[0]}" cy="${lastPt[1]}" r="2.6" fill="${strokeColor}"/>
  </svg>`;
}

export function buildMacroKpiCardMarkup(kpi) {
  const stroke = kpi.deltaTone === 'up' ? '#176d63' : kpi.cardClass === 'accent-top' ? '#c84b24' : '#1b4965';
  return `<article class="kpi-card ${kpi.cardClass}">
    <div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;">
        <span class="kpi-label">${kpi.label}</span>
        <a href="${kpi.route}" class="btn-link-inline" aria-label="Explore ${kpi.label}">→</a>
      </div>
      <div class="kpi-value-row">
        <strong class="kpi-value">${kpi.value}</strong>
        <span class="kpi-delta ${kpi.deltaTone}">${kpi.delta}</span>
      </div>
      <div class="kpi-subnote">${kpi.subnote}</div>
    </div>
    <div>
      ${buildSparklineSvg(kpi.spark, stroke)}
      <span class="cite-tag">${kpi.source}</span>
    </div>
  </article>`;
}

export function drawMacroGdpCpiSvgChart(mode, selectedYear) {
  const rows = ANNUAL_GDP_CPI_SERIES_2014_2025;
  const W = 640;
  const H = 268;
  const padL = 44;
  const padR = 44;
  const padT = 22;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xOf = (idx) => padL + (idx / (rows.length - 1)) * plotW;

  if (mode === 'nominal') {
    const maxB = 560;
    const maxPc = 5600;
    const yB = (v) => padT + plotH - (v / maxB) * plotH;
    const yPc = (v) => padT + plotH - (v / maxPc) * plotH;

    const bars = rows.map((r, idx) => {
      const cx = xOf(idx);
      const bw = 24;
      const top = yB(r.nominalGdpUsdB);
      const bh = padT + plotH - top;
      const isSel = r.year === selectedYear;
      return `<g class="year-hit" data-year="${r.year}" style="cursor:pointer">
        <rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="2"
          fill="${isSel ? '#c84b24' : '#1b4965'}" fill-opacity="${isSel ? '0.92' : '0.78'}"/>
        <text x="${cx.toFixed(1)}" y="${(top - 5).toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="#102338">$${Math.round(r.nominalGdpUsdB)}B</text>
        <text x="${cx.toFixed(1)}" y="${H - 11}" text-anchor="middle" font-size="10.5" font-weight="${isSel ? '800' : '600'}" fill="${isSel ? '#c84b24' : '#34495e'}">${r.year}</text>
      </g>`;
    }).join('');

    const pcPts = rows.map((r, idx) => `${xOf(idx).toFixed(1)},${yPc(r.gdpPerCapitaUsd).toFixed(1)}`).join(' ');
    const pcDots = rows.map((r, idx) => {
      const cx = xOf(idx);
      const cy = yPc(r.gdpPerCapitaUsd);
      return `<circle class="year-hit" data-year="${r.year}" cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.year === selectedYear ? 4.8 : 3.2}" fill="#176d63" stroke="#fff" stroke-width="1.4" style="cursor:pointer"/>`;
    }).join('');

    const grids = [0, 140, 280, 420, 560].map((gv) => {
      const y = yB(gv);
      const pc = gv * 10;
      return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e3dccf" stroke-dasharray="${gv === 0 ? 'none' : '3,3'}"/>
        <text x="${padL - 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="#55687b">$${gv}B</text>
        <text x="${W - padR + 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="start" font-size="10" fill="#176d63">$${pc}</text>`;
    }).join('');

    return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vietnam Nominal GDP and GDP per Capita 2014 to 2025">
      ${grids}
      ${bars}
      <polyline points="${pcPts}" fill="none" stroke="#176d63" stroke-width="2.4"/>
      ${pcDots}
      <g transform="translate(${padL}, 11)" font-size="10.5" font-weight="700">
        <rect x="0" y="-8" width="10" height="8" fill="#1b4965"/><text x="14" y="-1" fill="#102338">Nominal GDP ($B, left axis)</text>
        <line x1="178" y1="-4" x2="194" y2="-4" stroke="#176d63" stroke-width="2.4"/><circle cx="186" cy="-4" r="3" fill="#176d63"/>
        <text x="200" y="-1" fill="#176d63">GDP per Capita ($, right axis)</text>
      </g>
    </svg>`;
  }

  // Default mode: Real GDP Growth (%) vs Headline CPI Inflation (%)
  const maxPct = 10.0;
  const yPct = (v) => padT + plotH - (v / maxPct) * plotH;

  const covidX1 = (xOf(6) + xOf(5)) / 2;
  const covidX2 = (xOf(7) + xOf(8)) / 2;

  const grids = [0, 2, 4, 6, 8, 10].map((gv) => {
    const y = yPct(gv);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e3dccf" stroke-dasharray="${gv === 0 ? 'none' : '3,3'}"/>
      <text x="${padL - 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="10" fill="#55687b">${gv}%</text>`;
  }).join('');

  const ceilingY = yPct(4.5);

  const gdpBars = rows.map((r, idx) => {
    const cx = xOf(idx);
    const bw = 23;
    const top = yPct(r.gdpGrowth);
    const bh = padT + plotH - top;
    const isSel = r.year === selectedYear;
    const labelY = r.cpi > r.gdpGrowth ? top + 12 : top - 5;
    const labelFill = r.cpi > r.gdpGrowth ? '#ffffff' : '#102338';
    return `<g class="year-hit" data-year="${r.year}" style="cursor:pointer">
      <rect x="${(cx - bw / 2).toFixed(1)}" y="${top.toFixed(1)}" width="${bw}" height="${bh.toFixed(1)}" rx="2"
        fill="${isSel ? '#102338' : '#1b4965'}" fill-opacity="${isSel ? '0.96' : '0.82'}" stroke="${isSel ? '#c84b24' : 'none'}" stroke-width="1.5"/>
      <text x="${cx.toFixed(1)}" y="${labelY.toFixed(1)}" text-anchor="middle" font-size="9.5" font-weight="700" fill="${labelFill}">${r.gdpGrowth.toFixed(2)}%</text>
      <text x="${cx.toFixed(1)}" y="${H - 11}" text-anchor="middle" font-size="10.5" font-weight="${isSel ? '800' : '600'}" fill="${isSel ? '#c84b24' : '#34495e'}">${r.year}</text>
    </g>`;
  }).join('');

  const cpiPts = rows.map((r, idx) => `${xOf(idx).toFixed(1)},${yPct(r.cpi).toFixed(1)}`).join(' ');
  const cpiMarks = rows.map((r, idx) => {
    const cx = xOf(idx);
    const cy = yPct(r.cpi);
    const showLabel = r.year === 2015 || r.year === 2021 || r.year === 2024 || r.year === 2025 || r.year === selectedYear;
    return `<g class="year-hit" data-year="${r.year}" style="cursor:pointer">
      <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.year === selectedYear ? 5 : 3.4}" fill="#c84b24" stroke="#ffffff" stroke-width="1.5"/>
      ${showLabel ? `<rect x="${(cx - 19).toFixed(1)}" y="${(cy + 6).toFixed(1)}" width="38" height="13" rx="2" fill="#fff9f6" stroke="#c84b24" stroke-width="0.7"/>
      <text x="${cx.toFixed(1)}" y="${(cy + 15.5).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#c84b24">${r.cpi.toFixed(2)}%</text>` : ''}
    </g>`;
  }).join('');

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vietnam Real GDP Growth vs Headline CPI Inflation 2014 to 2025">
    <rect x="${covidX1.toFixed(1)}" y="${padT}" width="${(covidX2 - covidX1).toFixed(1)}" height="${plotH}" fill="#f2ece0" opacity="0.75"/>
    <text x="${((covidX1 + covidX2) / 2).toFixed(1)}" y="${padT + 12}" text-anchor="middle" font-size="9" font-weight="700" fill="#55687b">COVID-19 Shock</text>
    ${grids}
    <line x1="${padL}" y1="${ceilingY.toFixed(1)}" x2="${W - padR}" y2="${ceilingY.toFixed(1)}" stroke="#c84b24" stroke-width="1" stroke-dasharray="5,3" opacity="0.7"/>
    <text x="${((covidX1 + covidX2) / 2).toFixed(1)}" y="${(ceilingY - 5).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#c84b24">4.5% CPI Target</text>
    ${gdpBars}
    <polyline points="${cpiPts}" fill="none" stroke="#c84b24" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${cpiMarks}
    <g transform="translate(${padL}, 12)" font-size="10.5" font-weight="700">
      <rect x="0" y="-8" width="10" height="8" rx="1" fill="#1b4965"/><text x="14" y="-1" fill="#102338">Real GDP Growth (% YoY)</text>
      <line x1="168" y1="-4" x2="186" y2="-4" stroke="#c84b24" stroke-width="2.5"/><circle cx="177" cy="-4" r="3.2" fill="#c84b24"/>
      <text x="191" y="-1" fill="#c84b24">Headline CPI Inflation (% Annual Avg.)</text>
    </g>
  </svg>`;
}

export function drawMiniVietnamRegionsSvg() {
  const colorByRegion = {
    'southeast': '#c84b24',
    'red-river': '#1b4965',
    'mekong': '#176d63',
    'central-coast': '#3e7cb1',
    'central-highlands': '#d48c46',
    'north-mountains': '#8c9ba5',
  };

  return `<svg class="chart-svg" viewBox="0 0 340 225" role="img" aria-label="Vietnam 6 Socio-Economic Regions Monthly Per-Capita Income Map">
    <rect x="0" y="0" width="340" height="225" rx="3" fill="#f6f2e9"/>
    <!-- Northern Midlands & Mountains -->
    <path class="region-shape" data-region="north-mountains" d="M 38,34 L 68,12 L 106,16 L 122,34 L 98,38 L 82,54 L 54,56 L 34,46 Z" fill="${colorByRegion['north-mountains']}" stroke="#ffffff" stroke-width="1.2"/>
    <!-- Red River Delta -->
    <path class="region-shape" data-region="red-river" d="M 82,38 L 120,35 L 126,48 L 104,61 L 83,56 Z" fill="${colorByRegion['red-river']}" stroke="#ffffff" stroke-width="1.2"/>
    <!-- North Central & Central Coast -->
    <path class="region-shape" data-region="central-coast" d="M 68,56 L 102,60 L 116,92 L 146,120 L 154,154 L 136,176 L 122,172 L 134,150 L 126,122 L 96,95 L 66,68 Z" fill="${colorByRegion['central-coast']}" stroke="#ffffff" stroke-width="1.2"/>
    <!-- Central Highlands -->
    <path class="region-shape" data-region="central-highlands" d="M 114,122 L 132,124 L 136,154 L 120,171 L 106,160 L 108,136 Z" fill="${colorByRegion['central-highlands']}" stroke="#ffffff" stroke-width="1.2"/>
    <!-- Southeast -->
    <path class="region-shape" data-region="southeast" d="M 92,164 L 122,168 L 128,182 L 110,191 L 92,182 Z" fill="${colorByRegion['southeast']}" stroke="#ffffff" stroke-width="1.2"/>
    <!-- Mekong River Delta -->
    <path class="region-shape" data-region="mekong" d="M 66,181 L 96,181 L 109,192 L 92,212 L 73,217 L 68,198 Z" fill="${colorByRegion['mekong']}" stroke="#ffffff" stroke-width="1.2"/>
    <circle cx="58" cy="193" r="2.5" fill="${colorByRegion['mekong']}"/>

    <!-- Sovereign Archipelagos in Bien Dong -->
    <g fill="#1b4965" stroke="#1b4965">
      <rect x="155" y="96" width="66" height="20" rx="2" fill="#eef3f7" stroke="#9ab0c2" stroke-dasharray="2,2" stroke-width="0.8"/>
      <circle cx="163" cy="106" r="1.5"/><circle cx="168" cy="104" r="1.2"/><circle cx="166" cy="109" r="1.2"/>
      <text x="174" y="109" font-size="7.6" font-weight="700" stroke="none" fill="#1b4965">Hoàng Sa</text>

      <rect x="155" y="176" width="66" height="20" rx="2" fill="#eef3f7" stroke="#9ab0c2" stroke-dasharray="2,2" stroke-width="0.8"/>
      <circle cx="163" cy="186" r="1.5"/><circle cx="168" cy="184" r="1.2"/><circle cx="166" cy="189" r="1.2"/>
      <text x="174" y="189" font-size="7.6" font-weight="700" stroke="none" fill="#1b4965">Trường Sa</text>
    </g>

    <!-- Direct Editorial Callout Table Inside Right Side of Map Frame -->
    <g transform="translate(226, 12)" font-size="9.2">
      <text x="0" y="8" font-weight="800" fill="#102338" font-size="9.6">Income / Mo (VHLSS)</text>
      ${MINI_REGION_SUMMARY_2024.map((r, i) => {
        const y = 24 + i * 31;
        return `<g class="region-shape" data-region="${r.id}" transform="translate(0, ${y})">
          <rect x="0" y="-9" width="106" height="26" rx="2" fill="#ffffff" stroke="#d5cdbe" stroke-width="0.8"/>
          <rect x="0" y="-9" width="4" height="26" fill="${colorByRegion[r.id]}"/>
          <text x="8" y="1" font-weight="700" fill="#102338">${r.code} · ${(r.incomeK / 1000).toFixed(2)}M ₫</text>
          <text x="8" y="12" font-size="8" fill="#55687b">GRDP ${r.grdpShare}% · Pov ${r.povertyPct}%</text>
        </g>`;
      }).join('')}
    </g>
  </svg>`;
}

export function renderNationalOverviewPage(container, state) {
  let chartMode = state.overviewChartMode || 'rates';
  let selectedYear = state.overviewSelectedYear || 2025;

  const paint = () => {
    const activeRow = ANNUAL_GDP_CPI_SERIES_2014_2025.find((r) => r.year === selectedYear) || ANNUAL_GDP_CPI_SERIES_2014_2025[11];
    const tradeBalance = (activeRow.exportsB - activeRow.importsB).toFixed(2);

    container.innerHTML = `
      <div class="chapter-banner">
        <div>
          <h1 class="chapter-title">National Macroeconomic &amp; Regional Yearbook Overview</h1>
          <p class="chapter-lead">Headline macro-financial accounts, consumer price stability, external merchandise balance, and regional income disparities across Vietnam.</p>
        </div>
        <div class="chapter-actions">
          <button type="button" class="btn-action" id="export-macro-csv-btn">Export 2014–2025 CSV</button>
          <a href="#regions-map" class="btn-action primary" style="text-decoration:none;">Explore 6 Regions →</a>
        </div>
      </div>

      <section class="kpi-strip-6" aria-label="Headline National Key Performance Indicators">
        ${HEADLINE_MACRO_KPIS_2025.map(buildMacroKpiCardMarkup).join('')}
      </section>

      <section class="grid-12">
        <div class="col-7 atlas-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">12-Year Macroeconomic Trajectory (2014–2025)</h2>
              <p class="panel-subtitle">Click any bar or marker to inspect annual National Accounts &amp; CPI series</p>
            </div>
            <div class="pill-group" role="group" aria-label="Chart metric mode">
              <button type="button" class="filter-pill ${chartMode === 'rates' ? 'is-active' : ''}" data-mode="rates">GDP &amp; CPI (%)</button>
              <button type="button" class="filter-pill ${chartMode === 'nominal' ? 'is-active' : ''}" data-mode="nominal">Nominal ($B) &amp; Per Capita</button>
            </div>
          </div>

          <div class="inspector-bar num" id="macro-year-inspector">
            <span><strong>Year ${activeRow.year}:</strong> Real GDP <strong>+${activeRow.gdpGrowth.toFixed(2)}%</strong> · CPI <strong>+${activeRow.cpi.toFixed(2)}%</strong> · GDP <strong>$${activeRow.nominalGdpUsdB.toFixed(1)}B</strong> ($${activeRow.gdpPerCapitaUsd.toLocaleString()}/cap) · Trade <strong>+$${tradeBalance}B</strong></span>
            <span style="color:#55687b;font-weight:600;">${activeRow.source}</span>
          </div>

          <div id="overview-chart-mount">
            ${drawMacroGdpCpiSvgChart(chartMode, selectedYear)}
          </div>

          <div class="panel-foot">
            <span><strong>Source:</strong> 2014–2025 · GSO / NSO Vietnam National Accounts &amp; Price Dept; World Bank WDI</span>
            <a href="#calculators" class="btn-link-inline">Open Chained CPI Adjuster →</a>
          </div>
        </div>

        <div class="col-5 atlas-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">6 Socio-Economic Regions &amp; GDP Structure</h2>
              <p class="panel-subtitle">Click a region to compare VHLSS household income &amp; poverty</p>
            </div>
            <a href="#regions-map" class="btn-link-inline">Full Atlas →</a>
          </div>

          <div id="mini-map-mount">
            ${drawMiniVietnamRegionsSvg()}
          </div>

          <div style="margin-top:6px;">
            <div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;">
              <span>2025 GDP Value-Added Share ($514.2B)</span>
              <span class="num" style="color:#55687b;">2025 · GSO / NSO (Sum 100.0%)</span>
            </div>
            <div class="stacked-bar" role="img" aria-label="2025 GDP composition">
              ${GDP_SECTOR_SHARES_2025.map((s) => `<div style="width:${s.share2025}%;background:${s.color};" title="${s.name}: ${s.share2025}%"></div>`).join('')}
            </div>
            <div class="stacked-legend num">
              ${GDP_SECTOR_SHARES_2025.map((s) => `<span><i class="legend-dot" style="background:${s.color};"></i>${s.name.split(',')[0]}: <strong>${s.share2025}%</strong></span>`).join('')}
            </div>
          </div>

          <div class="panel-foot">
            <span><strong>Source:</strong> 2024 · GSO VHLSS &amp; 2025 · GSO National Accounts</span>
            <a href="#demographics" class="btn-link-inline">Age Pyramid →</a>
          </div>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        chartMode = btn.getAttribute('data-mode');
        state.overviewChartMode = chartMode;
        paint();
      });
    });

    container.querySelectorAll('.year-hit').forEach((node) => {
      node.addEventListener('click', () => {
        selectedYear = Number(node.getAttribute('data-year'));
        state.overviewSelectedYear = selectedYear;
        paint();
      });
    });

    container.querySelectorAll('[data-region]').forEach((node) => {
      node.addEventListener('click', () => {
        state.selectedRegionA = node.getAttribute('data-region');
        window.location.hash = '#regions-map';
      });
    });

    const exportBtn = container.querySelector('#export-macro-csv-btn');
    if (exportBtn) {
      exportBtn.addEventListener('click', async () => {
        const exporter = await import('../core/csv-citation-exporter.js');
        exporter.downloadDatasetAsCsv(
          'vietstat-macroeconomic-series-2014-2025.csv',
          ['Year', 'Real_GDP_Growth_Pct', 'Headline_CPI_Pct', 'Nominal_GDP_USD_B', 'GDP_Per_Capita_USD', 'Population_M', 'Exports_USD_B', 'Imports_USD_B', 'Source'],
          ANNUAL_GDP_CPI_SERIES_2014_2025.map((r) => [
            r.year, r.gdpGrowth, r.cpi, r.nominalGdpUsdB, r.gdpPerCapitaUsd, r.popM, r.exportsB, r.importsB, r.source,
          ])
        );
      });
    }
  };

  paint();
}
