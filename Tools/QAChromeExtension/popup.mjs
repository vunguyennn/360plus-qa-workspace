import { readWorkbook } from './workbook.mjs';

const get = id => document.getElementById(id);
const selected = new Set();
const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
let cases = [];
let workbook = '';
let run;
let previous = [];
let runLoaded = false;
let loading = false;
let switching = false;
const activeCase = () => run?.cases[run.index];

async function request(type, fields = {}) {
  const result = await chrome.runtime.sendMessage({ type, tabId: tab?.id, ...fields });
  if (result?.error) throw new Error(result.error);
  return result.value;
}

function visibleCases() {
  const query = get('filter').value.trim().toLowerCase();
  return cases.filter(item => `${item.id} ${item.title} ${item.sheet} ${item.priority}`.toLowerCase().includes(query));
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
    const id = document.createElement('strong');
    id.textContent = item.id;
    const details = document.createElement('small');
    details.textContent = `${item.title} · ${item.sheet} · row ${item.row}`;
    content.append(id, details);
    label.append(check, content);
    return label;
  });
  get('cases').replaceChildren(...rows);
  updateStart();
}

function updateStart() {
  const button = get('start');
  const count = selected.size;
  const active = activeCase();
  button.disabled = !count || !runLoaded || loading || switching;
  button.textContent = count ? `${active ? 'Pause current & start' : 'Start'} ${count} selected ${count === 1 ? 'case' : 'cases'}` : 'Start selected cases';
  const notice = get('active-notice');
  notice.hidden = !active;
  notice.textContent = active ? `Active run: ${active.id} (${run.index + 1}/${run.cases.length}). Starting another run pauses this one and keeps its progress.` : '';
  const shown = visibleCases();
  get('selection-actions').hidden = !cases.length;
  get('select-visible').disabled = !shown.some(item => !selected.has(item.id));
  get('clear-selection').disabled = !count;
  get('selection-count').textContent = `${count} selected · ${shown.length} shown`;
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
  get('export-note').textContent = pending ? `${pending} screenshot(s) need review or exclusion before export.` : '';
}

function evidenceReview(entry, details = document.createElement('details'), standalone = false) {
  const summary = document.createElement('summary');
  const title = standalone ? 'Standalone capture' : entry.id;
  const describe = () => { summary.textContent = `${title} · ${entry.fullscreen ? 'fullscreen' : 'viewport'} · ${entry.review?.status || 'Needs review'}`; };
  const fields = { id: entry.id, standalone, captureKey: entry.captureId ?? entry.at };
  let loading = false;
  describe();
  details.append(summary);
  details.addEventListener('toggle', async () => {
    if (!details.open || loading || details.childElementCount > 1) return;
    loading = true;
    try {
      const stored = standalone ? await request('get-capture-check') : await request('get-evidence', { id: entry.id });
      if (!stored || (stored.captureId ?? stored.at) !== fields.captureKey) throw new Error('Screenshot changed. Reopen the popup.');
      const image = document.createElement('img');
      image.alt = `Evidence preview for ${title}`;
      const guidance = document.createElement('p');
      guidance.textContent = 'Check the image for credentials, tokens or personal data. Exclude it if it should not leave this profile.';
      const actions = document.createElement('div');
      actions.className = 'review-actions';
      const makeButton = label => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = label;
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
          get('message').textContent = decision === 'approved' ? 'Screenshot approved for export.' : 'Screenshot excluded from export.';
        } catch (error) { get('message').textContent = error.message; }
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
        } catch (error) { get('message').textContent = error.message; }
      });
      image.addEventListener('load', () => { loaded = true; refresh(); });
      image.addEventListener('error', () => { get('message').textContent = 'The screenshot preview could not be loaded. Exclude it or capture again.'; });
      actions.append(approve, exclude, save);
      details.append(image, guidance, actions);
      refresh();
      image.src = stored.image;
    } catch (error) { get('message').textContent = error.message; }
    finally { loading = false; }
  });
  return details;
}

