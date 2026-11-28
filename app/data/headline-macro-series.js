// Headline Macroeconomic Series, Sectoral Shares & Global Search Catalog (2014–2025)
// Primary Sources: General Statistics Office / National Statistics Office of Vietnam (GSO/NSO),
// Vietnam Customs, Electricity Vietnam (EVN), Ministry of Health / VSS, and World Bank WDI.

export const ANNUAL_GDP_CPI_SERIES_2014_2025 = [
  { year: 2014, gdpGrowth: 6.42, cpi: 4.09, nominalGdpUsdB: 233.4, gdpPerCapitaUsd: 2558, popM: 91.24, exportsB: 150.22, importsB: 147.85, source: '2014 · GSO Statistical Yearbook / WB' },
  { year: 2015, gdpGrowth: 6.99, cpi: 0.63, nominalGdpUsdB: 239.3, gdpPerCapitaUsd: 2595, popM: 92.22, exportsB: 162.02, importsB: 165.78, source: '2015 · GSO Statistical Yearbook / WB' },
  { year: 2016, gdpGrowth: 6.69, cpi: 2.67, nominalGdpUsdB: 257.1, gdpPerCapitaUsd: 2760, popM: 93.15, exportsB: 176.58, importsB: 174.80, source: '2016 · GSO Statistical Yearbook / WB' },
  { year: 2017, gdpGrowth: 6.94, cpi: 3.53, nominalGdpUsdB: 281.4, gdpPerCapitaUsd: 2985, popM: 94.28, exportsB: 215.12, importsB: 213.21, source: '2017 · GSO Statistical Yearbook / WB' },
  { year: 2018, gdpGrowth: 7.08, cpi: 3.54, nominalGdpUsdB: 310.1, gdpPerCapitaUsd: 3251, popM: 95.39, exportsB: 243.70, importsB: 236.87, source: '2018 · GSO National Accounts / WB' },
  { year: 2019, gdpGrowth: 7.02, cpi: 2.80, nominalGdpUsdB: 334.4, gdpPerCapitaUsd: 3466, popM: 96.48, exportsB: 264.26, importsB: 253.39, source: '2019 · GSO Census & National Accounts' },
  { year: 2020, gdpGrowth: 2.91, cpi: 3.23, nominalGdpUsdB: 346.6, gdpPerCapitaUsd: 3552, popM: 97.58, exportsB: 282.65, importsB: 262.70, source: '2020 · GSO National Accounts' },
  { year: 2021, gdpGrowth: 2.58, cpi: 1.83, nominalGdpUsdB: 366.1, gdpPerCapitaUsd: 3717, popM: 98.50, exportsB: 336.31, importsB: 332.23, source: '2021 · GSO National Accounts' },
  { year: 2022, gdpGrowth: 8.12, cpi: 3.16, nominalGdpUsdB: 408.8, gdpPerCapitaUsd: 4110, popM: 99.47, exportsB: 371.85, importsB: 359.57, source: '2022 · GSO Statistical Yearbook' },
  { year: 2023, gdpGrowth: 5.05, cpi: 3.25, nominalGdpUsdB: 433.7, gdpPerCapitaUsd: 4323, popM: 100.31, exportsB: 354.72, importsB: 326.36, source: '2023 · GSO Statistical Yearbook' },
  { year: 2024, gdpGrowth: 7.09, cpi: 3.63, nominalGdpUsdB: 476.3, gdpPerCapitaUsd: 4700, popM: 101.30, exportsB: 405.53, importsB: 380.76, source: '2024 · GSO / NSO Socio-Economic Report' },
  { year: 2025, gdpGrowth: 8.02, cpi: 3.31, nominalGdpUsdB: 514.2, gdpPerCapitaUsd: 5026, popM: 102.30, exportsB: 475.04, importsB: 455.01, source: '2025 · GSO / NSO Annual Release' },
];

