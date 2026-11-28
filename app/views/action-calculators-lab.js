// View 6: Action Calculators & Open Statistical Data / Citation Exporter
// Dedicated decision-support workbench: (1) Chained CPI Purchasing-Power & Wage Deflator (2014–2025),
// (2) 6-Region Living-Cost & Household Income Quintile Equivalence Planner, and (3) CSV + Citation Exporter.

import { ANNUAL_GDP_CPI_SERIES_2014_2025, computeCompoundCpiFactor } from '../data/headline-macro-series.js';
import { POPULATION_PYRAMID_COHORTS, SIX_SOCIOECONOMIC_REGIONS } from '../data/regional-demographics-series.js';
import { CPI_BASKET_GROUPS_2025, TOP_EXPORT_COMMODITIES_2025 } from '../data/trade-energy-social-series.js';
import {
  copyCitationToClipboard,
  downloadDatasetAsCsv,
  formatSourceCitationBlock,
} from '../core/csv-citation-exporter.js';
import { clampNumericRange, classifyRegionalQuintile } from './demographics-pyramid.js';

const DATASET_CATALOG = {
  macro: {
    title: 'Vietnam Macroeconomic & CPI Series',
    agency: 'General Statistics Office / National Statistics Office of Vietnam (GSO/NSO) & World Bank',
    years: '2014–2025',
    file: 'vietstat-macro-cpi-2014-2025.csv',
    headers: ['Year', 'Real_GDP_Growth_Pct', 'Headline_CPI_Pct', 'Nominal_GDP_USD_B', 'GDP_Per_Capita_USD', 'Population_M', 'Source'],
    rows: () => ANNUAL_GDP_CPI_SERIES_2014_2025.map((r) => [r.year, r.gdpGrowth, r.cpi, r.nominalGdpUsdB, r.gdpPerCapitaUsd, r.popM, r.source]),
  },
  regions: {
    title: 'Vietnam 6 Socio-Economic Regions Living Standards & GRDP',
    agency: 'GSO Vietnam Household Living Standards Survey (VHLSS) & MOLISA',
    years: '2024',
    file: 'vietstat-6-regions-vhlss-2024.csv',
    headers: ['Region', 'Pop_M', 'GRDP_Share_Pct', 'GRDP_Per_Capita_M_VND', 'Monthly_Income_K_VND', 'Expenditure_K_VND', 'Poverty_Pct', 'Source'],
    rows: () => SIX_SOCIOECONOMIC_REGIONS.map((r) => [r.name, r.popM, r.grdpShare, r.grdpPerCapitaM, r.incomeK, r.expenditureK, r.povertyPct, r.source]),
  },
  cpi_basket: {
    title: 'Vietnam 11-Group Official Consumer Price Index Basket',
    agency: 'GSO Price Statistics Department',
    years: '2024–2025',
    file: 'vietstat-cpi-basket-2025.csv',
    headers: ['Group', 'Basket_Weight_Pct', 'YoY_2024_Pct', 'YoY_2025_Pct', 'Primary_Driver', 'Source'],
    rows: () => CPI_BASKET_GROUPS_2025.map((g) => [g.group, g.weightPct, g.yoy2024, g.yoy2025, g.driver, g.source]),
  },
  pyramid: {
    title: 'Vietnam Age-Sex Population Cohorts (2025 Official)',
    agency: 'GSO / NSO Population and Labor Statistics Department',
    years: '2025',
    file: 'vietstat-population-cohorts-2025.csv',
    headers: ['Age_Band', 'Male_Millions', 'Female_Millions', 'Total_Millions', 'Source'],
    rows: () => POPULATION_PYRAMID_COHORTS['2025'].cohorts.map((c) => [c.band, c.m, c.f, (c.m + c.f).toFixed(2), '2025 · GSO / NSO Population Survey']),
  },
  exports: {
    title: 'Vietnam Top Merchandise Export Commodity Groups',
    agency: 'Vietnam Customs & General Statistics Office',
    years: '2025',
    file: 'vietstat-export-commodities-2025.csv',
    headers: ['Commodity_Group', 'Exports_USD_B', 'YoY_Growth_Pct', 'Share_Of_Total_Exports_Pct', 'Source'],
    rows: () => TOP_EXPORT_COMMODITIES_2025.map((c) => [c.item, c.exportsB, c.yoyPct, c.sharePct, c.source]),
  },
};

