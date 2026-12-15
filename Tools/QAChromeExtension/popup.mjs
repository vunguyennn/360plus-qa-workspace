import { displayStatus, exportHtml, filtersFor, resultsMarkup, summaryMarkup, wireFilters } from './report-format.mjs';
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
let workbookId;
let library = [];
let page = 'home';
let deleteTarget;
const onQaSite = !tab?.url || tab.url.startsWith('https://qaweb360plus.360awareqa.com/');
let runnerHidden;
const runnerToggle = get('toggle-runner');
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
const completedRun = () => Boolean(run?.cases.length && run.index === run.cases.length && run.results.length === run.cases.length);
const recoverable = () => completedRun() ? undefined : previous.find(item => item.activeCaseId);
const canResumeEarly = item => item?.endedEarly && item.saved < item.total;
const earlyRun = () => {
  if (run?.endedEarly) return { id: run.id, workbook: run.workbook, total: run.cases.length, saved: run.endedEarly.saved, endedEarly: true };
  if (!run && !recoverable()) return previous.find(canResumeEarly);
};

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
  button.disabled = !count || !runLoaded || !onQaSite || loading || switching;
  get('selection-footer').hidden = !cases.length;
  const action = active ? 'Pause current & start' : 'Start';
  button.textContent = count ? t(`${action} {count} ${count === 1 ? 'case' : 'cases'}`, { count }) : t('Start selected cases');
  get('active-notice').hidden = !active;
  get('choose').disabled = loading || switching;
  get('choose').textContent = t('Change workbook');
  get('library-import').disabled = loading || switching;
  get('site-required').hidden = onQaSite;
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
  return embedded || overrides ? { ...item, guidance: { ...item.guidance, ...embedded, ...overrides } } : item;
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
  const complete = completedRun();
  const restore = !active && recoverable();
  const early = earlyRun();
  if (!run && page === 'results') page = 'home';
  for (const [tab, panel] of [['home', 'home'], ['library', 'library'], ['results', 'run-results']]) {
    const shown = runLoaded && !importing && page === tab;
    get(panel).hidden = !shown;
    get('show-' + tab).setAttribute('aria-pressed', String(shown));
  }
  get('show-results').disabled = !run;
  get('import').hidden = !runLoaded || !importing;
  get('runner-footer').hidden = importing || page === 'library';
  get('active-label').hidden = !active && !restore;
  get('active-label').textContent = t(active ? 'In progress' : 'Saved run');
  get('home-title').textContent = early ? t('Ended early') : complete ? t('Run complete') : active ? active.title || active.id : restore ? restore.activeCaseTitle || restore.activeCaseId : t('From workbook to test run');
  get('home-detail').textContent = early ? early.workbook : complete ? run.workbook : active ? active.id : restore ? [restore.activeCaseId, restore.workbook].filter(Boolean).join(' · ') : t('Import an Excel workbook or choose a saved one. Select your test cases, then run them on the 360 Plus site.');
  get('home-progress').hidden = !active && !restore && !complete && !early;
  if (active || restore || complete || early) {
    const total = early?.total ?? (active || complete ? run.cases.length : restore.total);
    const saved = early?.saved ?? (active || complete ? run.results.length : restore.saved);
    get('run-progress').max = total;
    get('run-progress').value = saved;
    get('saved-count').textContent = early
      ? t('{total} total · {saved} saved · {untested} marked Not tested', { total, saved, untested: total - saved })
      : active || restore ? t('{total} total · {saved} saved · {remaining} remaining', { total, saved, remaining: total - saved }) : savedCount(saved, total);
  }
  const continueButton = get('continue');
  get('open-report').hidden = !early && !run?.results.length;
  continueButton.hidden = !active && !restore;
  continueButton.disabled = switching || !onQaSite;
  continueButton.textContent = t('Open on 360 Plus');
  get('resume-early').hidden = !canResumeEarly(early);
  get('resume-early').disabled = switching || loading;
  const open = get('open-import');
  open.textContent = t('Import workbook');
  open.classList.toggle('primary', !active && !restore && !early);
  open.classList.toggle('text-button', Boolean(active || restore || early));
  open.disabled = loading || switching;
  get('home-site').hidden = !active && !restore;
  get('home-site').textContent = t('Run steps and save results on the 360 Plus site.');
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
    line.textContent = [result.caseId, t(displayStatus(result.status)), context,
      result.build && t('Build: {build}', { build: result.build }), result.actual, result.endedEarly ? t('Run ended early') : result.reason,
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
  renderRunResults();
  updateExport();
  updateStart();
}

