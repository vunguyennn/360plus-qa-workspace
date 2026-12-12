import { readWorkbook } from './workbook.mjs';

const get = id => document.getElementById(id);
const { languageKey, normalizeLanguage, translate, translateMarkup, errorText } = globalThis.qaRunnerI18n;
let language = 'en';
const t = (message, fields) => translate(language, message, fields);
const selected = new Set();
const priorityFilters = new Set();
const priorityInputs = ['critical', 'high', 'medium', 'low'].map(level => [level, get(`priority-${level}`)]);
const priorityMenu = get('priority-menu');
const evidenceLabels = new WeakMap();
const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
let cases = [];
let workbook = '';
let run;
let previous = [];
let commands = [];
let statusText = () => '';
let runLoaded = false;
let loading = false;
let switching = false;
let importing = false;
let guidance;
let workbookGuidance;
let guidanceCoverage;
const activeCase = () => run?.cases[run.index];
const recoverable = () => previous.find(item => item.activeCaseId);

function showStatus(message, fields) {
  statusText = () => message ? t(message, fields) : '';
  get('message').textContent = statusText();
}

function showError(error) {
  statusText = () => errorText(language, error.message ?? error);
  get('message').textContent = statusText();
}

async function request(type, fields = {}) {
  const result = await chrome.runtime.sendMessage({ type, tabId: tab?.id, ...fields });
  if (result?.error) throw new Error(result.error);
  return result.value;
}

const priorityOf = item => (item.priority ?? '').trim().toLowerCase();

function visibleCases() {
  const query = get('filter').value.trim().toLowerCase();
  return cases.filter(item => (!priorityFilters.size || priorityFilters.has(priorityOf(item))) &&
    `${item.id} ${item.title} ${item.sheet} ${item.priority ?? ''}`.toLowerCase().includes(query));
}

function showSelection() {
  const rows = visibleCases().map(item => {
    const label = document.createElement('label');
    label.className = 'case';
    const check = document.createElement('input');
    check.type = 'checkbox';
    check.checked = selected.has(item.id);
    check.addEventListener('change', () => {
      if (check.checked) selected.add(item.id);
      else selected.delete(item.id);
      updateStart();
    });
    const content = document.createElement('span');
    const title = document.createElement('span');
    title.className = 'case-title';
    title.textContent = item.title;
    const metadata = document.createElement('span');
    metadata.className = 'case-meta';
    const id = document.createElement('small');
    id.textContent = item.id;
    metadata.append(id);
    if (item.priority?.trim()) {
      const priority = document.createElement('small');
      priority.className = 'case-priority';
      priority.dataset.level = priorityOf(item);
      priority.textContent = item.priority.trim();
      metadata.append(priority);
    }
    content.append(title, metadata);
    const configured = caseWithGuidance(item);
    const guided = (item.steps ?? []).flatMap((_, index) =>
      globalThis.qaRunnerGuidedSteps.forStep(configured, index) ? [index + 1] : []);
    if (guided.length) {
      const preview = document.createElement('small');
      preview.className = 'muted';
      preview.textContent = `${t('Guided Steps')}: ${guided.join(', ')}`;
      content.append(preview);
    }
    label.title = `${item.sheet} · ${t('Row {row}', { row: item.row })}`;
    label.append(check, content);
    return label;
  });
  get('cases').replaceChildren(...rows);
  if (cases.length && !rows.length) get('cases').textContent = t('No cases match this filter.');
  updateStart();
}

function updateStart() {
  const button = get('start');
  const count = selected.size;
  const active = activeCase();
  button.disabled = !count || !runLoaded || loading || switching;
  get('selection-footer').hidden = !cases.length;
  const action = active ? 'Pause current & start' : 'Start';
  button.textContent = count ? t(`${action} {count} ${count === 1 ? 'case' : 'cases'}`, { count }) : t('Start selected cases');
  get('active-notice').hidden = !active;
  get('choose').disabled = loading || switching;
  get('choose').textContent = t(cases.length ? 'Change workbook' : 'Choose workbook');
  get('import-title').textContent = t(cases.length ? 'Choose test cases' : 'Import workbook');
  get('filter-row').hidden = !cases.length;
  get('workbook-detail').hidden = !cases.length;
  get('workbook-name').textContent = workbook;
  get('workbook-count').textContent = t(cases.length === 1 ? '{count} case' : '{count} cases', { count: cases.length });
  get('priority-caption').textContent = priorityFilters.size ? t('Priority · {count}', { count: priorityFilters.size }) : t('Priority');
  get('clear-priority').disabled = !priorityFilters.size;
  const shown = visibleCases();
  const selectedShown = shown.filter(item => selected.has(item.id)).length;
  const hidden = count - selectedShown;
  get('selection-actions').hidden = !cases.length;
  get('select-visible').disabled = !shown.length;
  get('select-visible').checked = shown.length > 0 && shown.length === selectedShown;
  get('select-visible').indeterminate = selectedShown > 0 && selectedShown < shown.length;
  get('clear-selection').disabled = !count;
  get('selection-count').textContent = hidden ? t('{count} selected · {hidden} outside filters', { count, hidden }) : t('{count} selected', { count });
  showGuidance();
}

