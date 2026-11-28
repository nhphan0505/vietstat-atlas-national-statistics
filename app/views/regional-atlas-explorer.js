// View 4: 6-Region Socio-Economic Choropleth Atlas & Head-to-Head Comparator
// Interactive metric-filtered Vietnam regional choropleth map, two-region comparative benchmark,
// and dynamically sorted 6-region / 12-province VHLSS & GRDP ranking table.

import { KEY_PROVINCES_VHLSS_2024, SIX_SOCIOECONOMIC_REGIONS } from '../data/regional-demographics-series.js';
import { downloadDatasetAsCsv } from '../core/csv-citation-exporter.js';

const METRIC_META = {
  incomeK: {
    label: 'Monthly Income (VHLSS)',
    provKey: 'incomeK',
    unit: 'k ₫ / mo',
    format: (v) => `${v.toLocaleString()}k ₫`,
    short: (v) => `${(v / 1000).toFixed(2)}M`,
    palette: ['#d9e6eb', '#9dc0d1', '#5189a8', '#1b4965', '#102338'],
    cite: '2024 · GSO VHLSS',
  },
  grdpPerCapitaM: {
    label: 'GRDP per Capita',
    provKey: 'grdpPcM',
    unit: 'M ₫ / yr',
    format: (v) => `${v.toFixed(1)}M ₫`,
    short: (v) => `${v.toFixed(0)}M`,
    palette: ['#e4efe9', '#a8d5c5', '#4fa38e', '#176d63', '#0d4740'],
    cite: '2024 · GSO Regional Accounts',
  },
  povertyPct: {
    label: 'Multidimensional Poverty',
    provKey: 'povertyPct',
    unit: '% households',
    format: (v) => `${v.toFixed(2)}%`,
    short: (v) => `${v.toFixed(1)}%`,
    palette: ['#f9e5dd', '#f0bca8', '#df8562', '#c84b24', '#8c2d10'],
    cite: '2024 · MOLISA / GSO',
  },
  urbanPct: {
    label: 'Urbanization Rate',
    provKey: 'urbanPct',
    unit: '% urban',
    format: (v) => `${v.toFixed(1)}%`,
    short: (v) => `${v.toFixed(1)}%`,
    palette: ['#efe6d5', '#dec499', '#c79c57', '#a86f14', '#6e4708'],
    cite: '2024 · GSO Demographic Series',
  },
};

function shadeForValue(val, values, palette) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const ratio = max === min ? 0.5 : (val - min) / (max - min);
  const idx = Math.min(palette.length - 1, Math.max(0, Math.floor(ratio * palette.length)));
  return palette[idx];
}