export function calculateCompoundCpiPurchasingPower(amountVnd, fromYear, toYear) {
  const res = computeCompoundCpiFactor(fromYear, toYear);
  return {
    ...res,
    equivalentVnd: Math.round(amountVnd * res.factor),
    erosionPct: (1 / res.factor - 1) * 100,
  };
}

export function evaluateRegionalIncomeQuintilePosition(householdMonthlyK, householdSize, baseRegionId) {
  const perCapitaK = householdMonthlyK / Math.max(1, householdSize);
  const baseReg = SIX_SOCIOECONOMIC_REGIONS.find((r) => r.id === baseRegionId) || SIX_SOCIOECONOMIC_REGIONS[0];
  const quintile = classifyRegionalQuintile(perCapitaK, baseReg);
  const crossRegionEquivalents = SIX_SOCIOECONOMIC_REGIONS.map((target) => ({
    name: target.name,
    code: target.code,
    costIndex: target.costIndex,
    equivHouseholdK: Math.round(householdMonthlyK * (target.costIndex / baseReg.costIndex)),
    equivPerCapitaK: Math.round(perCapitaK * (target.costIndex / baseReg.costIndex)),
    source: target.source,
  }));
  return { perCapitaK, baseReg, quintile, crossRegionEquivalents };
}

function buildLabCpiResultMarkup(cpiCalc, toYear) {
  return `
    <div style="font-size:11px;font-weight:700;color:#55687b;">EQUIVALENT REAL PURCHASING POWER IN ${toYear}</div>
    <strong class="calc-headline">${cpiCalc.equivalentVnd.toLocaleString()} VND</strong>
    <div class="calc-metrics-row">
      <div class="mini-stat-box"><small>Chained Multiplier</small><strong>×${cpiCalc.factor.toFixed(4)}</strong></div>
      <div class="mini-stat-box"><small>Cumulative CPI</small><strong>${cpiCalc.cumulativePct >= 0 ? '+' : ''}${cpiCalc.cumulativePct.toFixed(2)}%</strong></div>
      <div class="mini-stat-box"><small>Annualized CAGR</small><strong>${cpiCalc.annualizedPct >= 0 ? '+' : ''}${cpiCalc.annualizedPct.toFixed(2)}%/yr</strong></div>
    </div>
    <span class="cite-tag" style="margin-top:5px;">2014–2025 · Chained GSO Annual Average CPI Series</span>
  `;
}

function buildLabEquivalenceMarkup(eqPlan) {
  return `
    <div class="calc-result-box num" style="border-left-color:#176d63;">
      <div style="font-size:11px;font-weight:700;color:#55687b;">PER-CAPITA INCOME: <strong>${Math.round(eqPlan.perCapitaK).toLocaleString()}k ₫ / person / mo</strong></div>
      <strong style="font-size:16px;font-family:var(--font-serif);color:#102338;">${eqPlan.quintile.label} in ${eqPlan.baseReg.name}</strong>
      <span class="cite-tag" style="margin-top:4px;">2024 · GSO VHLSS Quintile &amp; Regional Cost-of-Living Index</span>
    </div>

    <div class="table-scroll">
      <table class="stat-table num">
        <thead>
          <tr>
            <th>Target Region</th>
            <th class="align-right">Cost Index</th>
            <th class="align-right">Equiv. Household / Mo</th>
            <th class="align-right">Equiv. / Person</th>
            <th>Source</th>
          </tr>
        </thead>
        <tbody>
          ${eqPlan.crossRegionEquivalents.map((row) => `
            <tr class="${row.name === eqPlan.baseReg.name ? 'is-selected' : ''}">
              <td><strong>${row.name}</strong></td>
              <td class="align-right">${row.costIndex.toFixed(1)}</td>
              <td class="align-right"><strong>${row.equivHouseholdK.toLocaleString()}k ₫</strong></td>
              <td class="align-right">${row.equivPerCapitaK.toLocaleString()}k ₫</td>
              <td style="font-size:10px;color:#55687b;">2024 · GSO VHLSS</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
}