function showGuidance() {
  get('guidance-import').hidden = !cases.length;
  get('choose-guidance').disabled = loading || switching;
  get('clear-guidance').hidden = !guidance;
  get('clear-guidance').disabled = loading || switching;
  const issues = get('guidance-issues');
  get('guidance-coverage').hidden = !guidanceCoverage;
  get('guidance-coverage').textContent = guidanceCoverage
    ? t('{guided} of {total} workbook steps have click guidance', guidanceCoverage) : '';
  const sources = [workbookGuidance, guidance].filter(Boolean);
  get('guidance-status').textContent = sources.map(source => {
    const count = [...source.guidance.values()].reduce((sum, item) => sum + Object.keys(item).length, 0);
    return `${source.name} · ${t('{count} guidance step(s) matched', { count })}`;
  }).join(' | ');
  const entries = sources.flatMap(source => source.issues.map(issue => ({ ...issue, name: source.name })));
  issues.hidden = !entries.length;
  issues.replaceChildren(...entries.slice(0, 8).map(({ row, issue, name }) => {
    const line = document.createElement('li');
    line.textContent = `${name} · ${t('Entry {row}: {issue}', { row, issue: t(issue) })}`;
    return line;
  }));
  if (entries.length > 8) {
    const line = document.createElement('li');
    line.textContent = t('{count} more entries ignored', { count: entries.length - 8 });
    issues.append(line);
  }
}

function caseWithGuidance(item) {
  const embedded = workbookGuidance?.guidance.get(item.id);
  const overrides = guidance?.guidance.get(item.id);
  return embedded || overrides ? { ...item, guidance: { ...embedded, ...overrides } } : item;
}

function countGuidance() {
  const { forStep } = globalThis.qaRunnerGuidedSteps;
  let total = 0;
  let guided = 0;
  for (const item of cases) {
    const configured = caseWithGuidance(item);
    total += item.steps?.length ?? 0;
    guided += item.steps?.filter((_, index) => forStep(configured, index)).length ?? 0;
  }
  guidanceCoverage = total ? { guided, total } : undefined;
}

function savedCount(saved, total) {
  return t('{saved} of {total} cases saved', { saved, total });
}

function showHome() {
  const active = activeCase();
  const restore = !active && recoverable();
  get('home').hidden = !runLoaded || importing;
  get('import').hidden = !runLoaded || !importing;
  get('runner-footer').hidden = importing;
  get('active-label').hidden = !active && !restore;
  get('active-label').textContent = t(active ? 'Active run' : 'Saved run');
  get('home-title').textContent = active ? active.title || active.id : restore ? restore.activeCaseTitle || restore.activeCaseId : t(run ? 'Start a run' : 'Start your first run');
  get('home-detail').textContent = active ? active.id : restore ? [restore.activeCaseId, restore.workbook].filter(Boolean).join(' · ') : t('Import an Excel workbook and choose which test cases to run.');
  get('home-progress').hidden = !active && !restore;
  if (active || restore) {
    const total = active ? run.cases.length : restore.total;
    const saved = active ? run.results.length : restore.saved;
    get('run-progress').max = total;
    get('run-progress').value = saved;
    get('saved-count').textContent = savedCount(saved, total);
  }
  const continueButton = get('continue');
  get('open-report').hidden = !run || Boolean(active);
  continueButton.hidden = !active && !restore;
  continueButton.disabled = switching;
  const open = get('open-import');
  open.textContent = t(active || restore ? 'Start a new run' : 'Import workbook');
  open.classList.toggle('primary', !active && !restore);
  open.classList.toggle('text-button', Boolean(active || restore));
  open.disabled = loading || switching;
}