export function drawVietnamRegionalChoroplethSvg(metricKey, regAId, regBId) {
  const meta = METRIC_META[metricKey] || METRIC_META.incomeK;
  const allVals = SIX_SOCIOECONOMIC_REGIONS.map((r) => r[metricKey]);
  const fillMap = {};
  const valMap = {};
  for (const r of SIX_SOCIOECONOMIC_REGIONS) {
    fillMap[r.id] = shadeForValue(r[metricKey], allVals, meta.palette);
    valMap[r.id] = meta.short(r[metricKey]);
  }

  // Topologically contiguous Vietnam 6-region polygons sharing exact boundary vertices
  const shapes = [
    {
      id: 'north-mountains',
      code: 'NMM',
      name: 'Northern Midlands & Mountains',
      d: 'M 44,68 L 60,40 L 90,20 L 126,16 L 160,28 L 180,48 L 170,64 L 146,58 L 126,64 L 118,82 L 96,88 L 66,84 Z',
      lx: 108,
      ly: 43,
    },
    {
      id: 'red-river',
      code: 'RRD',
      name: 'Red River Delta',
      d: 'M 118,82 L 126,64 L 146,58 L 170,64 L 164,84 L 144,98 Z',
      lx: 152,
      ly: 78,
    },
    {
      id: 'central-coast',
      code: 'NCC',
      name: 'North Central & Central Coast',
      d: 'M 96,88 L 118,82 L 144,98 L 152,126 L 178,158 L 206,192 L 218,232 L 208,268 L 184,284 L 176,270 L 188,248 L 188,214 L 166,188 L 138,156 L 110,122 Z',
      lx: 164,
      ly: 156,
    },
    {
      id: 'central-highlands',
      code: 'CH',
      name: 'Central Highlands',
      d: 'M 166,188 L 188,214 L 188,248 L 176,270 L 150,264 L 142,252 L 144,218 L 154,196 Z',
      lx: 166,
      ly: 230,
    },
    {
      id: 'southeast',
      code: 'SE',
      name: 'Southeast',
      d: 'M 142,252 L 150,264 L 176,270 L 184,284 L 166,298 L 150,296 L 134,286 L 122,282 L 126,264 Z',
      lx: 158,
      ly: 278,
    },
    {
      id: 'mekong',
      code: 'MRD',
      name: 'Mekong River Delta',
      d: 'M 122,282 L 134,286 L 150,296 L 142,318 L 120,342 L 96,352 L 90,328 L 88,302 L 104,286 Z',
      lx: 114,
      ly: 318,
    },
  ];

  // Draw non-selected polygons first, then A & B on top so highlighted borders are never occluded
  const orderedPolys = [...shapes].sort((x, y) => {
    const wx = x.id === regAId || x.id === regBId ? 1 : 0;
    const wy = y.id === regAId || y.id === regBId ? 1 : 0;
    return wx - wy;
  });

  return `<svg class="chart-svg" viewBox="0 0 330 388" role="img" aria-label="Vietnam 6-Region Choropleth Map by ${meta.label}">
    <rect x="0" y="0" width="330" height="388" rx="3" fill="#f6f2e9"/>
    <text x="12" y="17" font-size="10.2" font-weight="800" fill="#102338">CHOROPLETH · ${meta.label.toUpperCase()}</text>
    <text x="12" y="29" font-size="8.8" fill="#55687b">Click or press Enter on any region to compare Slot A / B</text>

    <g transform="translate(0, 14)">
      ${orderedPolys.map((s) => {
        const isA = s.id === regAId;
        const isB = s.id === regBId;
        const stroke = isA ? '#c84b24' : isB ? '#176d63' : '#ffffff';
        const sw = isA || isB ? '2.8' : '1.4';
        return `<path class="region-shape" data-map-region="${s.id}" d="${s.d}" fill="${fillMap[s.id]}" stroke="${stroke}" stroke-width="${sw}" stroke-linejoin="round"/>`;
      }).join('')}

      <!-- Phú Quốc, Côn Đảo & Bạch Long Vĩ -->
      <circle cx="74" cy="308" r="3.6" fill="${fillMap['mekong']}" stroke="#ffffff" stroke-width="1"/>
      <circle cx="152" cy="336" r="2.8" fill="${fillMap['southeast']}" stroke="#ffffff" stroke-width="0.9"/>
      <circle cx="182" cy="78" r="2.4" fill="${fillMap['red-river']}" stroke="#ffffff" stroke-width="0.9"/>

      <!-- Callout Pills Rendered Cleanly Above Borders -->
      ${shapes.map((s) => {
        const isA = s.id === regAId;
        const isB = s.id === regBId;
        return `<g class="region-shape" data-map-region="${s.id}" tabindex="0" role="button" aria-label="${s.name}: ${valMap[s.id]}">
          <rect x="${s.lx - 26}" y="${s.ly - 9}" width="52" height="17" rx="2" fill="#ffffff" fill-opacity="0.94" stroke="${isA ? '#c84b24' : isB ? '#176d63' : '#102338'}" stroke-width="${isA || isB ? '1.4' : '0.85'}"/>
          <text x="${s.lx}" y="${s.ly + 2.5}" text-anchor="middle" font-size="8.4" font-weight="800" fill="#102338">${s.code} ${valMap[s.id]}</text>
        </g>`;
      }).join('')}

      <!-- Sovereign Maritime Archipelagos -->
      <g>
        <rect x="226" y="142" width="92" height="28" rx="2" fill="#eef3f7" stroke="#8ca3b5" stroke-dasharray="2.5,2" stroke-width="0.9"/>
        <circle cx="237" cy="156" r="2" fill="#1b4965"/><circle cx="243" cy="153" r="1.5" fill="#1b4965"/><circle cx="241" cy="160" r="1.5" fill="#1b4965"/>
        <text x="251" y="154" font-size="8.5" font-weight="700" fill="#1b4965">QĐ. Hoàng Sa</text>
        <text x="251" y="164" font-size="7.5" fill="#55687b">(Đà Nẵng, VN)</text>

        <rect x="226" y="274" width="92" height="28" rx="2" fill="#eef3f7" stroke="#8ca3b5" stroke-dasharray="2.5,2" stroke-width="0.9"/>
        <circle cx="237" cy="288" r="2" fill="#1b4965"/><circle cx="243" cy="285" r="1.5" fill="#1b4965"/><circle cx="241" cy="292" r="1.5" fill="#1b4965"/>
        <text x="251" y="286" font-size="8.5" font-weight="700" fill="#1b4965">QĐ. Trường Sa</text>
        <text x="251" y="296" font-size="7.5" fill="#55687b">(Khánh Hòa, VN)</text>
      </g>
    </g>

    <!-- Choropleth Legend -->
    <g transform="translate(12, 372)">
      <text x="0" y="-4" font-size="8.6" font-weight="700" fill="#34495e">Scale (${meta.unit} · ${meta.cite}): Low → High</text>
      ${meta.palette.map((col, idx) => `<rect x="${idx * 34}" y="2" width="32" height="9" fill="${col}" stroke="#d5cdbe" stroke-width="0.6"/>`).join('')}
      <rect x="190" y="0" width="10" height="10" fill="none" stroke="#c84b24" stroke-width="2.4"/><text x="204" y="9" font-size="8.8" font-weight="700" fill="#c84b24">Region A</text>
      <rect x="256" y="0" width="10" height="10" fill="none" stroke="#176d63" stroke-width="2.4"/><text x="270" y="9" font-size="8.8" font-weight="700" fill="#176d63">Region B</text>
    </g>
  </svg>`;
}

