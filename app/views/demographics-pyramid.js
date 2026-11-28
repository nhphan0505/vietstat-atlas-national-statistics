// View 3: Demographics, Interactive Population Pyramid & Household CPI/Income Action Workbench
// Pairs 17-cohort interactive age-sex pyramid (2014 / 2025 / 2034) with live Chained CPI Purchasing-Power
// and Regional VHLSS Income Quintile calculators plus one-click CSV export.

import { ANNUAL_GDP_CPI_SERIES_2014_2025, computeCompoundCpiFactor } from '../data/headline-macro-series.js';
import {
  POPULATION_PYRAMID_COHORTS,
  SIX_SOCIOECONOMIC_REGIONS,
  VITAL_DEMOGRAPHICS_SUMMARY,
} from '../data/regional-demographics-series.js';
import { downloadDatasetAsCsv } from '../core/csv-citation-exporter.js';

const MIN_VND = 1000;
const MAX_VND = 100000000000000; // 100 trillion VND upper guard
const MIN_INCOME_K = 100;
const MAX_INCOME_K = 5000000;

export function clampNumericRange(val, fallback, min, max) {
  const num = Number(val);
  if (!Number.isFinite(num) || num <= 0) return fallback;
  return Math.min(max, Math.max(min, Math.round(num)));
}