function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function updateExport() {
  const pending = run?.evidence.filter(entry => !['approved', 'excluded'].includes(entry.review?.status)).length ?? 0;
  get('export').disabled = !run || pending > 0;
  get('export-note').textContent = pending ? t(`Review or exclude {count} ${pending === 1 ? 'screenshot' : 'screenshots'} before export.`, { count: pending }) : '';
  get('evidence-count').hidden = !pending;
  get('evidence-count').textContent = t('{count} to review', { count: pending });
}

function evidenceReview(entry, details = document.createElement('details'), standalone = false) {
  const summary = document.createElement('summary');
  const title = () => standalone ? t('Standalone capture') : entry.id;
  const describe = () => {
    const status = { approved: 'Approved', excluded: 'Excluded' }[entry.review?.status] ?? 'Needs review';
    summary.textContent = `${title()} · ${t(entry.fullscreen ? 'Fullscreen' : 'Viewport')} · ${t(status)}`;
    const image = details.querySelector('img');
    if (image) image.alt = t('Evidence preview for {title}', { title: title() });
  };
  const fields = { id: entry.id, standalone, captureKey: entry.captureId ?? entry.at };
  let loading = false;
  details.dataset.evidencePreview = '';
  evidenceLabels.set(details, describe);
  describe();
  details.append(summary);
  details.addEventListener('toggle', async () => {
    if (!details.open || loading || details.childElementCount > 1) return;
    loading = true;
    try {
      const stored = standalone ? await request('get-capture-check') : await request('get-evidence', { id: entry.id });
      if (!stored || (stored.captureId ?? stored.at) !== fields.captureKey) throw new Error('Screenshot changed. Reopen the popup.');
      const image = document.createElement('img');
      const guidance = document.createElement('p');
      guidance.dataset.i18n = 'Check the image for credentials, tokens or personal data. Exclude it if it should not leave this profile.';
      const actions = document.createElement('div');
      actions.className = 'review-actions';
      const makeButton = label => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.i18n = label;
        return button;
      };
      const approve = makeButton('Approve for export');
      const exclude = makeButton('Exclude from export');
      const save = makeButton('Save screenshot');
      let loaded = false;
      const refresh = () => {
        approve.disabled = !loaded || entry.review?.status === 'approved';
        exclude.disabled = entry.review?.status === 'excluded';
        save.disabled = !loaded || entry.review?.status !== 'approved';
        describe();
      };
      async function review(decision) {
        approve.disabled = exclude.disabled = save.disabled = true;
        try {
          entry.review = await request('review-evidence', { ...fields, review: decision });
          updateExport();
          showStatus(decision === 'approved' ? 'Screenshot approved for export.' : 'Screenshot excluded from export.');
        } catch (error) { showError(error); }
        finally { refresh(); }
      }
      approve.addEventListener('click', () => review('approved'));
      exclude.addEventListener('click', () => review('excluded'));
      save.addEventListener('click', async () => {
        try {
          const imageData = await request('export-evidence', fields);
          const link = document.createElement('a');
          link.href = imageData;
          link.download = `${standalone ? '360-plus-capture-check' : entry.id}.jpg`;
          link.click();
        } catch (error) { showError(error); }
      });
      image.addEventListener('load', () => { loaded = true; refresh(); });
      image.addEventListener('error', () => showStatus('The screenshot preview could not be loaded. Exclude it or capture again.'));
      actions.append(approve, exclude, save);
      details.append(image, guidance, actions);
      translateMarkup(details, language);
      refresh();
      image.src = stored.image;
    } catch (error) { showError(error); }
    finally { loading = false; }
  });
  return details;
}

function showResults() {
  const records = (run?.results ?? []).map(result => {
    const line = document.createElement('p');
    line.className = 'result';
    const context = result.environment ? t('Environment: {environment}', { environment: result.environment }) : result.project && t('Project: {project}', { project: result.project });
    line.textContent = [result.caseId, t(result.status), context,
      result.build && t('Build: {build}', { build: result.build }), result.actual, result.reason,
      result.bugId && t('Bug {id}', { id: result.bugId })].filter(Boolean).join(' · ');
    return line;
  });
  get('results').replaceChildren(...records);
  if (!records.length) get('results').textContent = t('No results saved.');
}

function showRun() {
  get('current').hidden = !run;
  get('evidence').hidden = !run && get('capture-check').hidden;
  const evidence = (run?.evidence ?? []).map(entry => evidenceReview(entry));
  get('evidence-items').replaceChildren(...evidence);
  if (run && !evidence.length) get('evidence-items').textContent = t('No screenshots captured.');
  showHome();
  showResults();
  updateExport();
  updateStart();
}