export function renderActionCalculatorsLabPage(container, state) {
  let householdTotalK = state.quintileIncomeK * 3 || 20400;
  let householdMembers = 3;
  let selectedDataset = 'macro';
  let citationStyle = 'apa';

  const paint = () => {
    const cpiCalc = calculateCompoundCpiPurchasingPower(state.cpiAmountVnd, state.cpiFromYear, state.cpiToYear);
    const eqPlan = evaluateRegionalIncomeQuintilePosition(householdTotalK, householdMembers, state.quintileRegion);
    const ds = DATASET_CATALOG[selectedDataset];
    const citeText = formatSourceCitationBlock(ds.title, ds.agency, ds.years, citationStyle);
    const previewRows = ds.rows().slice(0, 5);

    container.innerHTML = `
<div class="chapter-banner">
  <div>
    <h1 class="chapter-title">Action Calculators, Living-Cost Benchmarks &amp; CSV Exporter</h1>
    <p class="chapter-lead">Convert nominal VND across 2014–2025 chained CPI, benchmark household budgets across 6 regions, and download cited datasets.</p>
  </div>
  <div class="chapter-actions">
    <button type="button" class="btn-action primary" id="btn-dl-active-dataset">Download ${ds.file}</button>
  </div>
</div>
<section class="grid-12" style="margin-bottom:10px;">
  <div class="col-6 atlas-panel">
    <div class="panel-head">
      <div>
        <h2 class="panel-title">1. Chained CPI Inflation &amp; Purchasing-Power Adjuster</h2>
        <p class="panel-subtitle">Compounded from official GSO annual average CPI rates (2014 = 100.00)</p>
      </div>
    </div>
    <div class="pill-group" style="margin-bottom:8px;">
      <button type="button" class="filter-pill" data-cpi-preset="10000000,2015,2025">10M ₫ (2015 → 2025)</button>
      <button type="button" class="filter-pill" data-cpi-preset="15000000,2019,2025">15M ₫ Pre-COVID (2019 → 2025)</button>
      <button type="button" class="filter-pill" data-cpi-preset="25000000,2025,2014">25M ₫ Deflated to 2014</button>
    </div>
    <div class="calc-form-grid">
      <div class="field-group">
        <label for="lab-cpi-amt">Amount (VND)</label>
        <input type="number" id="lab-cpi-amt" class="field-input" value="${state.cpiAmountVnd}" min="1000" max="100000000000000" step="500000">
      </div>
      <div class="field-group">
        <label for="lab-cpi-from">From Year</label>
        <select id="lab-cpi-from" class="field-select">
          ${ANNUAL_GDP_CPI_SERIES_2014_2025.map((r) => `<option value="${r.year}" ${r.year === state.cpiFromYear ? 'selected' : ''}>${r.year}</option>`).join('')}
        </select>
      </div>
      <div class="field-group">
        <label for="lab-cpi-to">To Year</label>
        <select id="lab-cpi-to" class="field-select">
          ${ANNUAL_GDP_CPI_SERIES_2014_2025.map((r) => `<option value="${r.year}" ${r.year === state.cpiToYear ? 'selected' : ''}>${r.year}</option>`).join('')}
        </select>
      </div>
    </div>
    <div class="calc-result-box num" id="lab-cpi-result-mount">${buildLabCpiResultMarkup(cpiCalc, state.cpiToYear)}</div>
    <div class="table-scroll">
      <table class="stat-table num">
        <thead><tr><th>Year</th><th class="align-right">GSO CPI (%)</th><th class="align-right">Index (2014=100)</th><th class="align-right">Value of 10M ₫ (2014)</th><th>Source</th></tr></thead>
        <tbody>
          ${ANNUAL_GDP_CPI_SERIES_2014_2025.filter((r) => r.year % 2 === 1 || r.year === 2014 || r.year === 2024).map((r) => {
            const f = computeCompoundCpiFactor(2014, r.year).factor;
            return `<tr><td><strong>${r.year}</strong></td><td class="align-right">+${r.cpi.toFixed(2)}%</td><td class="align-right">${(f * 100).toFixed(2)}</td><td class="align-right"><strong>${Math.round(10000000 * f).toLocaleString()} ₫</strong></td><td style="font-size:10.5px;color:#55687b;">${r.source}</td></tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  </div>
  <div class="col-6 atlas-panel">
    <div class="panel-head">
      <div>
        <h2 class="panel-title">2. Regional Living-Cost &amp; Income Quintile Planner</h2>
        <p class="panel-subtitle">Compare household budgets across Vietnam's 6 regions (2024 · GSO VHLSS)</p>
      </div>
    </div>
    <div class="calc-form-grid">
      <div class="field-group">
        <label for="lab-hh-inc">Household Monthly (k VND)</label>
        <input type="number" id="lab-hh-inc" class="field-input" value="${householdTotalK}" min="500" max="15000000" step="1000">
      </div>
      <div class="field-group">
        <label for="lab-hh-size">Household Size</label>
        <select id="lab-hh-size" class="field-select">
          ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === householdMembers ? 'selected' : ''}>${n} ${n === 1 ? 'person' : 'members'}</option>`).join('')}
        </select>
      </div>
      <div class="field-group">
        <label for="lab-hh-reg">Current Region</label>
        <select id="lab-hh-reg" class="field-select">
          ${SIX_SOCIOECONOMIC_REGIONS.map((r) => `<option value="${r.id}" ${r.id === state.quintileRegion ? 'selected' : ''}>${r.name}</option>`).join('')}
        </select>
      </div>
    </div>
    <div id="lab-eq-result-mount">${buildLabEquivalenceMarkup(eqPlan)}</div>
  </div>
</section>
<section class="atlas-panel">
  <div class="panel-head">
    <div>
      <h2 class="panel-title">3. Open Statistical CSV Downloader &amp; Source Citation Generator</h2>
      <p class="panel-subtitle">Export UTF-8 CSV tables or copy standardized academic &amp; editorial citations</p>
    </div>
    <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;max-width:100%;">
      <label for="sel-export-ds" class="sr-only">Select dataset</label>
      <select id="sel-export-ds" class="field-select" style="width:auto;max-width:100%;">
        ${Object.entries(DATASET_CATALOG).map(([k, v]) => `<option value="${k}" ${k === selectedDataset ? 'selected' : ''}>${v.title} (${v.years})</option>`).join('')}
      </select>
      <div class="pill-group">
        <button type="button" class="filter-pill ${citationStyle === 'apa' ? 'is-active' : ''}" data-cite-style="apa">APA 7th</button>
        <button type="button" class="filter-pill ${citationStyle === 'bibtex' ? 'is-active' : ''}" data-cite-style="bibtex">BibTeX</button>
        <button type="button" class="filter-pill ${citationStyle === 'footnote' ? 'is-active' : ''}" data-cite-style="footnote">Footnote</button>
      </div>
      <button type="button" class="btn-action" id="btn-copy-citation">Copy Citation</button>
      <button type="button" class="btn-action primary" id="btn-dl-bottom-csv">Export CSV</button>
    </div>
  </div>
  <pre id="citation-preview-box" style="margin:0 0 8px;padding:8px 10px;background:#f6f2e9;border:1px solid #d5cdbe;border-radius:3px;font-family:var(--font-mono);font-size:11.5px;white-space:pre-wrap;overflow-wrap:anywhere;">${citeText}</pre>
  <div class="table-scroll">
    <table class="stat-table num">
      <thead><tr>${ds.headers.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
      <tbody>${previewRows.map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>
    </table>
  </div>
</section>`;

    container.querySelectorAll('[data-cpi-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const [amt, fy, ty] = btn.getAttribute('data-cpi-preset').split(',').map(Number);
        state.cpiAmountVnd = amt;
        state.cpiFromYear = fy;
        state.cpiToYear = ty;
        paint();
      });
    });

    const cpiAmtEl = container.querySelector('#lab-cpi-amt');
    const cpiFromEl = container.querySelector('#lab-cpi-from');
    const cpiToEl = container.querySelector('#lab-cpi-to');
    const cpiMount = container.querySelector('#lab-cpi-result-mount');

    const refreshLabCpi = (normalize) => {
      state.cpiAmountVnd = clampNumericRange(cpiAmtEl?.value, 10000000, 1000, 100000000000000);
      if (normalize && cpiAmtEl) cpiAmtEl.value = String(state.cpiAmountVnd);
      if (cpiFromEl) state.cpiFromYear = Number(cpiFromEl.value);
      if (cpiToEl) state.cpiToYear = Number(cpiToEl.value);
      if (cpiMount) {
        const updated = calculateCompoundCpiPurchasingPower(state.cpiAmountVnd, state.cpiFromYear, state.cpiToYear);
        cpiMount.innerHTML = buildLabCpiResultMarkup(updated, state.cpiToYear);
      }
    };

    if (cpiAmtEl) {
      cpiAmtEl.addEventListener('input', () => refreshLabCpi(false));
      cpiAmtEl.addEventListener('change', () => refreshLabCpi(true));
    }
    if (cpiFromEl) cpiFromEl.addEventListener('change', () => refreshLabCpi(true));
    if (cpiToEl) cpiToEl.addEventListener('change', () => refreshLabCpi(true));

    const hhIncEl = container.querySelector('#lab-hh-inc');
    const hhSizeEl = container.querySelector('#lab-hh-size');
    const hhRegEl = container.querySelector('#lab-hh-reg');
    const eqMount = container.querySelector('#lab-eq-result-mount');

    const refreshLabEq = (normalize) => {
      householdTotalK = clampNumericRange(hhIncEl?.value, 15000, 500, 15000000);
      if (normalize && hhIncEl) hhIncEl.value = String(householdTotalK);
      if (hhSizeEl) householdMembers = Number(hhSizeEl.value) || 3;
      if (hhRegEl) state.quintileRegion = hhRegEl.value;
      state.quintileIncomeK = Math.round(householdTotalK / householdMembers);
      if (eqMount) {
        const nextEq = evaluateRegionalIncomeQuintilePosition(householdTotalK, householdMembers, state.quintileRegion);
        eqMount.innerHTML = buildLabEquivalenceMarkup(nextEq);
      }
    };

    if (hhIncEl) {
      hhIncEl.addEventListener('input', () => refreshLabEq(false));
      hhIncEl.addEventListener('change', () => refreshLabEq(true));
    }
    if (hhSizeEl) hhSizeEl.addEventListener('change', () => refreshLabEq(true));
    if (hhRegEl) hhRegEl.addEventListener('change', () => refreshLabEq(true));

    const dsSel = container.querySelector('#sel-export-ds');
    if (dsSel) dsSel.addEventListener('change', (e) => { selectedDataset = e.target.value; paint(); });

    container.querySelectorAll('[data-cite-style]').forEach((btn) => {
      btn.addEventListener('click', () => {
        citationStyle = btn.getAttribute('data-cite-style');
        paint();
      });
    });

    const triggerDownload = () => downloadDatasetAsCsv(ds.file, ds.headers, ds.rows());
    const dlTop = container.querySelector('#btn-dl-active-dataset');
    const dlBot = container.querySelector('#btn-dl-bottom-csv');
    if (dlTop) dlTop.addEventListener('click', triggerDownload);
    if (dlBot) dlBot.addEventListener('click', triggerDownload);

    const copyBtn = container.querySelector('#btn-copy-citation');
    if (copyBtn) copyBtn.addEventListener('click', () => copyCitationToClipboard(citeText, `${citationStyle.toUpperCase()} citation`));
  };

  paint();
}