function renderRunResults() {
  if (!run || page !== 'results') return;
  const complete = completedRun();
  const report = { ...run, partial: !complete, completedAt: run.endedEarly?.at ?? (complete ? run.results.at(-1)?.at : undefined) };
  get('run-results-title').textContent = t(complete ? 'Test Results' : 'Results in progress');
  get('run-results-workbook').textContent = run.workbook;
  get('inline-download').disabled = !complete;
  get('inline-download-note').hidden = complete;
  const body = get('run-results-body');
  body.innerHTML = summaryMarkup(report, true, t) + filtersFor(t) + resultsMarkup(report, t);
  const update = wireFilters(body);
  body.onclick = event => {
    const metric = event.target.closest('[data-filter-status]');
    if (!metric) return;
    const select = body.querySelector('[data-status-filter]');
    select.value = select.value === metric.dataset.filterStatus ? '' : metric.dataset.filterStatus;
    update();
  };
}

function choosePage(next) {
  if (next === 'results' && !run) return;
  page = next;
  importing = false;
  showHome();
  renderRunResults();
  if (page === 'results') get('run-results-title').focus();
  if (page === 'library') {
    showLibrary();
    get('library-title').focus();
    refreshLibrary().catch(showError);
  }
}

function actionButton(label, action, className = '') {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = className;
  button.textContent = t(label);
  button.disabled = switching || loading;
  button.addEventListener('click', action);
  return button;
}

function showLibrary() {
  const query = get('library-search').value.trim().toLocaleLowerCase();
  const books = library.filter(book => (book.name ?? '').toLocaleLowerCase().includes(query));
  get('library-empty').hidden = Boolean(books.length);
  get('library-empty').textContent = t(library.length ? 'No workbooks match this search.' : 'No workbooks yet. Import an Excel workbook to get started.');
  get('library-books').replaceChildren(...books.map(book => {
    const card = document.createElement('article');
    card.className = 'book';
    const title = document.createElement('h3');
    title.textContent = book.name || t('Workbook');
    const details = document.createElement('p');
    details.className = 'muted';
    details.textContent = book.importedAt ? t('{count} cases', { count: book.count }) : t('Recovered from saved runs');
    const actions = document.createElement('div');
    actions.className = 'review-actions';
    actions.append(actionButton('Choose test cases', () => selectWorkbook(book.id), 'primary'),
      actionButton('Delete workbook', () => confirmDeletion(book), 'danger'));
    card.append(title, details, actions);
    if (book.runs.length) {
      const history = document.createElement('details');
      const summary = document.createElement('summary');
      summary.textContent = t('Run history ({count})', { count: book.runs.length });
      history.append(summary);
      for (const item of book.runs) {
        const row = document.createElement('div');
        row.className = 'history-run result';
        const description = document.createElement('p');
        const state = item.activeCaseId ? 'In progress' : item.endedEarly ? 'Ended early' : 'Completed';
        description.textContent = [savedCount(item.saved, item.total), t(state), item.activeCaseId].filter(Boolean).join(' · ');
        const runActions = document.createElement('div');
        runActions.className = 'review-actions';
        if (canResumeEarly(item)) {
          runActions.append(actionButton('Resume run', () => resumeEarly(item.id)));
        } else if (item.activeCaseId && onQaSite) {
          runActions.append(actionButton('Open on 360 Plus', () => item.id === run?.id
            ? get('continue').click() : changeRun('resume-run', { id: item.id })));
        }
        if (item.saved || !item.activeCaseId) {
          runActions.append(actionButton('View report', () => openReport(item.id, Boolean(item.activeCaseId)), 'quiet-button'));
        }
        row.append(description, runActions);
        history.append(row);
      }
      card.append(history);
    }
    return card;
  }));
}

async function refreshLibrary() {
  library = await request('get-library') ?? [];
  showLibrary();
}

