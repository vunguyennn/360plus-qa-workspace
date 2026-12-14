export const statuses = ['PASS', 'FAIL', 'NOT TESTED'];
export const displayStatus = status => status && (statuses.includes(status) ? status : 'NOT TESTED');

const identity = (label, fields = {}) => label.replace(/\{(\w+)\}/g, (match, key) => fields[key] ?? match);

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
    counts[displayStatus(result.status)]++;
    if (result.status === 'FAIL' && !approvedIds.has(result.caseId)) missing.push(result.caseId);
  }
  return { counts, pending, pendingIds: [...pendingIds], missing };
}

export function summaryMarkup(report, action = false, t = identity) {
  const { counts } = reportStatus(report);
  const contexts = [...new Set(report.results.map(result => [result.environment, result.build && `Build ${result.build}`].filter(Boolean).join(' · ')).filter(Boolean))];
  const total = report.cases.length;
  const saved = report.endedEarly?.saved ?? report.results.length;
  const summary = report.endedEarly
    ? t('{total} total · {saved} saved · {untested} marked Not tested', { total, saved, untested: total - saved })
    : t('{saved} of {total} cases saved', { saved, total });
  return `<div class="section-heading"><h2>${escape(t('Summary'))}</h2><strong>${escape(summary)}</strong></div>
    ${report.endedEarly ? '<p><strong>' + escape(t('Ended early')) + '</strong></p>' : ''}
    <p class="muted">${escape(date(report.startedAt))} → ${escape(date(report.completedAt))}</p>
    <div class="metrics">${statuses.map(status => {
      const content = `<b>${counts[status]}</b><span class="badge" data-status="${status}">${escape(t(status))}</span>`;
      return action ? `<button type="button" data-filter-status="${status}" aria-pressed="false">${content}</button>` : `<div>${content}</div>`;
    }).join('')}</div>
    <h3>${escape(t('Environment and build'))}</h3><p>${contexts.length ? contexts.map(escape).join(' / ') : '—'}</p>`;
}

export function resultsMarkup(report, t = identity) {
  const rows = rowsFor(report).map(item => {
    const fields = [['Priority', item.priority], ['Source sheet', item.sheet], ['Source row', item.row],
      ['Environment', item.environment], ['Project (legacy)', item.project], ['Build', item.build],
      ['Expected Result', item.expected]];
    const details = fields.filter(([, value]) => value !== undefined && value !== null && value !== '');
    const name = '<strong>' + escape(item.id) + '</strong><br>' + escape(item.title);
    const status = displayStatus(item.status);
    const label = status ? '<span class="badge" data-status="' + escape(status) + '">' + escape(t(status)) + '</span>'
      : report.partial ? escape(t('Pending')) : '—';
    const contents = details.length ? '<details><summary>' + name + '</summary><dl>' +
      details.map(([key, value]) => '<dt>' + escape(t(key)) + '</dt><dd>' + escape(value) + '</dd>').join('') + '</dl></details>' : name;
    const reason = item.endedEarly ? t('Run ended early') : item.reason;
    const observation = item.actual || reason || '—';
    const stop = item.stoppedAtStep && t('Stopped at step {step}/{total}', { step: item.stoppedAtStep, total: item.stepCount ?? item.steps?.length });
    const draft = report.draft;
    const notes = stop && draft && [!draft.actualFromExpected && draft.actual?.trim(), draft.reason?.trim()].filter(Boolean);
    const stopped = stop ? '<div class="observation muted">' + escape(stop) + '</div>' : '';
    const draftNotes = notes?.length ? '<div class="observation muted">' + escape(t('Draft') + ' · ' + notes.join('\n')) + '</div>' : '';
    const bug = item.bugId ? '<small>' + escape(t('Bug {id}', { id: item.bugId })) + '</small>' : '';
    return '<tr data-result-status="' + escape(status) + '" data-result-search="' +
      escape([item.id, item.title, item.actual, reason, item.bugId].filter(Boolean).join(' ').toLowerCase()) +
      '"><td>' + contents + '</td><td>' + label + '</td><td><div class="observation">' + escape(observation) + '</div>' + stopped + draftNotes + bug + '</td></tr>';
  });
  return '<div class="table-wrap" tabindex="0" role="region" aria-label="' + escape(t('Test Results')) +
    '"><table><thead><tr><th scope="col">' + escape(t('Test case')) + '</th><th scope="col">' + escape(t('Status')) +
    '</th><th scope="col">' + escape(t('Actual result or reason')) + '</th></tr></thead><tbody>' + rows.join('') +
    '<tr data-empty hidden><td colspan="3">' + escape(t('No cases match this filter.')) + '</td></tr></tbody></table></div>';
}

export function filtersFor(t = identity) {
  return '<div class="filters"><label>' + escape(t('Find a case')) + '<input type="search" data-query placeholder="' +
    escape(t('Case ID, title or observation')) + '"></label><label>' + escape(t('Status')) + '<select data-status-filter>' +
    '<option value="">' + escape(t('All statuses')) + '</option>' +
    statuses.map(status => '<option value="' + status + '">' + escape(t(status)) + '</option>').join('') +
    '</select></label><p class="muted" data-count data-template="' + escape(t('{shown}/{total} cases shown')) + '" aria-live="polite"></p></div>';
}
export const filtersMarkup = filtersFor();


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
    const shown = rows.filter(row => !row.hidden).length;
    const count = container.querySelector('[data-count]');
    count.textContent = count.dataset.template.replace('{shown}', shown).replace('{total}', rows.length);
    const empty = container.querySelector('[data-empty]');
    if (empty) empty.hidden = Boolean(shown);
    for (const button of container.querySelectorAll('[data-filter-status]')) {
      button.setAttribute('aria-pressed', String(button.dataset.filterStatus === filter.value));
    }
  };
  query.addEventListener('input', update);
  filter.addEventListener('change', update);
  update();
  return update;
}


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