function showRun() {
  get('current').hidden = !run;
  if (!run) return;
  const active = activeCase();
  get('progress').textContent = active ? `${run.results.length}/${run.cases.length} saved · Current: ${active.id}` : `${run.results.length}/${run.cases.length} saved`;
  const records = run.results.map(result => {
    const line = document.createElement('p');
    line.className = 'result';
    line.textContent = [result.caseId, result.status, result.actual, result.reason, result.bugId && `Bug ${result.bugId}`].filter(Boolean).join(' · ');
    return line;
  });
  const evidence = run.evidence.map(entry => evidenceReview(entry));
  get('results').replaceChildren(...records, ...evidence);
  updateExport();
  updateStart();
}

function showPreviousRuns() {
  const rows = previous.map(item => {
    const row = document.createElement('div');
    row.className = 'result history-run';
    const description = document.createElement('span');
    description.textContent = `${item.workbook || 'Workbook'} · ${item.saved}/${item.total} saved · ${item.activeCaseId ? `Paused at ${item.activeCaseId}` : 'Completed'}`;
    const button = document.createElement('button');
    button.type = 'button';
    button.disabled = switching;
    button.textContent = activeCase() ? `Pause current & ${item.activeCaseId ? 'resume' : 'open results'}` : item.activeCaseId ? 'Resume' : 'Open results';
    button.addEventListener('click', () => changeRun('resume-run', { id: item.id }));
    row.append(description, button);
    return row;
  });
  get('history-runs').replaceChildren(...rows);
  get('history').hidden = !rows.length;
}

async function changeRun(type, fields) {
  if (switching || !runLoaded) return;
  switching = true;
  updateStart();
  showPreviousRuns();
  try {
    run = await request(type, { expectedRunId: run?.id ?? null, pause: Boolean(activeCase()), ...fields });
    const status = type === 'start' ? `Started ${run.cases.length} case(s). Return to the QA tab.` : activeCase() ? `Resumed ${activeCase().id}.` : `Opened saved results for ${run.workbook}.`;
    get('message').textContent = status;
    showRun();
    previous = await request('get-previous-runs');
  } catch (error) { get('message').textContent = error.message; }
  finally {
    switching = false;
    updateStart();
    showPreviousRuns();
  }
}

get('workbook').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  selected.clear();
  cases = [];
  loading = true;
  get('workbook').disabled = true;
  showSelection();
  get('filter-row').hidden = true;
  get('message').textContent = 'Reading workbook…';
  try {
    const imported = await readWorkbook(await file.arrayBuffer());
    cases = imported.cases;
    workbook = file.name;
    get('filter-row').hidden = false;
    get('message').textContent = `${cases.length} cases from ${file.name}${imported.malformed.length ? ` · Incomplete rows skipped: ${imported.malformed.join(', ')}` : ''}`;
    showSelection();
  } catch (error) { get('message').textContent = error.message; }
  finally { loading = false; get('workbook').disabled = false; updateStart(); }
});
get('filter').addEventListener('input', showSelection);
get('select-visible').addEventListener('click', () => {
  for (const item of visibleCases()) selected.add(item.id);
  showSelection();
});
get('clear-selection').addEventListener('click', () => { selected.clear(); showSelection(); });
get('start').addEventListener('click', () => changeRun('start', { workbook, cases: cases.filter(item => selected.has(item.id)) }));
get('export').addEventListener('click', async () => {
  try {
    const reviewedRun = await request('export-run');
    download(new Blob([JSON.stringify(reviewedRun, null, 2)], { type: 'application/json' }), `360-plus-qa-${reviewedRun.id}.json`);
  } catch (error) { get('message').textContent = error.message; }
});
for (const command of await chrome.commands.getAll()) {
  if (!command.description) continue;
  const li = document.createElement('li');
  li.textContent = `${command.shortcut || 'Unassigned'} · ${command.description}`;
  get('shortcuts').append(li);
}
try {
  const [currentRun, check, history] = await Promise.all([request('get-run'), request('get-capture-check'), request('get-previous-runs')]);
  run = currentRun;
  previous = history;
  runLoaded = true;
  showRun();
  updateStart();
  showPreviousRuns();
  if (check) {
    const details = get('capture-check');
    details.hidden = false;
    evidenceReview(check, details, true);
  }
}
catch (error) { get('message').textContent = error.message; }
