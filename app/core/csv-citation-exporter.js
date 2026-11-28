// Client-Side CSV Dataset Exporter, Standardized Citation Formatter & Toast Feedback
// Loaded lazily via dynamic import() when visitors export tables or copy source citations.

let toastTimer = null;

export function showEditorialToast(message) {
  const el = document.getElementById('editorial-toast');
  if (!el) return;
  el.textContent = message;
  el.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.hidden = true;
  }, 3200);
}

function escapeCsvCell(value) {
  const str = value === null || value === undefined ? '' : String(value);
  if (/[",\r\n]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildCsvText(headers, rows) {
  const headerLine = headers.map(escapeCsvCell).join(',');
  const bodyLines = rows.map((row) => row.map(escapeCsvCell).join(','));
  return `\uFEFF${[headerLine, ...bodyLines].join('\r\n')}\r\n`;
}

export function downloadDatasetAsCsv(filename, headers, rows) {
  const csvContent = buildCsvText(headers, rows);
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const objectUrl = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = objectUrl;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
  showEditorialToast(`Downloaded ${filename} (${rows.length} verified rows)`);
  return csvContent;
}

export function formatSourceCitationBlock(datasetTitle, agency, years, style = 'apa') {
  if (style === 'bibtex') {
    const slug = datasetTitle.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    return `@techreport{vietstat_${slug}_2025,\n  title = {${datasetTitle} (${years})},\n  author = {{${agency}}},\n  institution = {VIETSTAT ATLAS Compendium},\n  year = {2025},\n  note = {Verified National & Regional Series}\n}`;
  }
  if (style === 'footnote') {
    return `Source: ${agency} (${years}), "${datasetTitle}." Compiled in VIETSTAT ATLAS Statistical Yearbook (2025/26 Edition).`;
  }
  return `${agency}. (2025). ${datasetTitle} (${years}) [Statistical series]. VIETSTAT ATLAS National Compendium.`;
}

export async function copyCitationToClipboard(text, label = 'Citation') {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
    } else {
      const area = document.createElement('textarea');
      area.value = text;
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }
    showEditorialToast(`Copied ${label} to clipboard`);
    return true;
  } catch {
    showEditorialToast(`${label} ready in preview box`);
    return false;
  }
}