function loadSelection(book) {
  importing = true;
  page = 'home';
  selected.clear();
  cases = book.cases;
  workbook = book.name;
  workbookId = book.id;
  guidance = undefined;
  workbookGuidance = undefined;
  get('filter').value = '';
  resetPriorityFilters();
  if (book.guidanceRows?.length) {
    const parsed = globalThis.qaRunnerGuidedSteps.matchEntries(book.guidanceRows, cases);
    workbookGuidance = { ...parsed, name: t('Guided Steps sheet') };
  }
  countGuidance();
  showHome();
  showSelection();
  if (book.malformed?.length) showStatus('Incomplete rows skipped: {ids}', { ids: book.malformed.join(', ') });
  else showStatus(book.recovered ? 'Only cases previously saved for this workbook could be recovered.' : '');
  get('filter').focus();
}

async function selectWorkbook(id) {
  if (loading || switching) return;
  loading = true;
  showLibrary();
  try { loadSelection(await request('get-workbook', { id })); }
  catch (error) { showError(error); }
  finally { loading = false; updateStart(); showLibrary(); }
}

function confirmDeletion(book) {
  deleteTarget = book;
  const active = book.runs.some(item => item.activeCaseId);
  get('delete-detail').textContent = t('Remove {name} and its {count} saved run(s) from Runner. The original Excel file stays on your computer.', {
    name: book.name || t('Workbook'), count: book.runs.length
  });
  get('delete-active').hidden = !active;
  get('delete-dialog').showModal();
  get('cancel-delete').focus();
}

get('confirm-delete').addEventListener('click', async () => {
  if (!deleteTarget || switching || loading) return;
  const book = deleteTarget;
  get('delete-error').textContent = '';
  switching = true;
  get('confirm-delete').disabled = true;
  get('cancel-delete').disabled = true;
  try {
    const result = await request('delete-workbook', { id: book.id, runIds: book.runs.map(item => item.id) });
    const deleted = new Set(result.runIds);
    library = result.library;
    if (deleted.has(run?.id)) run = null;
    previous = previous.filter(item => !deleted.has(item.id));
    if (workbookId === book.id) {
      workbookId = undefined;
      workbook = '';
      cases = [];
      selected.clear();
      guidance = workbookGuidance = guidanceCoverage = undefined;
      importing = false;
      showSelection();
    }
    get('delete-dialog').close();
    showStatus('Workbook removed from Runner.');
    showRun();
    get('library-title').focus();
  } catch (error) {
    get('delete-error').textContent = errorText(language, error.message);
    await refreshLibrary().catch(() => {});
  } finally {
    switching = false;
    get('confirm-delete').disabled = false;
    get('cancel-delete').disabled = false;
    showLibrary();
    showHome();
  }
});
get('delete-dialog').addEventListener('cancel', event => {
  if (switching) event.preventDefault();
});
get('delete-dialog').addEventListener('close', () => {
  deleteTarget = undefined;
  get('delete-error').textContent = '';
});
get('show-home').addEventListener('click', () => choosePage('home'));
get('show-library').addEventListener('click', () => choosePage('library'));
get('library-search').addEventListener('input', showLibrary);
get('library-import').addEventListener('click', () => get('workbook').click());

function renderRunnerToggle() {
  const action = t(runnerHidden ? 'Show QA Runner' : 'Hide QA Runner');
  runnerToggle.textContent = t(runnerHidden ? 'Show' : 'Hide');
  runnerToggle.title = action;
  runnerToggle.setAttribute('aria-label', action);
}

async function runnerVisibility(hidden) {
  const response = await chrome.tabs.sendMessage(tab.id, {
    type: 'runner-visibility', ...(hidden === undefined ? {} : { hidden })
  }, { frameId: 0 }).catch(() => null);
  if (typeof response?.hidden !== 'boolean') throw new Error(response?.error || 'Reload the QA tab and try again.');
  runnerHidden = response.hidden;
  renderRunnerToggle();
}

runnerToggle.addEventListener('click', async () => {
  if (runnerToggle.disabled) return;
  runnerToggle.disabled = true;
  try { await runnerVisibility(!runnerHidden); }
  catch (error) { showError(error); }
  finally { runnerToggle.disabled = false; }
});

async function revealCurrentCase() {
  const response = await chrome.tabs.sendMessage(tab.id, {
    type: 'continue-current-case', runId: run.id, caseId: activeCase().id
  }, { frameId: 0 }).catch(() => { throw new Error('Reload the QA tab and try again.'); });
  if (!response?.ok) throw new Error(response?.error || 'Reload the QA tab and try again.');
  window.close();
}

