// View 5: External Merchandise Trade, National Power System & Health/Education Compendium
// Renders 2014–2025 export/import/surplus SVG chart, top commodities & partners, EVN electricity
// generation vs installed capacity mix, and decade progress in healthcare and education.

import { ANNUAL_GDP_CPI_SERIES_2014_2025 } from '../data/headline-macro-series.js';
import {
  BILATERAL_TRADE_PARTNERS_2025,
  HEALTH_EDUCATION_INDICATORS,
  POWER_GENERATION_MIX_2025,
  TOP_EXPORT_COMMODITIES_2025,
} from '../data/trade-energy-social-series.js';
import { downloadDatasetAsCsv } from '../core/csv-citation-exporter.js';

export function drawMerchandiseTradeSvgChart() {
  const rows = ANNUAL_GDP_CPI_SERIES_2014_2025;
  const W = 620;
  const H = 235;
  const padL = 44;
  const padR = 20;
  const padT = 24;
  const padB = 30;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const maxB = 500;
  const yOf = (v) => padT + plotH - (v / maxB) * plotH;

  const grids = [0, 125, 250, 375, 500].map((g) => {
    const y = yOf(g);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${W - padR}" y2="${y.toFixed(1)}" stroke="#e3dccf" stroke-dasharray="${g === 0 ? 'none' : '3,3'}"/>
      <text x="${padL - 6}" y="${(y + 3.5).toFixed(1)}" text-anchor="end" font-size="9.5" fill="#55687b">$${g}B</text>`;
  }).join('');

  const groupW = plotW / rows.length;
  const bars = rows.map((r, idx) => {
    const gx = padL + idx * groupW + groupW / 2;
    const ey = yOf(r.exportsB);
    const iy = yOf(r.importsB);
    return `<g>
      <rect x="${(gx - 11).toFixed(1)}" y="${ey.toFixed(1)}" width="10" height="${(padT + plotH - ey).toFixed(1)}" rx="1" fill="#176d63"/>
      <rect x="${(gx + 1).toFixed(1)}" y="${iy.toFixed(1)}" width="10" height="${(padT + plotH - iy).toFixed(1)}" rx="1" fill="#1b4965" fill-opacity="0.78"/>
      ${r.year === 2025 || r.year === 2024 || r.year === 2014 ? `<text x="${gx.toFixed(1)}" y="${(Math.min(ey, iy) - 4).toFixed(1)}" text-anchor="middle" font-size="8.8" font-weight="700" fill="#102338">$${Math.round(r.exportsB)}B</text>` : ''}
      <text x="${gx.toFixed(1)}" y="${H - 10}" text-anchor="middle" font-size="9.8" font-weight="600" fill="#34495e">${r.year}</text>
    </g>`;
  }).join('');

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vietnam Merchandise Exports and Imports 2014 to 2025">
    ${grids}
    ${bars}
    <g transform="translate(${padL}, 13)" font-size="10" font-weight="700">
      <rect x="0" y="-8" width="9" height="8" fill="#176d63"/><text x="13" y="-1" fill="#102338">Exports ($475.04B in 2025)</text>
      <rect x="168" y="-8" width="9" height="8" fill="#1b4965"/><text x="181" y="-1" fill="#102338">Imports ($455.01B in 2025 · Surplus +$20.03B)</text>
    </g>
  </svg>`;
}

export function drawPowerSystemComparisonSvg() {
  const W = 440;
  const H = 175;
  const padL = 136;
  const barMaxW = 236;

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="2025 Power Generation Share vs Installed Capacity Share">
    <text x="${padL}" y="12" font-size="9.5" font-weight="700" fill="#102338">Solid: Generation (322.8 TWh) · Light: Capacity (87.6 GW)</text>
    ${POWER_GENERATION_MIX_2025.map((p, idx) => {
      const y = 24 + idx * 30;
      const gw = (p.genShare / 55) * barMaxW;
      const cw = (p.capShare / 55) * barMaxW;
      return `<g transform="translate(0, ${y})">
        <text x="${padL - 8}" y="11" text-anchor="end" font-size="10" font-weight="700" fill="#102338">${p.sourceName}</text>
        <rect x="${padL}" y="1" width="${gw.toFixed(1)}" height="9" rx="1.5" fill="${p.color}"/>
        <text x="${(padL + gw + 5).toFixed(1)}" y="9" font-size="9" font-weight="700" fill="${p.color}">${p.genShare}% (${p.genTwh} TWh)</text>
        <rect x="${padL}" y="12" width="${cw.toFixed(1)}" height="7" rx="1.5" fill="${p.color}" fill-opacity="0.35"/>
        <text x="${(padL + cw + 5).toFixed(1)}" y="19" font-size="8.5" fill="#55687b">${p.capShare}% cap (${p.capGw} GW)</text>
      </g>`;
    }).join('')}
  </svg>`;
}

export function renderTradeEnergySocialPage(container) {
  let tradeView = 'partners'; // 'partners' | 'commodities'

  const paint = () => {
    container.innerHTML = `
      <div class="chapter-banner">
        <div>
          <h1 class="chapter-title">External Merchandise Trade, Power Grid &amp; Social Compendium</h1>
          <p class="chapter-lead">Record $930.05B trade turnover (2025), 87.6 GW electricity generation mix, universal health insurance, and workforce education.</p>
        </div>
        <div class="chapter-actions">
          <button type="button" class="btn-action" id="btn-export-trade-csv">Export Trade &amp; Energy CSV</button>
        </div>
      </div>

      <section class="grid-12" style="margin-bottom:10px;">
        <div class="col-7 atlas-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">External Merchandise Trade ($930.05B Turnover in 2025)</h2>
              <p class="panel-subtitle">10th consecutive annual merchandise surplus (+$20.03B in 2025; +$24.77B in 2024)</p>
            </div>
            <div class="pill-group">
              <button type="button" class="filter-pill ${tradeView === 'partners' ? 'is-active' : ''}" data-trade-tab="partners">Major Partners</button>
              <button type="button" class="filter-pill ${tradeView === 'commodities' ? 'is-active' : ''}" data-trade-tab="commodities">Top Export Groups</button>
            </div>
          </div>

          ${drawMerchandiseTradeSvgChart()}

          <div class="table-scroll" style="margin-top:4px;">
            ${tradeView === 'partners' ? `
              <table class="stat-table num">
                <thead>
                  <tr>
                    <th>Trading Partner</th>
                    <th class="align-right">2025 Exports</th>
                    <th class="align-right">2025 Imports</th>
                    <th class="align-right">Bilateral Balance</th>
                    <th>Year · Source</th>
                  </tr>
                </thead>
                <tbody>
                  ${BILATERAL_TRADE_PARTNERS_2025.map((p) => `
                    <tr>
                      <td><strong>${p.partner}</strong></td>
                      <td class="align-right">$${p.exportsB.toFixed(2)}B</td>
                      <td class="align-right">$${p.importsB.toFixed(2)}B</td>
                      <td class="align-right" style="font-weight:700;color:${p.balanceB >= 0 ? '#176d63' : '#a62626'};">${p.balanceB >= 0 ? '+' : ''}$${p.balanceB.toFixed(2)}B</td>
                      <td style="font-size:10.5px;color:#55687b;">${p.source}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            ` : `
              <table class="stat-table num">
                <thead>
                  <tr>
                    <th>Export Commodity Group</th>
                    <th class="align-right">2025 Turnover</th>
                    <th class="align-right">YoY Growth</th>
                    <th class="align-right">Export Share</th>
                    <th>Year · Source</th>
                  </tr>
                </thead>
                <tbody>
                  ${TOP_EXPORT_COMMODITIES_2025.map((c) => `
                    <tr>
                      <td><strong>${c.item}</strong></td>
                      <td class="align-right"><strong>$${c.exportsB.toFixed(2)}B</strong></td>
                      <td class="align-right" style="color:#176d63;font-weight:700;">+${c.yoyPct.toFixed(1)}%</td>
                      <td class="align-right">${c.sharePct.toFixed(2)}%</td>
                      <td style="font-size:10.5px;color:#55687b;">${c.source}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            `}
          </div>
        </div>

        <div class="col-5 atlas-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">National Power System Mix (2025)</h2>
              <p class="panel-subtitle">322.8 TWh output (+4.6% YoY) · 87.6 GW total capacity (PDP8)</p>
            </div>
          </div>

          ${drawPowerSystemComparisonSvg()}

          <div style="border-top:1px solid var(--border-rule);margin-top:6px;padding-top:6px;">
            <h3 class="panel-title" style="font-size:14.5px;margin-bottom:5px;">Healthcare &amp; Education Progress (2014 → 2025)</h3>
            <div class="table-scroll">
              <table class="stat-table num">
                <thead>
                  <tr>
                    <th>Social Indicator</th>
                    <th class="align-right">2014</th>
                    <th class="align-right">2025</th>
                    <th>Source</th>
                  </tr>
                </thead>
                <tbody>
                  ${HEALTH_EDUCATION_INDICATORS.map((h) => `
                    <tr>
                      <td><strong>${h.indicator}</strong><br><small style="color:#55687b;">${h.targetNote}</small></td>
                      <td class="align-right">${h.val2014}</td>
                      <td class="align-right"><strong style="color:#176d63;">${h.val2025}</strong></td>
                      <td style="font-size:10px;color:#55687b;">${h.source}</td>
                    </tr>
                  `).join('')}
                </tbody>
              </table>
            </div>
          </div>

          <div class="panel-foot">
            <span><strong>Sources:</strong> 2025 · Vietnam Customs, EVN/MOIT, MOH/VSS, MOET</span>
          </div>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-trade-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tradeView = btn.getAttribute('data-trade-tab');
        paint();
      });
    });

    const expBtn = container.querySelector('#btn-export-trade-csv');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        downloadDatasetAsCsv(
          'vietstat-trade-and-power-2025.csv',
          ['Category', 'Item', 'Primary_Value', 'Secondary_Value', 'Source'],
          [
            ...TOP_EXPORT_COMMODITIES_2025.map((c) => ['Export Commodity', c.item, `$${c.exportsB}B`, `+${c.yoyPct}% YoY`, c.source]),
            ...POWER_GENERATION_MIX_2025.map((p) => ['Power Generation', p.sourceName, `${p.genTwh} TWh (${p.genShare}%)`, `${p.capGw} GW (${p.capShare}%)`, p.cite]),
          ]
        );
      });
    }
  };

  paint();
}