function showPreviousRuns() {
  const rows = previous.map(item => {
    const row = document.createElement('div');
    row.className = 'result history-run';
    const description = document.createElement('span');
    description.textContent = `${item.workbook || t('Workbook')} · ${savedCount(item.saved, item.total)} · ${item.activeCaseId ? t('Paused at {id}', { id: item.activeCaseId }) : t('Completed')}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = switching;
    button.textContent = activeCase() ? t(item.activeCaseId ? 'Pause current & resume' : 'Pause current & open results') : t(item.activeCaseId ? 'Resume' : 'Open results');
    button.addEventListener('click', () => changeRun('resume-run', { id: item.id }));
    row.append(description, button);
    if (!item.activeCaseId) {
      const report = document.createElement('button');
      report.type = 'button';
      report.textContent = t('View report');
      report.addEventListener('click', () => openReport(item.id));
      row.append(report);
    }
    return row;
  });
  get('history-runs').replaceChildren(...rows);
  get('history').hidden = !rows.length;
}

async function changeRun(type, fields) {
  if (switching || !runLoaded) return;
  switching = true;
  updateStart();
  showHome();
  showPreviousRuns();
  try {
    run = await request(type, { expectedRunId: run?.id ?? null, pause: Boolean(activeCase()), ...fields });
    importing = false;
    if (type === 'start') {
      cases = [];
      workbook = '';
      guidance = undefined;
      workbookGuidance = undefined;
      guidanceCoverage = undefined;
      selected.clear();
      get('filter').value = '';
      resetPriorityFilters();
      showSelection();
      showStatus('Started {count} case(s). Return to the QA tab.', { count: run.cases.length });
    } else if (activeCase()) showStatus('Resumed {id}.', { id: activeCase().id });
    else showStatus('Opened saved results for {workbook}.', { workbook: run.workbook });
    showRun();
    previous = await request('get-previous-runs');
  } catch (error) { showError(error); }
  finally {
    switching = false;
    updateStart();
    showHome();
    showPreviousRuns();
  }
}

async function openReport(runId) {
  try { await request('open-report', { runId }); }
  catch (error) { showError(error); }
}

get('open-report').addEventListener('click', () => openReport(run?.id));
get('continue').addEventListener('click', async () => {
  if (switching || (!activeCase() && !recoverable())) return;
  switching = true;
  showHome();
  showStatus('');
  try {
    if (!activeCase()) {
      run = await request('resume-run', { id: recoverable().id, expectedRunId: run?.id ?? null });
      previous = previous.filter(item => item.id !== run.id);
      showRun();
      showPreviousRuns();
    }
    const response = await chrome.tabs.sendMessage(tab.id, {
      type: 'continue-current-case', runId: run.id, caseId: activeCase().id
    }, { frameId: 0 }).catch(() => { throw new Error('Reload the QA tab and try again.'); });
    if (!response?.ok) throw new Error(response?.error || 'Reload the QA tab and try again.');
    window.close();
  } catch (error) { showError(error); }
  finally { switching = false; showHome(); }
});
get('open-import').addEventListener('click', () => get('workbook').click());
get('choose').addEventListener('click', () => get('workbook').click());
get('workbook').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  importing = true;
  selected.clear();
  cases = [];
  workbook = '';
  guidance = undefined;
  workbookGuidance = undefined;
  guidanceCoverage = undefined;
  get('filter').value = '';
  resetPriorityFilters();
  loading = true;
  get('workbook').disabled = true;
  showHome();
  showSelection();
  showStatus('Reading workbook…');
  try {
    const imported = await readWorkbook(await file.arrayBuffer());
    cases = imported.cases;
    workbook = file.name;
    if (imported.guidanceRows?.length) {
      const parsed = globalThis.qaRunnerGuidedSteps.matchEntries(imported.guidanceRows, cases);
      workbookGuidance = { ...parsed, name: t('Guided Steps sheet') };
    }
    countGuidance();
    showStatus(imported.malformed.length ? 'Incomplete rows skipped: {ids}' : '', { ids: imported.malformed.join(', ') });
    showSelection();
    if (importing) get('filter').focus();
  } catch (error) { showError(error); }
  finally {
    loading = false;
    get('workbook').disabled = false;
    get('workbook').value = '';
    showHome();
    updateStart();
  }
});
get('filter').addEventListener('input', showSelection);
function resetPriorityFilters() {
  priorityFilters.clear();
  for (const [, input] of priorityInputs) input.checked = false;
  priorityMenu.open = false;
}
for (const [level, input] of priorityInputs) {
  input.addEventListener('change', () => {
    if (input.checked) priorityFilters.add(level);
    else priorityFilters.delete(level);
    showSelection();
  });
}
get('clear-priority').addEventListener('click', () => {
  resetPriorityFilters();
  showSelection();
  get('priority-caption').parentElement.focus();
});
priorityMenu.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || !priorityMenu.open) return;
  event.preventDefault();
  event.stopPropagation();
  priorityMenu.open = false;
  get('priority-caption').parentElement.focus();
});
document.addEventListener('click', event => {
  if (priorityMenu.open && !priorityMenu.contains(event.target)) priorityMenu.open = false;
});
get('select-visible').addEventListener('change', event => {
  for (const item of visibleCases()) {
    if (event.target.checked) selected.add(item.id);
    else selected.delete(item.id);
  }
  showSelection();
});
get('clear-selection').addEventListener('click', () => { selected.clear(); showSelection(); });
get('choose-guidance').addEventListener('click', () => get('guidance-file').click());
get('clear-guidance').addEventListener('click', () => {
  guidance = undefined;
  countGuidance();
  showSelection();
  get('choose-guidance').focus();
});
get('guidance-file').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file || loading || switching) return;
  loading = true;
  updateStart();
  showStatus('');
  try {
    if (file.size > 256 * 1024) throw new Error('Guidance files must be 256 KB or smaller.');
    const parsed = globalThis.qaRunnerGuidedSteps.readConfig(await file.text(), cases);
    guidance = { ...parsed, name: file.name };
    countGuidance();
  } catch (error) { showStatus(error.message); }
  finally {
    get('guidance-file').value = '';
    loading = false;
    showSelection();
  }
});
get('start').addEventListener('click', () => changeRun('start', {
  workbook,
  cases: cases.filter(item => selected.has(item.id)).map(caseWithGuidance)
}));
get('export').addEventListener('click', async () => {
  try {
    const reviewedRun = await request('export-run');
    download(new Blob([JSON.stringify(reviewedRun, null, 2)], { type: 'application/json' }), `360-plus-qa-${reviewedRun.id}.json`);
  } catch (error) { showError(error); }
});
function showShortcuts() {
  const labels = {
    'capture-evidence': 'Capture evidence for the current case',
    'draft-pass': 'Mark the current case PASS as a draft',
    'draft-fail': 'Mark the current case FAIL as a draft'
  };
  get('shortcuts').replaceChildren(...commands.filter(command => labels[command.name]).map(command => {
    const item = document.createElement('li');
    item.textContent = `${command.shortcut || t('Unassigned')} · ${t(labels[command.name])}`;
    return item;
  }));
}
function applyLanguage(value) {
  language = normalizeLanguage(value);
  document.documentElement.lang = language;
  get('language').value = language;
  translateMarkup(document, language);
  showHome();
  showSelection();
  showResults();
  showPreviousRuns();
  showShortcuts();
  updateExport();
  if (run && !run.evidence.length) get('evidence-items').textContent = t('No screenshots captured.');
  for (const node of document.querySelectorAll('[data-evidence-preview]')) evidenceLabels.get(node)?.();
  get('message').textContent = statusText();
}
const languageSelect = get('language');
let preferenceChanged = false;
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local' || !changes[languageKey]) return;
  preferenceChanged = true;
  applyLanguage(changes[languageKey].newValue);
});
languageSelect.addEventListener('change', async () => {
  const next = languageSelect.value;
  languageSelect.disabled = true;
  try {
    await chrome.storage.local.set({ [languageKey]: next });
    if (language !== next) applyLanguage(next);
  } catch {
    languageSelect.value = language;
    showStatus('Could not save the language preference. Try again.');
  } finally { languageSelect.disabled = false; }
});
showStatus('Loading QA Runner…');
const preference = await chrome.storage.local.get(languageKey).catch(() => ({}));
if (!preferenceChanged) applyLanguage(preference[languageKey]);
languageSelect.disabled = false;
commands = await chrome.commands.getAll().catch(() => []);
showShortcuts();
try {
  const [currentRun, check, history] = await Promise.all([request('get-run'), request('get-capture-check'), request('get-previous-runs')]);
  run = currentRun;
  previous = history;
  runLoaded = true;
  if (check) {
    const details = get('capture-check');
    details.hidden = false;
    evidenceReview(check, details, true);
  }
  showRun();
  showPreviousRuns();
  showStatus('');
}
catch (error) { showError(error); }