export const HEADLINE_MACRO_KPIS_2025 = [
  {
    id: 'real-gdp-growth',
    label: 'Real GDP Growth',
    value: '8.02%',
    delta: '+0.93 pp YoY',
    deltaTone: 'up',
    subnote: 'Nominal $514.2B (VND 12.85 quad.)',
    source: '2025 · GSO / NSO National Accounts',
    route: '#economy-prices',
    cardClass: 'accent-top',
    spark: [6.42, 6.99, 6.69, 6.94, 7.08, 7.02, 2.91, 2.58, 8.12, 5.05, 7.09, 8.02],
  },
  {
    id: 'gdp-per-capita',
    label: 'GDP per Capita',
    value: '$5,026',
    delta: '+6.94% YoY',
    deltaTone: 'up',
    subnote: '+$326 vs $4,700 (VND 125.5M)',
    source: '2025 · GSO / NSO Yearbook',
    route: '#economy-prices',
    cardClass: 'teal-top',
    spark: [2558, 2595, 2760, 2985, 3251, 3466, 3552, 3717, 4110, 4323, 4700, 5026],
  },
  {
    id: 'headline-cpi',
    label: 'Headline CPI Inflation',
    value: '3.31%',
    delta: '-0.32 pp YoY',
    deltaTone: 'mod',
    subnote: 'Below 4.50% legislative ceiling',
    source: '2025 · GSO Price Statistics',
    route: '#calculators',
    cardClass: '',
    spark: [4.09, 0.63, 2.67, 3.53, 3.54, 2.80, 3.23, 1.83, 3.16, 3.25, 3.63, 3.31],
  },
  {
    id: 'total-population',
    label: 'Total Population',
    value: '102.30M',
    delta: '+0.99% YoY',
    deltaTone: 'mod',
    subnote: '38.6% urban res. · TFR 1.91',
    source: '2025 · GSO Population Survey',
    route: '#demographics',
    cardClass: '',
    spark: [91.24, 92.22, 93.15, 94.28, 95.39, 96.48, 97.58, 98.50, 99.47, 100.31, 101.30, 102.30],
  },
  {
    id: 'merchandise-trade',
    label: 'Merchandise Trade',
    value: '$930.05B',
    delta: '+18.28% YoY',
    deltaTone: 'up',
    subnote: 'Exp $475.04B · Surplus +$20.03B',
    source: '2025 · Vietnam Customs / GSO',
    route: '#trade-industry',
    cardClass: 'teal-top',
    spark: [298.07, 327.80, 351.38, 428.33, 480.57, 517.65, 545.35, 668.54, 731.42, 681.08, 786.29, 930.05],
  },
  {
    id: 'worker-monthly-wage',
    label: 'Avg. Worker Wage',
    value: '8.50M ₫',
    delta: '+8.97% YoY',
    deltaTone: 'up',
    subnote: 'Unemployment 2.22% (working age)',
    source: '2025 · GSO Labor Force Survey',
    route: '#economy-prices',
    cardClass: 'accent-top',
    spark: [4.50, 4.85, 5.12, 5.53, 5.88, 6.60, 6.62, 6.50, 7.08, 7.49, 7.80, 8.50],
  },
];

// Sum: 42.75 + 37.65 + 11.64 + 7.96 = 100.00%
export const GDP_SECTOR_SHARES_2025 = [
  { key: 'services', name: 'Services & Trade', share2025: 42.75, share2024: 42.35, growth2025: 8.62, color: '#1b4965' },
  { key: 'industry', name: 'Industry & Construction', share2025: 37.65, share2024: 37.52, growth2025: 8.95, color: '#c84b24' },
  { key: 'agriculture', name: 'Agriculture, Forestry & Fishery', share2025: 11.64, share2024: 12.03, growth2025: 3.78, color: '#176d63' },
  { key: 'taxes', name: 'Product Taxes less Subsidies', share2025: 7.96, share2024: 8.10, growth2025: 6.45, color: '#a86f14' },
];

