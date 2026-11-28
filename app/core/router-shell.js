// Application Router & Global Indicator Search Shell
// Keeps first-load bundle minimal by loading National Overview immediately and deferring
// specialized analytical views, search catalog, and CSV/citation exporters via literal dynamic import() calls.

import { renderNationalOverviewPage } from '../views/national-overview.js';

const sharedAtlasState = {
  overviewChartMode: 'rates',
  overviewSelectedYear: 2025,
  selectedRegionA: 'southeast',
  selectedRegionB: 'red-river',
  regionMetric: 'incomeK',
  pyramidYear: '2025',
  cpiAmountVnd: 10000000,
  cpiFromYear: 2015,
  cpiToYear: 2025,
  quintileIncomeK: 6800,
  quintileRegion: 'southeast',
};

let cachedSearchCatalog = null;
let searchRenderSeq = 0;

function escapeHtmlText(text) {
  return String(text).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

async function ensureSearchCatalogLoaded() {
  if (!cachedSearchCatalog) {
    const mod = await import('../data/indicator-search-catalog.js');
    cachedSearchCatalog = mod.GLOBAL_INDICATOR_SEARCH_INDEX;
  }
  return cachedSearchCatalog;
}

function parseCurrentRoute() {
  const rawHash = (window.location.hash || '#overview').replace(/^#\/?/, '');
  const [routePart, queryPart] = rawHash.split('?');
  const validRoutes = new Set([
    'overview',
    'economy-prices',
    'demographics',
    'regions-map',
    'trade-industry',
    'calculators',
  ]);
  const route = validRoutes.has(routePart) ? routePart : 'overview';
  const params = new URLSearchParams(queryPart || '');
  return { route, params };
}

export async function loadDeferredSectionModule(routeKey) {
  switch (routeKey) {
    case 'economy-prices':
      return import('../views/economy-prices-labor.js');
    case 'demographics':
      return import('../views/demographics-pyramid.js');
    case 'regions-map':
      return import('../views/regional-atlas-explorer.js');
    case 'trade-industry':
      return import('../views/trade-energy-social.js');
    case 'calculators':
      return import('../views/action-calculators-lab.js');
    default:
      return null;
  }
}

export async function renderGlobalSearchDropdown(queryText) {
  const seq = ++searchRenderSeq;
  const drawer = document.getElementById('global-search-results');
  const clearBtn = document.getElementById('clear-search-btn');
  if (!drawer) return;

  const trimmed = (queryText || '').trim().toLowerCase();
  if (clearBtn) clearBtn.hidden = trimmed.length === 0;

  if (!trimmed) {
    drawer.hidden = true;
    drawer.innerHTML = '';
    return;
  }

  const catalog = await ensureSearchCatalogLoaded();
  if (seq !== searchRenderSeq) return;

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  const matches = catalog.filter((item) => {
    const haystack = `${item.title} ${item.val} ${item.src} ${item.tags}`.toLowerCase();
    return tokens.every((tok) => haystack.includes(tok));
  });

  const safeQuery = escapeHtmlText(trimmed);
  drawer.hidden = false;
  if (matches.length === 0) {
    drawer.innerHTML = `<div class="search-results-header">
      <span><strong>0 matching indicators</strong> for "${safeQuery}". Try <em>CPI</em>, <em>GDP</em>, <em>Mekong</em>, <em>fertility</em>, <em>FDI</em>, or <em>electricity</em>.</span>
    </div>`;
    return;
  }

  const limit = window.innerWidth <= 640 ? 3 : 8;
  drawer.innerHTML = `
    <div class="search-results-header">
      <span>Showing <strong>${Math.min(matches.length, limit)} of ${matches.length}</strong> verified indicators matching "<strong>${safeQuery}</strong>"</span>
      <span class="num">Click to open</span>
    </div>
    <div class="search-hit-grid">
      ${matches.slice(0, limit).map((m) => `
        <a href="${m.route}" class="search-hit-card" data-search-jump="${m.route}">
          <div class="search-hit-top">
            <span class="search-hit-title">${m.title}</span>
            <span class="search-hit-val">${m.val}</span>
          </div>
          <span class="cite-tag" style="border-top:none;padding-top:0;">${m.src}</span>
        </a>
      `).join('')}
    </div>
  `;

  drawer.querySelectorAll('[data-search-jump]').forEach((link) => {
    link.addEventListener('click', () => {
      const targetRoute = link.getAttribute('data-search-jump');
      const searchInput = document.getElementById('global-indicator-search');
      if (searchInput) searchInput.value = '';
      drawer.hidden = true;
      if (clearBtn) clearBtn.hidden = true;
      if ((window.location.hash || '#overview') === targetRoute) {
        navigateToAtlasSection();
      }
    });
  });
}

let activeRenderToken = 0;

export async function navigateToAtlasSection() {
  const token = ++activeRenderToken;
  const { route, params } = parseCurrentRoute();
  const stage = document.getElementById('atlas-main-stage');
  if (!stage) return;

  document.querySelectorAll('#primary-atlas-nav .nav-tab').forEach((tab) => {
    tab.classList.toggle('is-active', tab.getAttribute('data-route') === route);
  });

  const qParam = params.get('q');
  const searchInput = document.getElementById('global-indicator-search');
  if (qParam && searchInput && searchInput.value !== qParam) {
    searchInput.value = qParam;
    renderGlobalSearchDropdown(qParam);
  }

  if (route === 'overview') {
    renderNationalOverviewPage(stage, sharedAtlasState);
    return;
  }

  const mod = await loadDeferredSectionModule(route);
  if (token !== activeRenderToken || !mod) return;

  if (route === 'economy-prices') mod.renderEconomyPricesLaborPage(stage, sharedAtlasState);
  else if (route === 'demographics') mod.renderDemographicsAndPyramidPage(stage, sharedAtlasState);
  else if (route === 'regions-map') mod.renderRegionalAtlasExplorerPage(stage, sharedAtlasState);
  else if (route === 'trade-industry') mod.renderTradeEnergySocialPage(stage, sharedAtlasState);
  else if (route === 'calculators') mod.renderActionCalculatorsLabPage(stage, sharedAtlasState);
}

export function initVietStatAtlasShell() {
  const searchInput = document.getElementById('global-indicator-search');
  const clearBtn = document.getElementById('clear-search-btn');
  const drawer = document.getElementById('global-search-results');

  if (searchInput) {
    searchInput.addEventListener('focus', () => {
      ensureSearchCatalogLoaded();
    });
    searchInput.addEventListener('input', (ev) => {
      renderGlobalSearchDropdown(ev.target.value);
    });
    searchInput.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        searchInput.value = '';
        renderGlobalSearchDropdown('');
      }
    });
  }

  if (clearBtn && searchInput) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      renderGlobalSearchDropdown('');
      searchInput.focus();
    });
  }

  document.addEventListener('click', (ev) => {
    if (!drawer || drawer.hidden) return;
    const masthead = document.getElementById('atlas-top');
    if (masthead && !masthead.contains(ev.target)) {
      drawer.hidden = true;
    }
  });

  window.addEventListener('hashchange', () => {
    navigateToAtlasSection();
  });

  navigateToAtlasSection();
}

initVietStatAtlasShell();