export function drawInteractivePopulationPyramidSvg(editionData, selectedBand) {
  const cohorts = [...editionData.cohorts].reverse(); // 80+ at top down to 0-4 at bottom
  const W = 540;
  const rowH = 16.8;
  const padT = 20;
  const padB = 22;
  const H = Math.round(padT + cohorts.length * rowH + padB);
  const centerGap = 44;
  const halfW = (W - centerGap - 48) / 2;
  const leftOrigin = halfW + 24;
  const rightOrigin = leftOrigin + centerGap;
  const maxPop = 5.0; // millions per 5-yr single sex cohort

  const ticks = [0, 1, 2, 3, 4, 5];
  const gridMarkup = ticks.map((t) => {
    const dx = (t / maxPop) * halfW;
    const lx = leftOrigin - dx;
    const rx = rightOrigin + dx;
    return `
      <line x1="${lx.toFixed(1)}" y1="${padT}" x2="${lx.toFixed(1)}" y2="${H - padB}" stroke="#e5dfd2" stroke-dasharray="2,2"/>
      <line x1="${rx.toFixed(1)}" y1="${padT}" x2="${rx.toFixed(1)}" y2="${H - padB}" stroke="#e5dfd2" stroke-dasharray="2,2"/>
      <text x="${lx.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9.4" fill="#55687b">${t}M</text>
      <text x="${rx.toFixed(1)}" y="${H - 7}" text-anchor="middle" font-size="9.4" fill="#55687b">${t}M</text>
    `;
  }).join('');

  const barsMarkup = cohorts.map((c, idx) => {
    const y = padT + idx * rowH;
    const mw = (c.m / maxPop) * halfW;
    const fw = (c.f / maxPop) * halfW;
    const isSel = c.band === selectedBand;
    return `<g class="cohort-row" data-band="${c.band}" tabindex="0" role="button" aria-label="Cohort ${c.band}: Male ${c.m}M, Female ${c.f}M" style="cursor:pointer">
      <rect x="8" y="${y.toFixed(1)}" width="${W - 16}" height="${(rowH - 0.8).toFixed(1)}" fill="${isSel ? '#fbeae4' : 'transparent'}"/>
      <rect x="${(leftOrigin - mw).toFixed(1)}" y="${(y + 1.8).toFixed(1)}" width="${mw.toFixed(1)}" height="${(rowH - 4.0).toFixed(1)}" rx="1.5"
        fill="${isSel ? '#102338' : '#1b4965'}"/>
      <rect x="${rightOrigin.toFixed(1)}" y="${(y + 1.8).toFixed(1)}" width="${fw.toFixed(1)}" height="${(rowH - 4.0).toFixed(1)}" rx="1.5"
        fill="${isSel ? '#9d3312' : '#c84b24'}"/>
      <text x="${(leftOrigin + centerGap / 2).toFixed(1)}" y="${(y + 11.4).toFixed(1)}" text-anchor="middle" font-size="9.2" font-weight="${isSel ? '800' : '700'}" fill="#102338">${c.band}</text>
      <text x="${(leftOrigin - mw - 4).toFixed(1)}" y="${(y + 11.3).toFixed(1)}" text-anchor="end" font-size="8.6" font-weight="600" fill="#1b4965">${c.m.toFixed(2)}</text>
      <text x="${(rightOrigin + fw + 4).toFixed(1)}" y="${(y + 11.3).toFixed(1)}" text-anchor="start" font-size="8.6" font-weight="600" fill="#c84b24">${c.f.toFixed(2)}</text>
    </g>`;
  }).join('');

  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vietnam Age-Sex Population Pyramid ${editionData.label}">
    <text x="${leftOrigin - 10}" y="13" text-anchor="end" font-size="10.6" font-weight="800" fill="#1b4965">← MALE (Millions)</text>
    <text x="${leftOrigin + centerGap / 2}" y="13" text-anchor="middle" font-size="9.6" font-weight="700" fill="#55687b">Age</text>
    <text x="${rightOrigin + 10}" y="13" text-anchor="start" font-size="10.6" font-weight="800" fill="#c84b24">FEMALE (Millions) →</text>
    ${gridMarkup}
    ${barsMarkup}
  </svg>`;
}

export function classifyRegionalQuintile(incomeK, regionObj) {
  const q = regionObj.quintilesK;
  const bounds = [
    (q[0] + q[1]) / 2,
    (q[1] + q[2]) / 2,
    (q[2] + q[3]) / 2,
    (q[3] + q[4]) / 2,
  ];
  if (incomeK < bounds[0]) return { rank: 1, label: 'Quintile 1 (Lowest 20%)', groupMeanK: q[0] };
  if (incomeK < bounds[1]) return { rank: 2, label: 'Quintile 2 (Lower-Mid 20%)', groupMeanK: q[1] };
  if (incomeK < bounds[2]) return { rank: 3, label: 'Quintile 3 (Middle 20%)', groupMeanK: q[2] };
  if (incomeK < bounds[3]) return { rank: 4, label: 'Quintile 4 (Upper-Mid 20%)', groupMeanK: q[3] };
  return { rank: 5, label: 'Quintile 5 (Highest 20%)', groupMeanK: q[4] };
}

function buildDemCpiResultMarkup(amountVnd, fromYear, toYear) {
  const cpiRes = computeCompoundCpiFactor(fromYear, toYear);
  const adjustedVnd = Math.round(amountVnd * cpiRes.factor);
  const unindexedRealPct = (1 / cpiRes.factor - 1) * 100;
  return `
    <div style="font-size:10.8px;font-weight:700;color:#55687b;text-transform:uppercase;">Equivalent Purchasing Power in ${toYear}</div>
    <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;flex-wrap:wrap;">
      <strong class="calc-headline">${adjustedVnd.toLocaleString()} ₫</strong>
      <span class="kpi-delta warn">${cpiRes.cumulativePct >= 0 ? '+' : ''}${cpiRes.cumulativePct.toFixed(2)}% Chained CPI</span>
    </div>
    <div class="calc-metrics-row">
      <div class="mini-stat-box"><small>Base (${fromYear})</small><strong>${amountVnd.toLocaleString()} ₫</strong></div>
      <div class="mini-stat-box"><small>Compound Rate</small><strong>${cpiRes.annualizedPct >= 0 ? '+' : ''}${cpiRes.annualizedPct.toFixed(2)}% / yr</strong></div>
      <div class="mini-stat-box"><small>Unindexed Cash Power</small><strong>${unindexedRealPct >= 0 ? '+' : ''}${unindexedRealPct.toFixed(2)}%</strong></div>
    </div>
    <span class="cite-tag" style="margin-top:4px;">2014–2025 · Chained GSO Annual Average CPI Series</span>
  `;
}

function buildDemQuintileResultMarkup(incomeK, regionId) {
  const regObj = SIX_SOCIOECONOMIC_REGIONS.find((r) => r.id === regionId) || SIX_SOCIOECONOMIC_REGIONS[0];
  const qInfo = classifyRegionalQuintile(incomeK, regObj);
  const vsRegMeanPct = (incomeK / regObj.incomeK - 1) * 100;
  return `
    <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;">
      <strong style="font-size:14.5px;color:#102338;">${qInfo.label} in ${regObj.name}</strong>
      <span class="kpi-delta up">${vsRegMeanPct >= 0 ? '+' : ''}${vsRegMeanPct.toFixed(1)}% vs Reg. Mean</span>
    </div>
    <div style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin-top:5px;">
      ${regObj.quintilesK.map((qv, idx) => `
        <div style="padding:3.5px 2px;border-radius:2px;text-align:center;border:1px solid ${idx + 1 === qInfo.rank ? '#176d63' : '#d5cdbe'};background:${idx + 1 === qInfo.rank ? '#e3f3f0' : '#ffffff'};">
          <div style="font-size:9px;font-weight:700;color:#55687b;">Q${idx + 1}</div>
          <div style="font-size:10.8px;font-weight:800;">${(qv / 1000).toFixed(2)}M</div>
        </div>
      `).join('')}
    </div>
    <div style="font-size:10.8px;color:#55687b;margin-top:4px;">
      Avg. Living Expenditure in ${regObj.name}: <strong>${regObj.expenditureK.toLocaleString()}k ₫/mo</strong> · National VHLSS Mean: <strong>5,415k ₫/mo</strong>
    </div>
  `;
}

export function renderDemographicsAndPyramidPage(container, state) {
  let pyrYear = state.pyramidYear || '2025';
  let selectedBand = '30–34';

  const paint = () => {
    const edition = POPULATION_PYRAMID_COHORTS[pyrYear] || POPULATION_PYRAMID_COHORTS['2025'];
    const bandObj = edition.cohorts.find((c) => c.band === selectedBand) || edition.cohorts[6];
    const bandTotal = bandObj.m + bandObj.f;
    const bandShare = ((bandTotal / edition.totalM) * 100).toFixed(2);

    const youngSum = edition.cohorts.slice(0, 3).reduce((s, c) => s + c.m + c.f, 0);
    const workSum = edition.cohorts.slice(3, 12).reduce((s, c) => s + c.m + c.f, 0);
    const seniorSum = edition.cohorts.slice(12).reduce((s, c) => s + c.m + c.f, 0);

    container.innerHTML = `
<div class="chapter-banner">
  <div>
    <h1 class="chapter-title">Demographics, Age Pyramid &amp; Household Purchasing-Power Tools</h1>
    <p class="chapter-lead">Interactive 17-cohort population structure paired with Chained CPI Inflation &amp; Regional VHLSS Income Quintile calculators.</p>
  </div>
  <div class="chapter-actions">
    <button type="button" class="btn-action" id="btn-export-pyramid-csv">Export CSV</button>
    <a href="#calculators" class="btn-action primary" style="text-decoration:none;">Full Calculator Lab →</a>
  </div>
</div>
<section class="grid-12" style="margin-bottom:8px;">
  <div class="col-6 atlas-panel">
    <div class="panel-head">
      <div>
        <h2 class="panel-title">Interactive Population Pyramid (${edition.totalM.toFixed(2)}M)</h2>
        <p class="panel-subtitle">Median age ${edition.medianAge} yrs · TFR ${edition.tfr} · Click any age cohort bar</p>
      </div>
      <div class="pill-group" role="group" aria-label="Pyramid edition">
        <button type="button" class="filter-pill ${pyrYear === '2014' ? 'is-active' : ''}" data-pyr-year="2014">2014</button>
        <button type="button" class="filter-pill ${pyrYear === '2025' ? 'is-active' : ''}" data-pyr-year="2025">2025</button>
        <button type="button" class="filter-pill ${pyrYear === '2034' ? 'is-active' : ''}" data-pyr-year="2034">2034 Proj.</button>
      </div>
    </div>
    <div class="inspector-bar num" style="margin-bottom:4px;padding:4px 8px;">
      <span><strong>Cohort ${bandObj.band} yrs:</strong> ${bandTotal.toFixed(2)}M total (${bandShare}% of pop · M ${bandObj.m.toFixed(2)}M / F ${bandObj.f.toFixed(2)}M)</span>
      <span style="color:#55687b;">0–14: ${((youngSum / edition.totalM) * 100).toFixed(1)}% · 15–59: <strong>${((workSum / edition.totalM) * 100).toFixed(1)}%</strong> · 60+: <strong>${((seniorSum / edition.totalM) * 100).toFixed(1)}%</strong></span>
    </div>
    ${drawInteractivePopulationPyramidSvg(edition, selectedBand)}
    <div class="panel-foot">
      <span><strong>Source:</strong> ${edition.source}</span>
      <span>Sex ratio in ${bandObj.band}: ${((bandObj.m / bandObj.f) * 100).toFixed(1)} M/100F</span>
    </div>
  </div>
  <div class="col-6 atlas-panel">
    <div class="panel-head">
      <div>
        <h2 class="panel-title">CPI Purchasing-Power &amp; Income Quintile Calculator</h2>
        <p class="panel-subtitle">Act on verified GSO CPI (2014–2025) &amp; VHLSS Regional Quintiles</p>
      </div>
      <button type="button" class="btn-action" id="btn-export-cpi-schedule">Export CSV</button>
    </div>
    <div class="calc-form-grid" style="margin-bottom:6px;">
      <div class="field-group">
        <label for="dem-cpi-amount">Nominal Amount (VND)</label>
        <input type="number" id="dem-cpi-amount" class="field-input" value="${state.cpiAmountVnd}" min="1000" max="100000000000000" step="500000">
      </div>
      <div class="field-group">
        <label for="dem-cpi-from">Base Year</label>
        <select id="dem-cpi-from" class="field-select">
          ${ANNUAL_GDP_CPI_SERIES_2014_2025.map((r) => `<option value="${r.year}" ${r.year === state.cpiFromYear ? 'selected' : ''}>${r.year} (CPI +${r.cpi}%)</option>`).join('')}
        </select>
      </div>
      <div class="field-group">
        <label for="dem-cpi-to">Target Year</label>
        <select id="dem-cpi-to" class="field-select">
          ${ANNUAL_GDP_CPI_SERIES_2014_2025.map((r) => `<option value="${r.year}" ${r.year === state.cpiToYear ? 'selected' : ''}>${r.year} (CPI +${r.cpi}%)</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="calc-result-box num" id="dem-cpi-result-mount" style="margin-bottom:6px;padding:7px 10px;">
      ${buildDemCpiResultMarkup(state.cpiAmountVnd, state.cpiFromYear, state.cpiToYear)}
    </div>
    <div style="border-top:1px solid var(--border-rule);padding-top:6px;">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
        <strong style="font-size:13px;font-family:var(--font-serif);">Regional Monthly Per-Capita Income Position (VHLSS)</strong>
        <span style="font-size:10.5px;color:#55687b;">2024 · GSO VHLSS</span>
      </div>
      <div class="calc-form-grid-2" style="margin-bottom:6px;">
        <div class="field-group">
          <label for="dem-inc-k">Monthly Income / Person (k VND)</label>
          <input type="number" id="dem-inc-k" class="field-input" value="${state.quintileIncomeK}" min="100" max="5000000" step="200">
        </div>
        <div class="field-group">
          <label for="dem-inc-reg">Socio-Economic Region</label>
          <select id="dem-inc-reg" class="field-select">
            ${SIX_SOCIOECONOMIC_REGIONS.map((r) => `<option value="${r.id}" ${r.id === state.quintileRegion ? 'selected' : ''}>${r.name} (Mean ${r.incomeK.toLocaleString()}k ₫)</option>`).join('')}
          </select>
        </div>
      </div>
      <div class="calc-result-box num" id="dem-quintile-result-mount" style="border-left-color:#176d63;margin-bottom:0;padding:7px 10px;">
        ${buildDemQuintileResultMarkup(state.quintileIncomeK, state.quintileRegion)}
      </div>
    </div>
  </div>
</section>
<section class="atlas-panel">
  <div class="panel-head" style="margin-bottom:4px;padding-bottom:4px;">
    <div>
      <h2 class="panel-title">Vital Demographic &amp; Urbanization Indicators (2024–2025)</h2>
      <p class="panel-subtitle">National fertility transition, longevity by sex, and golden-population window tracking</p>
    </div>
  </div>
  <div class="table-scroll">
    <table class="stat-table num">
      <thead>
        <tr><th>Demographic Indicator</th><th class="align-right">2024 Official</th><th class="align-right">2025 Official</th><th>Structural Context</th><th>Year · Official Source</th></tr>
      </thead>
      <tbody>
        ${VITAL_DEMOGRAPHICS_SUMMARY.map((d) => `<tr><td><strong>${d.metric}</strong></td><td class="align-right">${d.val2024}</td><td class="align-right"><strong>${d.val2025}</strong></td><td>${d.delta}</td><td style="color:#55687b;font-size:11px;">${d.source}</td></tr>`).join('')}
      </tbody>
    </table>
  </div>
</section>`;

    container.querySelectorAll('[data-pyr-year]').forEach((btn) => {
      btn.addEventListener('click', () => {
        pyrYear = btn.getAttribute('data-pyr-year');
        state.pyramidYear = pyrYear;
        paint();
      });
    });

    const selectCohort = (row) => {
      selectedBand = row.getAttribute('data-band');
      paint();
    };
    container.querySelectorAll('.cohort-row').forEach((row) => {
      row.addEventListener('click', () => selectCohort(row));
      row.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          selectCohort(row);
        }
      });
    });

    const amtEl = container.querySelector('#dem-cpi-amount');
    const fromEl = container.querySelector('#dem-cpi-from');
    const toEl = container.querySelector('#dem-cpi-to');
    const cpiMount = container.querySelector('#dem-cpi-result-mount');

    const updateCpiLive = (normalizeField) => {
      state.cpiAmountVnd = clampNumericRange(amtEl?.value, 10000000, MIN_VND, MAX_VND);
      if (normalizeField && amtEl) amtEl.value = String(state.cpiAmountVnd);
      if (fromEl) state.cpiFromYear = Number(fromEl.value);
      if (toEl) state.cpiToYear = Number(toEl.value);
      if (cpiMount) cpiMount.innerHTML = buildDemCpiResultMarkup(state.cpiAmountVnd, state.cpiFromYear, state.cpiToYear);
    };

    if (amtEl) {
      amtEl.addEventListener('input', () => updateCpiLive(false));
      amtEl.addEventListener('change', () => updateCpiLive(true));
    }
    if (fromEl) fromEl.addEventListener('change', () => updateCpiLive(true));
    if (toEl) toEl.addEventListener('change', () => updateCpiLive(true));

    const incEl = container.querySelector('#dem-inc-k');
    const regEl = container.querySelector('#dem-inc-reg');
    const qMount = container.querySelector('#dem-quintile-result-mount');

    const updateQuintileLive = (normalizeField) => {
      state.quintileIncomeK = clampNumericRange(incEl?.value, 5415, MIN_INCOME_K, MAX_INCOME_K);
      if (normalizeField && incEl) incEl.value = String(state.quintileIncomeK);
      if (regEl) state.quintileRegion = regEl.value;
      if (qMount) qMount.innerHTML = buildDemQuintileResultMarkup(state.quintileIncomeK, state.quintileRegion);
    };

    if (incEl) {
      incEl.addEventListener('input', () => updateQuintileLive(false));
      incEl.addEventListener('change', () => updateQuintileLive(true));
    }
    if (regEl) regEl.addEventListener('change', () => updateQuintileLive(true));

    const expPyr = container.querySelector('#btn-export-pyramid-csv');
    if (expPyr) {
      expPyr.addEventListener('click', () => {
        downloadDatasetAsCsv(
          `vietstat-population-pyramid-${pyrYear}.csv`,
          ['Edition_Year', 'Age_Cohort', 'Male_Millions', 'Female_Millions', 'Total_Millions', 'Share_Pct', 'Source'],
          edition.cohorts.map((c) => [
            pyrYear,
            c.band,
            c.m,
            c.f,
            (c.m + c.f).toFixed(2),
            (((c.m + c.f) / edition.totalM) * 100).toFixed(2),
            edition.source,
          ])
        );
      });
    }

    const expCpi = container.querySelector('#btn-export-cpi-schedule');
    if (expCpi) {
      expCpi.addEventListener('click', () => {
        downloadDatasetAsCsv(
          'vietstat-chained-cpi-calculator-series.csv',
          ['Year', 'Annual_CPI_Pct', 'Factor_From_2014', 'Source'],
          ANNUAL_GDP_CPI_SERIES_2014_2025.map((r) => [
            r.year,
            r.cpi,
            computeCompoundCpiFactor(2014, r.year).factor.toFixed(4),
            r.source,
          ])
        );
      });
    }
  };

  paint();
}