// Sum of Pop: 24.12 + 19.18 + 20.89 + 17.65 + 13.22 + 6.24 = 101.30M (2024 GSO Regional Accounts & VHLSS)
// Sum of GRDP Share: 30.4 + 31.2 + 14.5 + 11.8 + 8.4 + 3.7 = 100.0%
export const MINI_REGION_SUMMARY_2024 = [
  { id: 'southeast', code: 'SE', name: 'Southeast', vnName: 'Đông Nam Bộ', incomeK: 7075, grdpShare: 31.2, popM: 19.18, povertyPct: 0.15, source: '2024 · GSO VHLSS' },
  { id: 'red-river', code: 'RRD', name: 'Red River Delta', vnName: 'Đồng bằng sông Hồng', incomeK: 6558, grdpShare: 30.4, popM: 24.12, povertyPct: 1.40, source: '2024 · GSO VHLSS' },
  { id: 'mekong', code: 'MRD', name: 'Mekong River Delta', vnName: 'Đồng bằng sông Cửu Long', incomeK: 4753, grdpShare: 11.8, popM: 17.65, povertyPct: 3.14, source: '2024 · GSO VHLSS' },
  { id: 'central-coast', code: 'NCC', name: 'North Central & Coast', vnName: 'Bắc Trung Bộ & DHMT', incomeK: 4648, grdpShare: 14.5, popM: 20.89, povertyPct: 6.24, source: '2024 · GSO VHLSS' },
  { id: 'central-highlands', code: 'CH', name: 'Central Highlands', vnName: 'Tây Nguyên', incomeK: 3882, grdpShare: 3.7, popM: 6.24, povertyPct: 9.45, source: '2024 · GSO VHLSS' },
  { id: 'north-mountains', code: 'NMM', name: 'Northern Midlands & Mtns', vnName: 'Trung du & MN phía Bắc', incomeK: 3759, grdpShare: 8.4, popM: 13.22, povertyPct: 14.98, source: '2024 · GSO VHLSS' },
];

export function computeCompoundCpiFactor(fromYear, toYear) {
  const start = Number(fromYear);
  const end = Number(toYear);
  if (start === end) return { factor: 1, cumulativePct: 0, annualizedPct: 0, years: 0 };
  const forward = end > start;
  const lo = Math.min(start, end);
  const hi = Math.max(start, end);
  let chain = 1;
  for (const row of ANNUAL_GDP_CPI_SERIES_2014_2025) {
    if (row.year > lo && row.year <= hi) {
      chain *= 1 + row.cpi / 100;
    }
  }
  const factor = forward ? chain : 1 / chain;
  const span = hi - lo;
  const cumulativePct = (factor - 1) * 100;
  const annualizedPct = (Math.pow(chain, 1 / span) - 1) * 100 * (forward ? 1 : -1);
  return { factor, cumulativePct, annualizedPct, years: span };
}

