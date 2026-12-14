import { escape, evidenceImage, exportHtml, filtersFor, reportStatus, resultsMarkup, summaryMarkup, wireFilters } from './report-format.mjs';

const get = id => document.getElementById(id);
const params = new URLSearchParams(location.search);
const runId = params.get('run');
const partial = params.get('partial') === '1';
const { languageKey, normalizeLanguage, translate, translateMarkup } = globalThis.qaRunnerI18n;
const prefs = await chrome.storage.local.get(languageKey).catch(() => ({}));
const language = normalizeLanguage(prefs[languageKey]);
const t = (label, fields) => translate(language, label, fields);
document.documentElement.lang = language;
translateMarkup(document, language);
const tabs = [...document.querySelectorAll('[data-view]')];
const message = get('message');
let report;
let busy = false;
let blocked = true;
let deleted = false;

chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes['run:' + runId]?.oldValue || changes['run:' + runId].newValue) return;
  deleted = true;
  report = undefined;
  message.textContent = t('That saved run is no longer available.');
  for (const view of ['summary', 'results', 'evidence']) get(view).replaceChildren();
  document.querySelector('nav').hidden = document.querySelector('footer').hidden = true;
  get('workbook').textContent = '';
});

async function request(type, fields = {}) {
  const response = await chrome.runtime.sendMessage({ type, runId, partial: type === 'get-report' || partial, ...fields });
  if (!response?.value) throw new Error(response?.error || 'The report is unavailable. Try opening it again.');
  return response.value;
}

function chooseView(id, focus = false) {
  for (const tab of tabs) {
    const active = id === tab.dataset.view;
    tab.setAttribute('aria-pressed', String(active));
    get(tab.dataset.view).hidden = !active;
    if (active && focus) tab.focus();
  }
}

function renderEvidence() {
  if (deleted) return;
  const labels = { pending: 'Needs review', approved: 'Approved', excluded: 'Excluded' };
  const { pending, pendingIds, missing } = reportStatus(report);
  blocked = report.partial || Boolean(pending || missing.length);
  get('pending').textContent = pending ? ` (${pending})` : '';
  get('gate').classList.toggle('warning', blocked);
  get('gate').textContent = [pending && `${pending} screenshot(s) to review`, missing.length && `${missing.length} FAIL case(s) need approved evidence`].filter(Boolean).join(' · ') || 'Ready to export';
  get('review').hidden = !blocked;
  get('export').disabled = blocked || busy;
  get('evidence-list').innerHTML = report.evidence.map((entry, index) => {
    const state = entry.review?.status ?? 'pending';
    return `<figure><figcaption><strong>${escape(entry.caseId)}</strong> · Step ${escape(entry.step)}<br><span class="muted">${labels[state] || labels.pending}</span></figcaption>
      ${evidenceImage(entry)}${report.partial ? '' : `<div class="actions">
      <button type="button" data-image="${index}" data-decision="approved"${state === 'approved' ? ' disabled' : ''}>Approve</button>
      <button type="button" data-image="${index}" data-decision="excluded"${state === 'excluded' ? ' disabled' : ''}>Exclude</button></div>`}</figure>`;
  }).join('') || '<p>No evidence captured.</p>';
  const needsImage = missing.filter(id => !pendingIds.includes(id));
  get('missing').innerHTML = report.partial ? '' : [pendingIds.length ? `<p class="warning">Review screenshots for ${pendingIds.map(escape).join(', ')}.</p>` : '',
    needsImage.length ? `<form class="attachment"><h3>Add evidence for a FAIL case</h3>
      <label>Case<select name="caseId">${needsImage.map(id => `<option>${escape(id)}</option>`).join('')}</select></label>
      <label>Step<input type="number" name="step" min="1" required></label>
      <label>PNG or JPEG, up to 2 MB<input name="image" type="file" accept="image/png,image/jpeg" required></label>
      <button type="submit">Attach for review</button></form>` : ''].join('');
  const form = get('missing').querySelector('form');
  if (form) {
    const updateStep = () => { form.elements.step.max = report.cases.find(item => item.id === form.elements.caseId.value).stepCount; };
    form.elements.caseId.addEventListener('change', updateStep);
    updateStep();
  }
}

async function perform(action) {
  if (busy || deleted) return;
  busy = true;
  message.textContent = '';
  get('export').disabled = true;
  try { await action(); }
  catch (error) { message.textContent = error.message; }
  finally { busy = false; get('export').disabled = blocked; }
}

function readImage(file) {
  if (!file || file.size > 2 * 1024 * 1024 || !['image/png', 'image/jpeg'].includes(file.type)) throw new Error('Choose a PNG or JPEG image under 2 MB.');
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('Could not read the image. Try again.'));
    reader.readAsDataURL(file);
  });
}

for (const tab of tabs) tab.addEventListener('click', () => chooseView(tab.dataset.view));
get('review').addEventListener('click', () => chooseView('evidence', true));
get('evidence-list').addEventListener('click', event => {
  const button = event.target.closest('[data-decision]');
  if (!button) return;
  perform(async () => {
    const { id, captureKey } = report.evidence[Number(button.dataset.image)];
    report = await request('report-review', { id, captureKey, review: button.dataset.decision });
    renderEvidence();
    get('evidence-list').querySelector(`[data-image="${button.dataset.image}"]:enabled`)?.focus();
  });
});
get('missing').addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target;
  perform(async () => {
    const { caseId, step, image } = form.elements;
    report = await request('report-attach', { caseId: caseId.value, step: step.valueAsNumber, image: await readImage(image.files[0]) });
    renderEvidence();
    get('evidence-list').querySelector('figure:last-child [data-decision="approved"]')?.focus();
  });
});
get('export').addEventListener('click', () => perform(async () => {
  const css = await fetch(chrome.runtime.getURL('report.css'));
  if (!css.ok) throw new Error('Could not prepare the report. Try again.');
  let snapshot;
  try { snapshot = await request('export-report'); }
  catch (error) {
    report = await request('get-report');
    renderEvidence();
    throw error;
  }
  const html = exportHtml(snapshot, await css.text());
  if (deleted) return;
  const url = URL.createObjectURL(new Blob([html], { type: 'text/html;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `360-plus-qa-${snapshot.id.replace(/[^a-z0-9-]/gi, '')}.html`;
  document.body.append(link);
  try { link.click(); }
  finally { link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
  message.textContent = 'HTML report prepared for download.';
}));

try {
  report = await request('get-report');
  if (deleted) throw new Error(t('That saved run is no longer available.'));
  get('workbook').textContent = report.workbook;
  get('summary').innerHTML = summaryMarkup(report, true, t);
  get('report-title').textContent = t(report.partial ? 'Results in progress' : 'Test Results');
  const results = get('results');
  results.insertAdjacentHTML('beforeend', summaryMarkup(report, true, t) + filtersFor(t) + resultsMarkup(report, t));
  const filter = wireFilters(results);
  document.querySelector('main').addEventListener('click', event => {
    const button = event.target.closest('[data-filter-status]');
    if (!button) return;
    results.querySelector('[data-query]').value = '';
    const select = results.querySelector('[data-status-filter]');
    select.value = button.closest('#results') && select.value === button.dataset.filterStatus ? '' : button.dataset.filterStatus;
    filter();
    if (!button.closest('#results')) chooseView('results', true);
  });
  renderEvidence();
  document.querySelector('nav').hidden = false;
  document.querySelector('footer').hidden = report.partial;
  message.textContent = '';
  chooseView('results');
} catch (error) { message.textContent = error.message; }
