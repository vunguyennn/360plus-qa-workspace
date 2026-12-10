import { readWorkbook } from './workbook.mjs';

const get = id => document.getElementById(id);
const selected = new Set();
const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
let cases = [];
let workbook = '';
let run;

async function request(type, fields = {}) {
  const result = await chrome.runtime.sendMessage({ type, tabId: tab?.id, ...fields });
  if (result?.error) throw new Error(result.error);
  return result.value;
}

function showSelection() {
  const query = get('filter').value.trim().toLowerCase();
  const rows = cases.filter(item => `${item.id} ${item.title} ${item.sheet} ${item.priority}`.toLowerCase().includes(query)).map(item => {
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
  button.disabled = !selected.size || Boolean(run?.cases[run.index]);
  button.textContent = selected.size ? `Start ${selected.size} selected case(s)` : 'Start selected cases';
}

function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function showRun() {
  get('current').hidden = !run;
  if (!run) return;
  const active = run.cases[run.index];
  get('progress').textContent = active ? `${run.results.length}/${run.cases.length} saved · Current: ${active.id}` : `${run.results.length}/${run.cases.length} saved`;
  const records = run.results.map(result => {
    const line = document.createElement('p');
    line.className = 'result';
    line.textContent = `${result.caseId} · ${result.status} · ${result.actual}`;
    return line;
  });
  const evidence = run.evidence.map(entry => {
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = `${entry.id} · ${entry.fullscreen ? 'fullscreen' : 'viewport'}`;
    details.append(summary);
    details.addEventListener('toggle', async () => {
      if (!details.open || details.childElementCount > 1) return;
      try {
        const stored = await request('get-evidence', { id: entry.id });
        if (!stored) throw new Error('Evidence is unavailable.');
        const image = document.createElement('img');
        image.src = stored.image;
        image.alt = entry.id;
        const link = document.createElement('a');
        link.href = stored.image;
        link.download = `${entry.id}.jpg`;
        link.textContent = 'Save screenshot';
        details.append(image, link);
      } catch (error) { get('message').textContent = error.message; }
    });
    return details;
  });
  get('results').replaceChildren(...records, ...evidence);
  updateStart();
}

get('workbook').addEventListener('change', async event => {
  const file = event.target.files[0];
  if (!file) return;
  selected.clear();
  cases = [];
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
});
get('filter').addEventListener('input', showSelection);
get('start').addEventListener('click', async () => {
  get('start').disabled = true;
  try {
    run = await request('start', { workbook, cases: cases.filter(item => selected.has(item.id)) });
    get('message').textContent = `Started ${run.cases.length} case(s). Return to the QA tab.`;
    showRun();
  } catch (error) { get('message').textContent = error.message; updateStart(); }
});
get('export').addEventListener('click', () => download(new Blob([JSON.stringify(run, null, 2)], { type: 'application/json' }), `360-plus-qa-${run.id}.json`));
for (const command of await chrome.commands.getAll()) {
  if (!command.description) continue;
  const li = document.createElement('li');
  li.textContent = `${command.shortcut || 'Unassigned'} · ${command.description}`;
  get('shortcuts').append(li);
}
try {
  const [currentRun, check] = await Promise.all([request('get-run'), request('get-capture-check')]);
  run = currentRun;
  showRun();
  if (check) {
    const details = get('capture-check');
    details.hidden = false;
    details.querySelector('summary').textContent = `Standalone capture · ${check.fullscreen ? 'fullscreen' : 'viewport'} · ${new Date(check.at).toLocaleTimeString()}`;
    details.querySelector('a').href = check.image;
    details.addEventListener('toggle', () => {
      if (!details.open) return;
      const image = details.querySelector('img');
      image.src = check.image;
      image.hidden = false;
    });
  }
}
catch (error) { get('message').textContent = error.message; }