export const GLOBAL_INDICATOR_SEARCH_INDEX = [
  { title: 'Real GDP Annual Growth Rate', val: '8.02%', src: '2025 · GSO / NSO National Accounts', route: '#overview', tags: 'gdp economy macro growth output' },
  { title: 'Nominal GDP (Current Prices)', val: '$514.2B', src: '2025 · GSO / NSO (VND 12.85 quad.)', route: '#economy-prices', tags: 'gdp nominal economy size usd vnd' },
  { title: 'GDP per Capita (Current Prices)', val: '$5,026', src: '2025 · GSO / NSO Yearbook', route: '#overview', tags: 'gdp per capita income wealth usd' },
  { title: 'Headline Consumer Price Index (CPI)', val: '+3.31%', src: '2025 · GSO Price Statistics', route: '#economy-prices', tags: 'cpi inflation prices cost living' },
  { title: 'CPI Purchasing Power Adjuster (2014–2025)', val: '+36.47%', src: '2014–2025 · Chained GSO CPI (×1.3647)', route: '#calculators', tags: 'cpi calculator inflation money real value vnd' },
  { title: 'CPI Food & Catering Services Weight', val: '33.56%', src: '2025 · GSO CPI Basket (+3.88% YoY)', route: '#economy-prices', tags: 'cpi food rice basket weight inflation' },
  { title: 'CPI Housing & Construction Materials', val: '18.82% wt', src: '2025 · GSO CPI Basket (+4.92% YoY)', route: '#economy-prices', tags: 'cpi housing rent electricity construction' },
  { title: 'CPI Healthcare & Medical Services', val: '+6.84% YoY', src: '2025 · GSO CPI Basket (5.39% wt)', route: '#economy-prices', tags: 'cpi health medical hospital fees' },
  { title: 'Disbursed Foreign Direct Investment (FDI)', val: '$27.62B', src: '2025 · GSO / MPI (+9.0% YoY)', route: '#economy-prices', tags: 'fdi foreign investment capital manufacturing' },
  { title: 'Working-Age Unemployment Rate', val: '2.22%', src: '2025 · GSO Labor Survey (Urban 2.51%)', route: '#economy-prices', tags: 'labor unemployment jobs workforce urban rural' },
  { title: 'Employed Labor Force (Aged 15+)', val: '53.18M', src: '2025 · GSO Labor Force Survey', route: '#economy-prices', tags: 'labor workforce employment workers' },
  { title: 'Average Monthly Salaried Worker Income', val: '8.50M VND', src: '2025 · GSO Labor Force Survey', route: '#economy-prices', tags: 'wage salary worker income pay vnd' },
  { title: 'National Monthly Per-Capita Income (VHLSS)', val: '5,415k VND', src: '2024 · GSO VHLSS (+9.1% YoY)', route: '#regions-map', tags: 'income household vhlss living standard quintile' },
  { title: 'Total Average Population', val: '102.30M', src: '2025 · GSO Population Survey', route: '#demographics', tags: 'population people census demographics' },
  { title: 'Total Fertility Rate (TFR)', val: '1.91 births', src: '2024 · GSO Mid-Term Pop. Survey', route: '#demographics', tags: 'fertility births tfr replacement children demographic' },
  { title: 'Life Expectancy at Birth', val: '74.7 yrs', src: '2025 · GSO (Female 77.3 · Male 72.3)', route: '#demographics', tags: 'life expectancy longevity health mortality' },
  { title: 'Working-Age Share (15–59 Golden Structure)', val: '62.7%', src: '2025 · GSO Population Pyramid', route: '#demographics', tags: 'pyramid age cohort working golden dependency' },
  { title: 'Senior Population Share (Aged 60+)', val: '14.2%', src: '2025 · GSO Aging Series', route: '#demographics', tags: 'aging elderly seniors pension pyramid 60+' },
  { title: 'Resident Urban Population Share', val: '38.6%', src: '2025 · GSO (Admin urban rate 44.3%)', route: '#demographics', tags: 'urban urbanization city rural migration' },
  { title: 'Infant Mortality Rate (Under 1 Year)', val: '11.2 / 1,000', src: '2025 · GSO / MOH Vital Statistics', route: '#demographics', tags: 'infant mortality birth health children' },
  { title: 'Southeast Region Monthly Per-Capita Income', val: '7,075k VND', src: '2024 · GSO VHLSS (#1 Nationally)', route: '#regions-map', tags: 'southeast dong nam bo hcmc binh duong region income' },
  { title: 'Red River Delta Monthly Per-Capita Income', val: '6,558k VND', src: '2024 · GSO VHLSS (#2 Nationally)', route: '#regions-map', tags: 'red river delta hanoi hai phong region income' },
  { title: 'Mekong River Delta Monthly Income & Poverty', val: '4,753k VND', src: '2024 · GSO VHLSS (Poverty 3.14%)', route: '#regions-map', tags: 'mekong delta can tho rice aquaculture region' },
  { title: 'North Central & Central Coast Income', val: '4,648k VND', src: '2024 · GSO VHLSS (Poverty 6.24%)', route: '#regions-map', tags: 'central coast da nang thanh hoa region' },
  { title: 'Central Highlands Income & Poverty', val: '3,882k VND', src: '2024 · GSO VHLSS (Poverty 9.45%)', route: '#regions-map', tags: 'central highlands tay nguyen dak lak coffee region' },
  { title: 'Northern Midlands & Mountains Poverty Rate', val: '14.98%', src: '2024 · MOLISA / GSO (Income 3,759k)', route: '#regions-map', tags: 'northern mountains midlands poverty ethnic region' },
  { title: 'National Multidimensional Poverty Rate', val: '4.06%', src: '2024 · MOLISA / GSO Review', route: '#regions-map', tags: 'poverty multidimensional households welfare' },
  { title: 'Bình Dương Monthly Per-Capita Income', val: '8,912k VND', src: '2024 · GSO VHLSS Provincial Leader', route: '#regions-map', tags: 'binh duong province highest income industrial' },
  { title: 'Hà Nội GRDP & Monthly Per-Capita Income', val: '7,540k VND', src: '2024 · GSO VHLSS & Hanoi SO', route: '#regions-map', tags: 'hanoi capital province income grdp' },
  { title: 'TP. Hồ Chí Minh GRDP Share & Income', val: '7,480k VND', src: '2024 · GSO VHLSS (15.5% Nat. GDP)', route: '#regions-map', tags: 'ho chi minh city hcmc saigon grdp province' },
  { title: 'Total Merchandise Trade Turnover', val: '$930.05B', src: '2025 · Vietnam Customs / GSO', route: '#trade-industry', tags: 'trade exports imports turnover customs' },
  { title: 'Merchandise Exports & Trade Surplus', val: '$475.04B', src: '2025 · Vietnam Customs (+$20.03B)', route: '#trade-industry', tags: 'exports surplus fdi manufacturing customs' },
  { title: 'Electronics, Computers & Components Exports', val: '$88.40B', src: '2025 · Vietnam Customs (#1 Export)', route: '#trade-industry', tags: 'electronics computers semiconductors tech exports' },
  { title: 'Phones & Components Exports', val: '$56.80B', src: '2025 · Vietnam Customs (#2 Export)', route: '#trade-industry', tags: 'phones smartphones mobile exports' },
  { title: 'Textiles, Garments & Footwear Exports', val: '$64.10B', src: '2025 · Vietnam Customs (Combined)', route: '#trade-industry', tags: 'textiles garments apparel footwear exports' },
  { title: 'Bilateral Exports to United States', val: '$138.60B', src: '2025 · Vietnam Customs (#1 Market)', route: '#trade-industry', tags: 'usa united states trade partner exports surplus' },
  { title: 'Bilateral Imports from China', val: '$166.20B', src: '2025 · Vietnam Customs (#1 Supplier)', route: '#trade-industry', tags: 'china imports machinery supply chain trade' },
  { title: 'National Electricity Output & Imports', val: '322.8 TWh', src: '2025 · EVN / MOIT (87.6 GW cap.)', route: '#trade-industry', tags: 'electricity power energy evn kwh gw grid' },
  { title: 'Solar & Wind Installed Power Capacity', val: '24.44 GW', src: '2025 · EVN (27.9% cap · 13.2% gen)', route: '#trade-industry', tags: 'solar wind renewable green energy capacity' },
  { title: 'Universal Health Insurance Coverage', val: '95.2%', src: '2025 · Vietnam Social Security / MOH', route: '#trade-industry', tags: 'health insurance medical coverage hospital vss' },
  { title: 'Physicians & Hospital Beds per 10,000 Pop.', val: '15.0 / 34.0', src: '2025 · Ministry of Health / GSO', route: '#trade-industry', tags: 'doctors physicians hospital beds healthcare' },
  { title: 'Trained Workforce with Degrees/Certificates', val: '29.2%', src: '2025 · GSO / MOET Education Series', route: '#trade-industry', tags: 'education literacy university vocational degrees' },
  { title: 'Regional Income Quintile (Q1–Q5) Comparator', val: '5.32× Q5/Q1', src: '2024 · GSO VHLSS Quintile Tool', route: '#calculators', tags: 'quintile inequality calculator household budget region' },
];