async function changeRun(type, fields) {
  if (switching || !runLoaded) return;
  switching = true;
  updateStart();
  showHome();
  showLibrary();
  try {
    run = await request(type, { expectedRunId: run?.id ?? null, pause: Boolean(activeCase()), ...fields });
    importing = false;
    if (type === 'start') {
      cases = [];
      workbook = '';
      workbookId = undefined;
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
    await refreshLibrary();
    if (activeCase()) await revealCurrentCase();
  } catch (error) { showError(error); }
  finally {
    switching = false;
    updateStart();
    showHome();
    showLibrary();
  }
}

function resumeEarly(id) {
  if (!onQaSite) {
    showStatus('Open the signed-in 360 Plus QA tab first.');
    return;
  }
  if (switching || loading || !runLoaded) return;
  if (activeCase() && run.id !== id && !window.confirm(t('Pause the current run and resume this run? Your current draft will be saved.'))) return;
  return changeRun('resume-run', { id });
}

async function openReport(runId, partial = false) {
  try {
    if (await request('open-report', { runId, partial }) !== true) throw new Error('The report is unavailable. Try opening it again.');
    return true;
  } catch (error) {
    showError(error);
    return false;
  }
}

get('resume-early').addEventListener('click', () => {
  const early = earlyRun();
  if (canResumeEarly(early)) return resumeEarly(early.id);
});
get('open-report').addEventListener('click', () => run ? choosePage('results') : openReport(earlyRun()?.id));
get('show-results').addEventListener('click', () => choosePage('results'));
get('inline-download').addEventListener('click', async () => {
  if (!completedRun()) return;
  try {
    const snapshot = await request('export-report', { runId: run.id });
    const css = await fetch(chrome.runtime.getURL('report.css'));
    if (!css.ok) throw new Error('Could not prepare the report. Try again.');
    download(new Blob([exportHtml(snapshot, await css.text())], { type: 'text/html;charset=utf-8' }),
      `360-plus-qa-${snapshot.id.replace(/[^a-z0-9-]/gi, '')}.html`);
  } catch (error) { showError(error); }
});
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
      showLibrary();
    }
    await revealCurrentCase();
  } catch (error) { showError(error); }
  finally { switching = false; showHome(); }
});
get('open-import').addEventListener('click', () => get('workbook').click());
get('choose').addEventListener('click', () => get('workbook').click());
get('workbook').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file || loading || switching) return;
  loading = true;
  get('workbook').disabled = true;
  showHome();
  updateStart();
  showStatus('Reading workbook…');
  try {
    if (!/\.xlsx$/i.test(file.name)) throw new Error('Choose a valid Excel workbook.');
    const buffer = await file.arrayBuffer();
    const imported = await readWorkbook(buffer);
    const digest = await crypto.subtle.digest('SHA-256', buffer);
    const hash = Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, '0')).join('');
    const book = await request('save-workbook', { book: { ...imported, id: 'import:' + hash, name: file.name } });
    loadSelection(book);
    await refreshLibrary();
  } catch (error) { showError(error); }
  finally {
    loading = false;
    get('workbook').disabled = false;
    get('workbook').value = '';
    showHome();
    updateStart();
    showLibrary();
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
  workbookId,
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
  renderRunnerToggle();
  showHome();
  showSelection();
  showResults();
  renderRunResults();
  showLibrary();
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
  run = onQaSite ? await request('get-run') : null;
  page = completedRun() ? 'results' : 'home';
  const [check, history, books] = await Promise.all([
    onQaSite ? request('get-capture-check') : null,
    onQaSite ? request('get-previous-runs') : [],
    request('get-library')
  ]);
  library = books ?? [];
  previous = history;
  runLoaded = true;
  if (check) {
    const details = get('capture-check');
    details.hidden = false;
    evidenceReview(check, details, true);
  }
  showRun();
  showLibrary();
  showStatus('');
}
catch (error) { showError(error); }
if (onQaSite && tab?.id !== undefined) {
  runnerToggle.hidden = false;
  try {
    await runnerVisibility();
    runnerToggle.disabled = false;
  } catch (error) { showError(error); }
}
