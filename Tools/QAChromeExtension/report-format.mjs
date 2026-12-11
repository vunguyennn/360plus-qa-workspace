export const statuses = ['PASS', 'FAIL', 'NOT TESTED', 'BLOCKED', 'SKIPPED_ACTIVE_BUG', 'NEEDS CLARIFICATION'];

const escapes = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const escape = value => String(value ?? '').replace(/[&<>"']/g, character => escapes[character]);
export const imageSource = value => /^data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/]+={0,2}$/.test(value ?? '') ? value : '';
const date = value => value ? value.replace('T', ' ').replace(/\.\d+Z$/, ' UTC') : '—';

export function rowsFor(report) {
  const results = new Map(report.results.map(result => [result.caseId, result]));
  return report.cases.map(item => ({ ...item, ...results.get(item.id) }));
}

export function reportStatus(report) {
  const counts = Object.fromEntries(statuses.map(status => [status, 0]));
  const pendingIds = new Set();
  const approvedIds = new Set();
  let pending = 0;
  for (const entry of report.evidence) {
    if (entry.review?.status === 'approved' && imageSource(entry.image)) approvedIds.add(entry.caseId);
    if (!['approved', 'excluded'].includes(entry.review?.status)) {
      pendingIds.add(entry.caseId);
      pending++;
    }
  }
  const missing = [];
  for (const result of report.results) {
    counts[result.status]++;
    if (result.status === 'FAIL' && !approvedIds.has(result.caseId)) missing.push(result.caseId);
  }
  return { counts, pending, pendingIds: [...pendingIds], missing };
}

export function summaryMarkup(report, action = false) {
  const { counts } = reportStatus(report);
  const contexts = [...new Set(report.results.map(result => [result.environment, result.build && `Build ${result.build}`].filter(Boolean).join(' · ')).filter(Boolean))];
  return `<div class="section-heading"><h2>Summary</h2><strong>${report.results.length}/${report.cases.length} cases saved</strong></div>
    <p class="muted">${escape(date(report.startedAt))} → ${escape(date(report.completedAt))}</p>
    <div class="metrics">${statuses.map(status => {
      const content = `<b>${counts[status]}</b><span class="badge" data-status="${status}">${status}</span>`;
      return action ? `<button type="button" data-filter-status="${status}">${content}</button>` : `<div>${content}</div>`;
    }).join('')}</div>
    <h3>Environment and build</h3><p>${contexts.length ? contexts.map(escape).join(' / ') : '—'}</p>`;
}

export function resultsMarkup(report) {
  return rowsFor(report).map(item => {
    const fields = [['Case ID', item.id], ['Priority', item.priority], ['Source sheet', item.sheet], ['Source row', item.row],
      ['Environment', item.environment], ['Project (legacy)', item.project], ['Build', item.build],
      ['Expected Result', item.expected], ['Actual Result', item.actual], ['Reason', item.reason], ['Active Bug ID', item.bugId]];
    return `<details class="result" data-result-status="${escape(item.status)}" data-result-search="${escape(`${item.id} ${item.title ?? ''}`.toLowerCase())}">
      <summary><span class="badge" data-status="${escape(item.status)}">${escape(item.status)}</span> <strong>${escape(item.id)}</strong> ${escape(item.title)}</summary>
      <dl>${fields.filter(([, value]) => value !== undefined && value !== null && value !== '').map(([label, value]) => `<dt>${label}</dt><dd>${escape(value)}</dd>`).join('')}</dl></details>`;
  }).join('');
}

export function evidenceImage(entry) {
  const image = imageSource(entry.image);
  return image ? `<img loading="lazy" src="${image}" alt="${escape(entry.caseId)} · Step ${escape(entry.step)}">` : '<p>Image unavailable.</p>';
}

export function wireFilters(container) {
  const query = container.querySelector('[data-query]');
  const filter = container.querySelector('[data-status-filter]');
  const rows = [...container.querySelectorAll('[data-result-status]')];
  const update = () => {
    const text = query.value.trim().toLowerCase();
    for (const row of rows) row.hidden = Boolean((filter.value && row.dataset.resultStatus !== filter.value) || !row.dataset.resultSearch.includes(text));
    container.querySelector('[data-count]').textContent = `${rows.filter(row => !row.hidden).length}/${rows.length} cases`;
  };
  query.addEventListener('input', update);
  filter.addEventListener('change', update);
  update();
  return update;
}

export const filtersMarkup = `<div class="filters"><label>Find a case<input type="search" data-query placeholder="Case ID or title"></label>
  <label>Status<select data-status-filter><option value="">All statuses</option>${statuses.map(status => `<option>${status}</option>`).join('')}</select></label></div><p class="muted" data-count aria-live="polite"></p>`;

export function exportHtml(report, css) {
  const evidence = report.evidence.filter(entry => entry.review?.status === 'approved' && imageSource(entry.image));
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>QA Runner Report · ${escape(report.workbook)}</title><style>${css}</style></head><body>
<main><header><h1>QA Runner Report</h1><p class="muted">${escape(report.workbook)}</p><nav aria-label="Report sections"><a href="#summary">Summary</a><a href="#results">Test Results</a><a href="#evidence">Evidence</a></nav></header>
<section id="summary">${summaryMarkup(report)}</section>
<section id="results"><h2>Test Results</h2>${filtersMarkup}${resultsMarkup(report)}</section>
<section id="evidence"><h2>Evidence</h2><div class="evidence-grid">${evidence.map(entry => `<figure><figcaption>${escape(entry.caseId)} · Step ${escape(entry.step)}<br><span class="muted">${escape(date(entry.at))}</span></figcaption>${evidenceImage(entry)}</figure>`).join('') || '<p>No approved evidence.</p>'}</div></section>
</main><script>(${wireFilters.toString()})(document.getElementById('results'));</script></body></html>`;
}
