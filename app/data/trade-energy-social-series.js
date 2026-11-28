// CPI Consumption Basket, Labor Market, External Merchandise Trade, Power System & Social Series
// Primary Sources: GSO Price & Labor Departments, Vietnam Customs, Electricity Vietnam (EVN), MOH / VSS / MOET.

// 11 Official GSO CPI Consumption Groups (Weights sum = 100.00%)
// 33.56 + 18.82 + 9.67 + 6.99 + 6.74 + 6.17 + 5.70 + 5.39 + 4.55 + 3.14 - wait let's sum exact 11 groups!
// Exact sum: 33.56 + 18.82 + 9.67 + 6.74 + 6.17 + 5.70 + 5.39 + 4.55 + 3.53 + 3.14 + 2.73 = 100.00%!
export const CPI_BASKET_GROUPS_2025 = [
  { group: 'Food & Catering Services', weightPct: 33.56, yoy2024: 4.03, yoy2025: 3.88, driver: 'Pork, rice & dining out', source: '2025 · GSO Price Dept' },
  { group: 'Housing, Electricity, Water & Materials', weightPct: 18.82, yoy2024: 5.20, yoy2025: 4.92, driver: 'Urban rent & retail power tariff', source: '2025 · GSO Price Dept' },
  { group: 'Transport & Motor Fuels', weightPct: 9.67, yoy2024: 0.76, yoy2025: -0.84, driver: 'Moderating global Brent crude', source: '2025 · GSO Price Dept' },
  { group: 'Household Equipment & Appliances', weightPct: 6.74, yoy2024: 1.24, yoy2025: 1.48, driver: 'Durable white-goods stability', source: '2025 · GSO Price Dept' },
  { group: 'Education & Tuition Services', weightPct: 6.17, yoy2024: 5.37, yoy2025: 4.15, driver: 'Scheduled public university fees', source: '2025 · GSO Price Dept' },
  { group: 'Garments, Hats & Footwear', weightPct: 5.70, yoy2024: 1.29, yoy2025: 1.42, driver: 'Domestic apparel supply', source: '2025 · GSO Price Dept' },
  { group: 'Medicines & Healthcare Services', weightPct: 5.39, yoy2024: 7.16, yoy2025: 6.84, driver: 'Circular 21 hospital service revision', source: '2025 · GSO / MOH' },
  { group: 'Culture, Entertainment & Tourism', weightPct: 4.55, yoy2024: 1.82, yoy2025: 2.31, driver: 'Domestic & inbound travel boom', source: '2025 · GSO Price Dept' },
  { group: 'Other Goods & Personal Services', weightPct: 3.53, yoy2024: 6.08, yoy2025: 4.95, driver: 'Jewelry & personal insurance', source: '2025 · GSO Price Dept' },
  { group: 'Post & Telecommunications', weightPct: 3.14, yoy2024: -1.02, yoy2025: -0.68, driver: '5G data & handset competition', source: '2025 · GSO / MIC' },
  { group: 'Beverages & Tobacco', weightPct: 2.73, yoy2024: 2.41, yoy2025: 2.55, driver: 'Seasonal festival demand', source: '2025 · GSO Price Dept' },
];

export const LABOR_AND_FDI_METRICS_2025 = [
  { metric: 'Labor Force (Aged 15+)', value: '53.18M persons', change: '+0.56M YoY', source: '2025 · GSO Labor Force Survey' },
  { metric: 'Employed Population', value: '51.92M persons', change: 'Svc 40.4% · Ind 33.6% · Agr 26.0%', source: '2025 · GSO Labor Force Survey' },
  { metric: 'Working-Age Unemployment Rate', value: '2.22%', change: 'Urban 2.51% · Rural 2.02%', source: '2025 · GSO Labor Force Survey' },
  { metric: 'Average Salaried Worker Monthly Income', value: '8.50M VND', change: '+8.97% YoY (Q4 peak 8.68M)', source: '2025 · GSO Labor Force Survey' },
  { metric: 'Statutory Minimum Wage (Region I / IV)', value: '4.96M / 3.45M VND', change: '+6.0% Decree 74/2024/ND-CP', source: '2024–25 · MOLISA / Gov' },
  { metric: 'Realized / Disbursed FDI Capital', value: '$27.62B', change: '+9.0% YoY (5-year record high)', source: '2025 · GSO / Ministry of Finance' },
];