export function renderTwoRegionHeadToHeadComparison(regA, regB) {
  const rows = [
    { label: 'Monthly Income / Person', a: `${regA.incomeK.toLocaleString()}k ₫`, b: `${regB.incomeK.toLocaleString()}k ₫`, av: regA.incomeK, bv: regB.incomeK },
    { label: 'GRDP per Capita (Annual)', a: `${regA.grdpPerCapitaM.toFixed(1)}M ₫`, b: `${regB.grdpPerCapitaM.toFixed(1)}M ₫`, av: regA.grdpPerCapitaM, bv: regB.grdpPerCapitaM },
    { label: 'Share of National GDP', a: `${regA.grdpShare.toFixed(1)}%`, b: `${regB.grdpShare.toFixed(1)}%`, av: regA.grdpShare, bv: regB.grdpShare },
    { label: 'Urbanization Rate', a: `${regA.urbanPct.toFixed(1)}%`, b: `${regB.urbanPct.toFixed(1)}%`, av: regA.urbanPct, bv: regB.urbanPct },
    { label: 'Multidimensional Poverty', a: `${regA.povertyPct.toFixed(2)}%`, b: `${regB.povertyPct.toFixed(2)}%`, av: regA.povertyPct, bv: regB.povertyPct },
  ];

  return `
    <div class="compare-duo num">
      <div class="region-compare-card">
        <div style="font-size:10px;font-weight:800;color:#c84b24;text-transform:uppercase;">Region A (Selected)</div>
        <strong style="font-size:14px;font-family:var(--font-serif);">${regA.name} (${regA.vnName})</strong>
        <div style="font-size:11px;color:#55687b;">Pop ${regA.popM}M · TFR ${regA.tfr} · Hubs: ${regA.hubs.split(',').slice(0, 2).join(',')}</div>
      </div>
      <div class="region-compare-card region-b">
        <div style="font-size:10px;font-weight:800;color:#176d63;text-transform:uppercase;">Region B (Benchmark)</div>
        <strong style="font-size:14px;font-family:var(--font-serif);">${regB.name} (${regB.vnName})</strong>
        <div style="font-size:11px;color:#55687b;">Pop ${regB.popM}M · TFR ${regB.tfr} · Hubs: ${regB.hubs.split(',').slice(0, 2).join(',')}</div>
      </div>
    </div>
    <div class="table-scroll" style="margin-bottom:8px;">
      <table class="stat-table num">
        <thead>
          <tr>
            <th>Comparative Indicator (2024 · GSO)</th>
            <th class="align-right" style="color:#c84b24;">${regA.code} (${regA.name})</th>
            <th class="align-right" style="color:#176d63;">${regB.code} (${regB.name})</th>
            <th class="align-right">A vs B Spread</th>
          </tr>
        </thead>
        <tbody>
          ${rows.map((r) => {
            const diff = r.av - r.bv;
            const pct = r.bv !== 0 ? ((r.av / r.bv - 1) * 100).toFixed(1) : '0.0';
            return `<tr>
              <td><strong>${r.label}</strong></td>
              <td class="align-right"><strong>${r.a}</strong></td>
              <td class="align-right"><strong>${r.b}</strong></td>
              <td class="align-right" style="font-weight:700;color:${diff >= 0 ? '#102338' : '#55687b'};">${diff >= 0 ? '+' : ''}${pct}%</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function renderRegionalAtlasExplorerPage(container, state) {
  let tableTab = 'regions'; // 'regions' | 'provinces'
  let clickToggleSlot = 'A';

  const paint = () => {
    const metricKey = state.regionMetric || 'incomeK';
    const meta = METRIC_META[metricKey] || METRIC_META.incomeK;
    const regA = SIX_SOCIOECONOMIC_REGIONS.find((r) => r.id === state.selectedRegionA) || SIX_SOCIOECONOMIC_REGIONS[0];
    const regB = SIX_SOCIOECONOMIC_REGIONS.find((r) => r.id === state.selectedRegionB) || SIX_SOCIOECONOMIC_REGIONS[1];

    const sortedRegions = [...SIX_SOCIOECONOMIC_REGIONS].sort((a, b) => b[metricKey] - a[metricKey]);
    const provSortField = meta.provKey;
    const sortedProvinces = [...KEY_PROVINCES_VHLSS_2024].sort((a, b) => b[provSortField] - a[provSortField]);

    container.innerHTML = `
      <div class="chapter-banner">
        <div>
          <h1 class="chapter-title">6 Socio-Economic Regions &amp; Key Provinces Atlas</h1>
          <p class="chapter-lead">Filter regional choropleth metrics and compare household VHLSS income, GRDP per capita, urbanization, and poverty head-to-head.</p>
        </div>
        <div class="chapter-actions">
          <div class="pill-group" role="group" aria-label="Choropleth indicator filter">
            ${Object.entries(METRIC_META).map(([k, m]) => `
              <button type="button" class="filter-pill ${metricKey === k ? 'is-active' : ''}" data-reg-metric="${k}">${m.label}</button>
            `).join('')}
          </div>
          <button type="button" class="btn-action" id="btn-export-regional-csv">Export CSV</button>
        </div>
      </div>

      <section class="grid-12">
        <div class="col-5 atlas-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Vietnam Regional Choropleth</h2>
              <p class="panel-subtitle">2024 VHLSS Pop Sum: 101.30M (2025 Nat.: 102.30M) · GRDP: 100.0%</p>
            </div>
          </div>

          ${drawVietnamRegionalChoroplethSvg(metricKey, regA.id, regB.id)}

          <div class="panel-foot">
            <span><strong>Source:</strong> 2024 · GSO VHLSS &amp; MOLISA</span>
            <span>National Mean: 5,415k ₫/mo · Pov 4.06%</span>
          </div>
        </div>

        <div class="col-7 atlas-panel">
          <div class="panel-head">
            <div>
              <h2 class="panel-title">Direct 2-Region Comparison &amp; Ranking Ledger</h2>
              <p class="panel-subtitle">Select any two regions or switch to top 12 provinces &amp; municipalities</p>
            </div>
            <div style="display:flex;gap:5px;align-items:center;flex-wrap:wrap;">
              <label for="sel-reg-a" class="sr-only">Region A</label>
              <select id="sel-reg-a" class="field-select" style="width:auto;padding:3px 6px;font-size:11.5px;">
                ${SIX_SOCIOECONOMIC_REGIONS.map((r) => `<option value="${r.id}" ${r.id === regA.id ? 'selected' : ''}>A: ${r.name}</option>`).join('')}
              </select>
              <label for="sel-reg-b" class="sr-only">Region B</label>
              <select id="sel-reg-b" class="field-select" style="width:auto;padding:3px 6px;font-size:11.5px;">
                ${SIX_SOCIOECONOMIC_REGIONS.map((r) => `<option value="${r.id}" ${r.id === regB.id ? 'selected' : ''}>B: ${r.name}</option>`).join('')}
              </select>
            </div>
          </div>

          ${renderTwoRegionHeadToHeadComparison(regA, regB)}

          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:5px;">
            <div class="pill-group">
              <button type="button" class="filter-pill ${tableTab === 'regions' ? 'is-active' : ''}" data-table-tab="regions">6 Socio-Economic Regions</button>
              <button type="button" class="filter-pill ${tableTab === 'provinces' ? 'is-active' : ''}" data-table-tab="provinces">Top 12 Key Provinces / Cities</button>
            </div>
            <span class="num" style="font-size:11px;color:#55687b;">Sorted by ${meta.label} (desc.)</span>
          </div>

          <div class="table-scroll">
            ${tableTab === 'regions' ? `
              <table class="stat-table num">
                <thead><tr><th>Region</th><th class="align-right">Pop (M)</th><th class="align-right">Income/Mo</th><th class="align-right">GRDP/Cap</th><th class="align-right">Urban</th><th class="align-right">Poverty</th><th>Year · Source</th></tr></thead>
                <tbody>
                  ${sortedRegions.map((r) => `<tr class="${r.id === regA.id || r.id === regB.id ? 'is-selected' : ''}" data-row-region="${r.id}" style="cursor:pointer;"><td><strong>${r.name}</strong></td><td class="align-right">${r.popM.toFixed(2)}</td><td class="align-right"><strong>${r.incomeK.toLocaleString()}k ₫</strong></td><td class="align-right">${r.grdpPerCapitaM.toFixed(1)}M ₫</td><td class="align-right">${r.urbanPct.toFixed(1)}%</td><td class="align-right">${r.povertyPct.toFixed(2)}%</td><td style="font-size:10.5px;color:#55687b;">${r.source}</td></tr>`).join('')}
                </tbody>
              </table>
            ` : `
              <table class="stat-table num">
                <thead><tr><th>Province / Municipality</th><th>Region</th><th class="align-right">Pop (M)</th><th class="align-right">Income/Mo</th><th class="align-right">GRDP/Cap</th><th class="align-right">Urban</th><th class="align-right">Poverty</th><th>Source</th></tr></thead>
                <tbody>
                  ${sortedProvinces.map((p) => `<tr><td><strong>${p.name}</strong></td><td style="font-size:11px;color:#55687b;">${p.region}</td><td class="align-right">${p.popM.toFixed(2)}</td><td class="align-right"><strong>${p.incomeK.toLocaleString()}k ₫</strong></td><td class="align-right">${p.grdpPcM.toFixed(1)}M ₫</td><td class="align-right">${p.urbanPct.toFixed(1)}%</td><td class="align-right">${p.povertyPct.toFixed(2)}%</td><td style="font-size:10.5px;color:#55687b;">${p.source}</td></tr>`).join('')}
                </tbody>
              </table>
            `}
          </div>
        </div>
      </section>
    `;

    container.querySelectorAll('[data-reg-metric]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.regionMetric = btn.getAttribute('data-reg-metric');
        paint();
      });
    });

    container.querySelectorAll('[data-table-tab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        tableTab = btn.getAttribute('data-table-tab');
        paint();
      });
    });

    const assignRegion = (regId) => {
      if (!regId || regId === state.selectedRegionA || regId === state.selectedRegionB) return;
      if (clickToggleSlot === 'A') {
        state.selectedRegionA = regId;
        clickToggleSlot = 'B';
      } else {
        state.selectedRegionB = regId;
        clickToggleSlot = 'A';
      }
      paint();
    };

    container.querySelectorAll('[data-map-region], [data-row-region]').forEach((el) => {
      const regId = el.getAttribute('data-map-region') || el.getAttribute('data-row-region');
      el.addEventListener('click', () => assignRegion(regId));
      el.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          assignRegion(regId);
        }
      });
    });

    const selA = container.querySelector('#sel-reg-a');
    if (selA) {
      selA.addEventListener('change', (e) => {
        const nextA = e.target.value;
        if (nextA === state.selectedRegionB) state.selectedRegionB = state.selectedRegionA;
        state.selectedRegionA = nextA;
        paint();
      });
    }
    const selB = container.querySelector('#sel-reg-b');
    if (selB) {
      selB.addEventListener('change', (e) => {
        const nextB = e.target.value;
        if (nextB === state.selectedRegionA) state.selectedRegionA = state.selectedRegionB;
        state.selectedRegionB = nextB;
        paint();
      });
    }

    const expBtn = container.querySelector('#btn-export-regional-csv');
    if (expBtn) {
      expBtn.addEventListener('click', () => {
        const isProv = tableTab === 'provinces';
        if (isProv) {
          downloadDatasetAsCsv(
            'vietstat-12-key-provinces-vhlss-2024.csv',
            ['Province_Municipality', 'Region', 'Pop_Millions', 'Monthly_Income_K_VND', 'GRDP_Per_Capita_M_VND', 'Urban_Pct', 'Poverty_Pct', 'Source'],
            sortedProvinces.map((p) => [p.name, p.region, p.popM, p.incomeK, p.grdpPcM, p.urbanPct, p.povertyPct, p.source])
          );
        } else {
          downloadDatasetAsCsv(
            'vietstat-6-socioeconomic-regions-2024.csv',
            ['Region', 'Vietnamese_Name', 'Pop_Millions', 'GRDP_Share_Pct', 'GRDP_Per_Capita_M_VND', 'Monthly_Income_K_VND', 'Urban_Pct', 'Poverty_Pct', 'TFR', 'Source'],
            sortedRegions.map((r) => [
              r.name, r.vnName, r.popM, r.grdpShare, r.grdpPerCapitaM, r.incomeK, r.urbanPct, r.povertyPct, r.tfr, r.source,
            ])
          );
        }
      });
    }
  };

  paint();
}
