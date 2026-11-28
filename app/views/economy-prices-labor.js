// View 2: Economy, Consumer Price Basket (CPI) & Labor Market
// Detailed 11-group CPI inflation breakdown, GDP structural shift, labor force & FDI ledger.

import { ANNUAL_GDP_CPI_SERIES_2014_2025, GDP_SECTOR_SHARES_2025 } from '../data/headline-macro-series.js';
import { CPI_BASKET_GROUPS_2025, LABOR_AND_FDI_METRICS_2025 } from '../data/trade-energy-social-series.js';
import { downloadDatasetAsCsv } from '../core/csv-citation-exporter.js';

export function drawCpiBasketHorizontalSvg(groups) {
  const W = 576;
  const rowH = 23;
  const padT = 18;
  const padL = 216;
  const H = padT + groups.length * rowH + 12;
  const wtRightX = padL + 34;
  const zeroX = padL + 98;
  const scale = 28; // px per 1% YoY

  const bars = groups.map((g, idx) => {
    const y = padT + idx * rowH;
    const val = g.yoy2025;
    const barW = Math.abs(val) * scale;
    const barX = val >= 0 ? zeroX : zeroX - barW;
    const fill = val < 0 ? '#176d63' : val >= 4.5 ? '#c84b24' : '#1b4965';
    return `<g transform="translate(0, ${y})">
      <text x="${padL - 8}" y="13" text-anchor="end" font-size="10.4" font-weight="600" fill="#102338">${g.group}</text>
      <text x="${wtRightX}" y="13" text-anchor="end" font-size="9.5" fill="#55687b">${g.weightPct.toFixed(1)}%</text>
      <rect x="${barX.toFixed(1)}" y="3" width="${Math.max(barW, 2).toFixed(1)}" height="13" rx="1.5" fill="${fill}"/>
      <text x="${(val >= 0 ? barX + barW + 5 : barX - 5).toFixed(1)}" y="13" text-anchor="${val >= 0 ? 'start' : 'end'}" font-size="10" font-weight="700" fill="${fill}">${val > 0 ? '+' : ''}${val.toFixed(2)}%</text>
    </g>`;
  }).join('');

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="2025 CPI Inflation by 11 Official Consumption Groups">
    <text x="${padL - 8}" y="11" text-anchor="end" font-size="9.5" font-weight="700" fill="#55687b">Consumption Group</text>
    <text x="${wtRightX}" y="11" text-anchor="end" font-size="9.5" font-weight="700" fill="#55687b">Wt.</text>
    <line x1="${zeroX}" y1="${padT - 4}" x2="${zeroX}" y2="${H - 8}" stroke="#102338" stroke-width="1"/>
    ${bars}
  </svg>`;
}

export function renderEconomyPricesLaborPage(container) {
  let sortBy = 'weight';

  const paint = () => {
    const sortedCpi = [...CPI_BASKET_GROUPS_2025].sort((a, b) =>
      sortBy === 'weight' ? b.weightPct - a.weightPct : b.yoy2025 - a.yoy2025
    );

    container.innerHTML = `
      <div class="chapter-banner">
        <div>
          <h1 class="chapter-title">National Accounts, CPI Basket &amp; Labor Market</h1>
          <p class="chapter-lead">Disaggregated 11-category Consumer Price Index weights, GDP sectoral contributions, employment, and FDI capital disbursement.</p>
        </div>
        <div class="chapter-actions">
          <button type="button" class="btn-action" id="btn-export-cpi">Export CPI Basket CSV</button>
          <a href="#calculators" class="btn-action primary" style="text-decoration:none;">Chained CPI Calculator →</a>
        </div>
      </div>

      <section class="grid-12" style="margin-bottom:10px;">
        <div class="col-7 atlas-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">2025 CPI Basket Breakdown (11 Official GSO Groups)</h2>
              <p class="panel-subtitle">Weights sum to 100.00% · Weighted headline CPI +3.31% (2025) &amp; +3.63% (2024)</p>
            </div>
            <div class="pill-group">
              <button type="button" class="filter-pill ${sortBy === 'weight' ? 'is-active' : ''}" data-cpi-sort="weight">By Basket Weight</button>
              <button type="button" class="filter-pill ${sortBy === 'inflation' ? 'is-active' : ''}" data-cpi-sort="inflation">By 2025 YoY %</button>
            </div>
          </div>

          ${drawCpiBasketHorizontalSvg(sortedCpi)}

          <div class="panel-foot">
            <span><strong>Source:</strong> 2025 · GSO Price Statistics Dept (Base Basket Weights)</span>
            <span>Healthcare (+6.84%) &amp; Housing (+4.95%) led price pressure; Fuel (-0.84%) eased</span>
          </div>
        </div>

        <div class="col-5 atlas-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">GDP Sectoral Output &amp; Labor / FDI</h2>
              <p class="panel-subtitle">2025 Real GDP +8.02% ($514.2B · VND 12.85 quadrillion)</p>
            </div>
          </div>

          <div class="table-scroll" style="margin-bottom:8px;">
            <table class="stat-table num">
              <thead>
                <tr>
                  <th>Economic Sector</th>
                  <th class="align-right">2024</th>
                  <th class="align-right">2025</th>
                  <th class="align-right">Growth</th>
                  <th>Source</th>
                </tr>
              </thead>
              <tbody>
                ${GDP_SECTOR_SHARES_2025.map((s) => `
                  <tr>
                    <td><i class="legend-dot" style="background:${s.color};"></i><strong>${s.name}</strong></td>
                    <td class="align-right">${s.share2024.toFixed(2)}%</td>
                    <td class="align-right"><strong>${s.share2025.toFixed(2)}%</strong></td>
                    <td class="align-right" style="color:#176d63;font-weight:700;">+${s.growth2025.toFixed(2)}%</td>
                    <td style="font-size:10px;color:#55687b;">${s.source}</td>
                  </tr>
                `).join('')}
                <tr style="background:#f6f2e9;font-weight:700;">
                  <td>Total Gross Domestic Product</td>
                  <td class="align-right">100.00%</td>
                  <td class="align-right">100.00%</td>
                  <td class="align-right" style="color:#176d63;">+8.02%</td>
                  <td style="font-size:10px;color:#55687b;">2025 · GSO / NSO</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h3 class="panel-title" style="font-size:14px;margin:4px 0;">Labor Force, Wages &amp; Realized FDI (2025)</h3>
          <div class="table-scroll">
            <table class="stat-table num">
              <thead>
                <tr>
                  <th>Indicator</th>
                  <th class="align-right">2025 Figure</th>
                  <th>Source &amp; Detail</th>
                </tr>
              </thead>
              <tbody>
                ${LABOR_AND_FDI_METRICS_2025.map((m) => `
                  <tr>
                    <td><strong>${m.metric}</strong><br><small style="color:#55687b;">${m.change}</small></td>
                    <td class="align-right"><strong>${m.value}</strong></td>
                    <td><span style="font-size:10.5px;color:#55687b;">${m.source}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>

          <div class="panel-foot">
            <span><strong>Source:</strong> 2025 · GSO National Accounts &amp; Labor Force Survey</span>
          </div>
        </div>
      </section>

      <section class="atlas-panel">
        <div class="panel-head">
          <div>
            <h2 class="panel-title">Complete 12-Year Macroeconomic Ledger (2014–2025)</h2>
            <p class="panel-subtitle">Every observation paired with publication year and primary statistical authority</p>
          </div>
        </div>
        <div class="table-scroll">
          <table class="stat-table num">
            <thead>
              <tr>
                <th>Year</th>
                <th class="align-right">Real GDP (%)</th>
                <th class="align-right">Headline CPI (%)</th>
                <th class="align-right">Nominal GDP ($B)</th>
                <th class="align-right">GDP / Capita ($)</th>
                <th class="align-right">Exports ($B)</th>
                <th class="align-right">Imports ($B)</th>
                <th class="align-right">Trade Bal. ($B)</th>
                <th>Year · Official Source</th>
              </tr>
            </thead>
            <tbody>
              ${[...ANNUAL_GDP_CPI_SERIES_2014_2025].reverse().map((r) => {
                const bal = r.exportsB - r.importsB;
                return `<tr>
                  <td><strong>${r.year}</strong></td>
                  <td class="align-right">+${r.gdpGrowth.toFixed(2)}%</td>
                  <td class="align-right">+${r.cpi.toFixed(2)}%</td>
                  <td class="align-right">$${r.nominalGdpUsdB.toFixed(1)}B</td>
                  <td class="align-right">$${r.gdpPerCapitaUsd.toLocaleString()}</td>
                  <td class="align-right">$${r.exportsB.toFixed(2)}B</td>
                  <td class="align-right">$${r.importsB.toFixed(2)}B</td>
                  <td class="align-right" style="color:${bal >= 0 ? '#176d63' : '#a62626'};font-weight:700;">${bal >= 0 ? '+' : ''}$${bal.toFixed(2)}B</td>
                  <td style="color:#55687b;font-size:11px;">${r.source}</td>
                </tr>`;
              }).join('')}
            </tbody>
          </table>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-cpi-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sortBy = btn.getAttribute('data-cpi-sort');
        paint();
      });
    });

    const expBtn = container.querySelector('#btn-export-cpi');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        downloadDatasetAsCsv(
          'vietstat-cpi-basket-2025.csv',
          ['Consumption_Group', 'Basket_Weight_Pct', 'CPI_2024_YoY_Pct', 'CPI_2025_YoY_Pct', 'Primary_Driver', 'Source'],
          CPI_BASKET_GROUPS_2025.map((g) => [g.group, g.weightPct, g.yoy2024, g.yoy2025, g.driver, g.source])
        );
      });
    }
  };

  paint();
}