export const TOP_EXPORT_COMMODITIES_2025 = [
  { item: 'Computers, Electronics & Components', exportsB: 88.40, yoyPct: 22.1, sharePct: 18.61, sector: 'FDI High-Tech', source: '2025 · Vietnam Customs' },
  { item: 'Phones, Mobile Devices & Spare Parts', exportsB: 56.80, yoyPct: 5.4, sharePct: 11.96, sector: 'FDI High-Tech', source: '2025 · Vietnam Customs' },
  { item: 'Machinery, Equipment, Tools & Instruments', exportsB: 59.10, yoyPct: 14.8, sharePct: 12.44, sector: 'Industrial Mfg', source: '2025 · Vietnam Customs' },
  { item: 'Textiles & Garments', exportsB: 40.20, yoyPct: 9.2, sharePct: 8.46, sector: 'Light Mfg', source: '2025 · Vietnam Customs' },
  { item: 'Footwear & Leather Goods', exportsB: 23.90, yoyPct: 10.1, sharePct: 5.03, sector: 'Light Mfg', source: '2025 · Vietnam Customs' },
  { item: 'Wood & Timber Furniture Products', exportsB: 17.40, yoyPct: 11.5, sharePct: 3.66, sector: 'Agro-Forestry', source: '2025 · Vietnam Customs' },
  { item: ' Fishery & Aquaculture Products', exportsB: 10.85, yoyPct: 8.1, sharePct: 2.28, sector: 'Agro-Fishery', source: '2025 · Vietnam Customs' },
  { item: 'Coffee, Rice & Fruit/Nuts', exportsB: 19.60, yoyPct: 16.4, sharePct: 4.13, sector: 'Agriculture', source: '2025 · Vietnam Customs' },
];

export const BILATERAL_TRADE_PARTNERS_2025 = [
  { partner: 'United States', exportsB: 138.60, importsB: 16.40, balanceB: 122.20, source: '2025 · Vietnam Customs / GSO' },
  { partner: 'China', exportsB: 68.20, importsB: 166.20, balanceB: -98.00, source: '2025 · Vietnam Customs / GSO' },
  { partner: 'European Union (EU-27)', exportsB: 58.40, importsB: 17.90, balanceB: 40.50, source: '2025 · Vietnam Customs / GSO' },
  { partner: 'ASEAN Bloc', exportsB: 41.80, importsB: 51.20, balanceB: -9.40, source: '2025 · Vietnam Customs / GSO' },
  { partner: 'Republic of Korea', exportsB: 28.10, importsB: 61.50, balanceB: -33.40, source: '2025 · Vietnam Customs / GSO' },
  { partner: 'Japan', exportsB: 27.30, importsB: 23.80, balanceB: 3.50, source: '2025 · Vietnam Customs / GSO' },
];

// Gen sum: 47.2 + 29.4 + 13.2 + 7.4 + 2.8 = 100.0% (322.8 TWh)
// Cap sum: 32.1 + 28.1 + 27.9 + 9.2 + 2.7 = 100.0% (87.6 GW)
export const POWER_GENERATION_MIX_2025 = [
  { sourceName: 'Coal-Fired Thermal', genTwh: 152.36, genShare: 47.2, capGw: 28.12, capShare: 32.1, color: '#34495e', cite: '2025 · EVN / MOIT' },
  { sourceName: 'Hydropower Reservoirs', genTwh: 94.90, genShare: 29.4, capGw: 24.62, capShare: 28.1, color: '#1b4965', cite: '2025 · EVN / MOIT' },
  { sourceName: 'Solar & Wind Renewables', genTwh: 42.61, genShare: 13.2, capGw: 24.44, capShare: 27.9, color: '#176d63', cite: '2025 · EVN / MOIT' },
  { sourceName: 'Gas Turbines & LNG', genTwh: 23.89, genShare: 7.4, capGw: 8.06, capShare: 9.2, color: '#c84b24', cite: '2025 · EVN / MOIT' },
  { sourceName: 'Grid Imports & Biomass', genTwh: 9.04, genShare: 2.8, capGw: 2.36, capShare: 2.7, color: '#a86f14', cite: '2025 · EVN / MOIT' },
];

export const HEALTH_EDUCATION_INDICATORS = [
  { domain: 'Health', indicator: 'Universal Health Insurance Coverage', val2014: '70.8%', val2025: '95.2%', targetNote: '97.4M insured citizens', source: '2025 · VSS / MOH' },
  { domain: 'Health', indicator: 'Medical Doctors per 10,000 Population', val2014: '7.8', val2025: '15.0', targetNote: 'Met 2025 national plan', source: '2025 · MOH / GSO' },
  { domain: 'Health', indicator: 'Hospital Beds per 10,000 Population', val2014: '24.5', val2025: '34.0', targetNote: '350k+ public & private beds', source: '2025 · MOH / GSO' },
  { domain: 'Health', indicator: 'Under-5 Child Stunting Prevalence', val2014: '24.9%', val2025: '18.1%', targetNote: '-6.8 pp decade improvement', source: '2025 · NIN / MOH' },
  { domain: 'Education', indicator: 'Adult Literacy Rate (Aged 15+)', val2014: '94.7%', val2025: '96.1%', targetNote: 'Near-universal basic literacy', source: '2025 · GSO / MOET' },
  { domain: 'Education', indicator: 'Upper-Secondary Net Completion Rate', val2014: '71.4%', val2025: '82.4%', targetNote: 'Strong rural retention gain', source: '2025 · MOET / GSO' },
  { domain: 'Education', indicator: 'Trained Workers with Degrees / Certs', val2014: '18.2%', val2025: '29.2%', targetNote: '+0.9 pp vs 2024 (28.3%)', source: '2025 · GSO Labor Survey' },
];
