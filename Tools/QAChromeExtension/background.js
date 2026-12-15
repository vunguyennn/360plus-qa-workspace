const qaOrigin = 'https://qaweb360plus.360awareqa.com';
const executed = ['PASS', 'FAIL'];
const verdicts = [...executed, 'NOT TESTED'];
let pending = Promise.resolve();
const bindingsKey = 'qa-run-bindings';
const profileRunsKey = 'qa-profile-runs';
const workbookIndexKey = 'qa-workbook-index';
const workbookDeletionKey = 'qa-workbook-deletion';
const contextKey = 'qa-result-context';
const environments = new Set(['QA', 'QA2', 'DEV', 'DEMO', 'IO']);
const runKey = runId => `run:${runId}`;
const workbookKey = id => `workbook:${id}`;
const workbookGroup = run => run.workbookId ?? `legacy:${run.workbook ?? ''}`;
const diagnosticKey = tabId => `capture-check:${tabId}`;
const visibilityKey = tabId => `runner-hidden:${tabId}`;
const current = run => run?.cases[run.index];
const earlyFinishReason = 'Run ended early';
const reportImage = /^data:image\/(?:jpeg|png);base64,[A-Za-z0-9+/]+={0,2}$/;

function setDraftVerdict(run, status) {
  const draft = run.draft;
  draft.status = status;
  if (status === 'PASS' && !draft.actual?.trim()) {
    draft.actual = current(run).expected;
    draft.actualFromExpected = true;
  } else if (status !== 'PASS' && draft.actualFromExpected) {
    draft.actual = '';
    delete draft.actualFromExpected;
  }
}

function qaTab(tab) {
  if (!Number.isInteger(tab?.id) || !tab.url || new URL(tab.url).origin !== qaOrigin) throw new Error('Open the signed-in 360 Plus QA tab first.');
  return tab;
}

function exclusive(task) {
  const next = pending.then(async () => {
    const deletion = (await chrome.storage.local.get(workbookDeletionKey))[workbookDeletionKey];
    if (deletion) await finishWorkbookDeletion(deletion);
    return task();
  });
  pending = next.catch(() => {});
  return next;
}

async function bindings() {
  return (await chrome.storage.session.get(bindingsKey))[bindingsKey] ?? {};
}

async function load(id) {
  if (!id) return null;
  const key = runKey(id);
  return (await chrome.storage.local.get(key))[key] ?? null;
}

function summarize(run) {
  const item = current(run);
  return { id: run.id, workbook: run.workbook, saved: run.endedEarly?.saved ?? run.results.length, total: run.cases.length,
    ...(run.endedEarly && { endedEarly: true }),
    ...(run.workbookId && { workbookId: run.workbookId }),
    activeCaseId: item?.id, activeCaseTitle: item?.title, updatedAt: run.updatedAt ?? run.startedAt };
}

async function profileRuns() {
  const stored = (await chrome.storage.local.get(profileRunsKey))[profileRunsKey];
  if (stored) return stored;
  const records = await chrome.storage.local.get(null);
  const migrated = Object.entries(records)
    .filter(([key, run]) => key === runKey(run?.id) && run?.cases?.length)
    .map(([, run]) => summarize(run))
    .sort((a, b) => (b.updatedAt ?? '').localeCompare(a.updatedAt ?? ''));
  await chrome.storage.local.set({ [profileRunsKey]: migrated });
  return migrated;
}

async function workbookIndex() {
  return (await chrome.storage.local.get(workbookIndexKey))[workbookIndexKey] ?? [];
}

async function library() {
  const books = new Map((await workbookIndex()).map(book => [book.id, { ...book, runs: [] }]));
  for (const item of await profileRuns()) {
    const id = workbookGroup(item);
    if (!books.has(id)) books.set(id, { id, name: item.workbook, count: item.total, runs: [] });
    const book = books.get(id);
    if (!book.importedAt) book.count = Math.max(book.count, item.total);
    book.runs.push(item);
  }
  return [...books.values()];
}

async function finishWorkbookDeletion({ id, runIds }) {
  const removed = new Set(runIds);
  const attached = await bindings();
  const tabs = Object.keys(attached).filter(tabId => removed.has(attached[tabId]));
  await chrome.storage.local.remove([workbookKey(id), ...runIds.map(runKey)]);
  await chrome.storage.local.set({
    [workbookIndexKey]: (await workbookIndex()).filter(book => book.id !== id),
    [profileRunsKey]: (await profileRuns()).filter(run => !removed.has(run.id))
  });
  for (const tabId of tabs) delete attached[tabId];
  if (tabs.length) {
    await chrome.storage.session.set({ [bindingsKey]: attached });
    await Promise.all(tabs.map(tabId => notify(tabId, null)));
  }
  await chrome.storage.local.remove(workbookDeletionKey);
}

async function handleLibrary(message) {
  if (message.type === 'get-library') return library();
  if (message.type === 'save-workbook') {
    const { id, name, cases, guidanceRows, malformed } = message.book ?? {};
    if (typeof id !== 'string' || !/^import:[a-f0-9]{64}$/.test(id) || typeof name !== 'string' ||
        !/\.xlsx$/i.test(name) || !Array.isArray(cases) || !cases.length ||
        cases.some(item => !item?.id || !Array.isArray(item.steps) || !item.steps.length)) {
      throw new Error('Choose a valid Excel workbook.');
    }
    const saved = (await chrome.storage.local.get(workbookKey(id)))[workbookKey(id)];
    if (saved) return saved;
    const book = { id, name, cases, guidanceRows, malformed };
    const index = await workbookIndex();
    await chrome.storage.local.set({ [workbookKey(id)]: book,
      [workbookIndexKey]: [{ id, name, count: cases.length, importedAt: new Date().toISOString() }, ...index] });
    return book;
  }
  const book = (await library()).find(item => item.id === message.id);
  if (!book) throw new Error('That workbook is no longer available.');
  if (message.type === 'delete-workbook') {
    const runIds = book.runs.map(run => run.id);
    const expected = new Set(message.runIds);
    if (expected.size !== runIds.length || runIds.some(id => !expected.has(id))) throw new Error('The workbook changed. Review it before deleting.');
    const deletion = { id: book.id, runIds };
    await chrome.storage.local.set({ [workbookDeletionKey]: deletion });
    await finishWorkbookDeletion(deletion);
    return { library: await library(), runIds };
  }
  const saved = (await chrome.storage.local.get(workbookKey(book.id)))[workbookKey(book.id)];
  if (saved) return saved;
  // Older runs only contain the cases selected when the runs started.
  const cases = new Map();
  for (const summary of book.runs) {
    const run = await load(summary.id);
    for (const item of run?.cases ?? []) if (!cases.has(item.id)) cases.set(item.id, item);
  }
  if (!cases.size) throw new Error('That workbook is no longer available.');
  return { id: book.id, name: book.name, cases: [...cases.values()], recovered: true };
}

async function rememberedContext() {
  const context = (await chrome.storage.local.get(contextKey))[contextKey];
  if (context) return context;
  for (const item of await profileRuns()) {
    const run = await load(item.id);
    const build = run?.draft?.build?.trim() || run?.results.at(-1)?.build?.trim();
    if (build) return { build };
  }
  return {};
}

function publicRun(run) {
  if (!run) return run;
  const { draft } = run;
  return { ...run,
    ...(current(run) && draft?.status && !verdicts.includes(draft.status) && { draft: { ...draft, status: 'NOT TESTED' } }),
    evidence: run.evidence.map(({ image, url, ...metadata }) => metadata) };
}

function exportRun(run) {
  if (!run) throw new Error('No run to export.');
  if (run.evidence.some(entry => !['approved', 'excluded'].includes(entry.review?.status))) {
    throw new Error('Review each screenshot or exclude it before exporting.');
  }
  const manifest = publicRun(run);
  manifest.evidence = manifest.evidence.filter(entry => entry.review.status === 'approved');
  const approved = new Set(manifest.evidence.map(entry => entry.id));
  manifest.results = manifest.results.map(result => ({ ...result, evidence: result.evidence.filter(id => approved.has(id)) }));
  return manifest;
}

function notify(tabId, run) {
  return chrome.tabs.sendMessage(Number(tabId), { type: 'run-updated', run: publicRun(run) }, { frameId: 0 }).catch(() => {});
}

async function persist(run, context) {
  const history = await profileRuns();
  run.updatedAt = new Date().toISOString();
  await chrome.storage.local.set({ [runKey(run.id)]: run, [profileRunsKey]: [summarize(run), ...history.filter(item => item.id !== run.id)],
    ...(context && { [contextKey]: context }) });
}

async function publish(tabId, run, context) {
  await persist(run, context);
  await notify(tabId, run);
  return publicRun(run);
}

const ownerOf = (attached, id) => Object.keys(attached).find(tabId => attached[tabId] === id);

function reopenEarlyRun(run) {
  const { saved, at } = run.endedEarly;
  const { cases, results } = run;
  // Finish early appends a tagged result for every case after the saved prefix.
  if (!Number.isInteger(saved) || saved < 0 || saved >= cases.length || !at ||
      run.index !== cases.length || results.length !== cases.length ||
      new Set(cases.map(item => item.id)).size !== cases.length ||
      !results.every((result, index) => result?.caseId === cases[index].id &&
        (index < saved ? !result.endedEarly : result.endedEarly === true &&
          result.status === 'NOT TESTED' && result.reason === earlyFinishReason && result.at === at))) {
    throw new Error('This run cannot be resumed because its early-finish outcomes could not be verified.');
  }
  const totalSteps = cases[saved].steps.length;
  const stoppedAt = results[saved].stoppedAtStep;
  const savedStep = run.step;
  const validStep = Number.isInteger(savedStep) && savedStep >= 0 && savedStep <= totalSteps &&
    (stoppedAt === undefined || Math.min(savedStep + 1, totalSteps) === stoppedAt);
  const step = validStep ? savedStep :
    Number.isInteger(stoppedAt) && stoppedAt >= 1 && stoppedAt <= totalSteps ? stoppedAt - 1 : 0;
  const reopened = { ...run, index: saved, step, draft: run.draft ?? {}, results: results.slice(0, saved) };
  delete reopened.endedEarly;
  return reopened;
}

async function flushTab(tabId, runId, allowMissing) {
  let reply;
  try { reply = await chrome.tabs.sendMessage(Number(tabId), { type: 'flush-run-draft', runId }, { frameId: 0 }); }
  catch (error) {
    if (allowMissing && /receiving end does not exist|no tab with id/i.test(error.message)) return;
    throw new Error('Reload the QA tab before pausing its current run.');
  }
  if (!reply?.ok) throw new Error(reply?.error || 'The current draft could not be saved.');
}

async function takeScreenshot(tab, annotated = false) {
  let switchedTab = false;
  const trackActivation = event => {
    if (event.windowId === tab.windowId && event.tabId !== tab.id) switchedTab = true;
  };
  const verify = async () => {
    const [active] = await chrome.tabs.query({ active: true, windowId: tab.windowId });
    if (switchedTab || qaTab(active).id !== tab.id || active.url !== tab.url) throw new Error('The 360 Plus tab changed. Capture again.');
  };
  const captureId = crypto.randomUUID();
  const message = type => chrome.tabs.sendMessage(tab.id, { type, captureId, ...(annotated ? { annotated } : {}) }, { frameId: 0 });
  chrome.tabs.onActivated.addListener(trackActivation);
  try {
    await verify();
    const context = await message('prepare-capture');
    if (!context?.ready) throw new Error(context?.error || 'Could not hide the Runner before capture.');
    await verify();
    let image;
    try { image = await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'jpeg', quality: 88 }); }
    catch (error) {
      if (/activeTab|permission/i.test(error.message)) throw new Error('Open QA Runner from the Chrome toolbar on this tab, then retry Capture evidence.');
      throw error;
    }
    await verify();
    const after = await message('check-capture');
    if (!after?.ready || after.fullscreen !== context.fullscreen) throw new Error('The capture view changed. Capture again.');
    if (!image?.startsWith('data:image/jpeg;base64,')) throw new Error('Chrome did not return screenshot data.');
    return { captureId, image, at: new Date().toISOString(), fullscreen: context.fullscreen };
  } finally {
    chrome.tabs.onActivated.removeListener(trackActivation);
    await message('restore-capture').catch(() => {});
  }
}

async function capture(tab, run, annotated = false, step = run.step) {
  const activeCase = current(run);
  if (!activeCase) throw new Error('Select an active case before capturing evidence.');
  const screenshot = await takeScreenshot(tab, annotated);
  const id = `${activeCase.id}-EV-${run.evidence.length + 1}`;
  run.evidence.push({ id, caseId: activeCase.id, step: Math.min(step + 1, activeCase.steps.length), ...screenshot,
    ...(annotated ? { annotated: true } : {}) });
  return publish(tab.id, run);
}

async function completedRun(id) {
  const run = typeof id === 'string' && await load(id);
  if (!run?.cases.length || run.index !== run.cases.length || run.results.length !== run.cases.length) {
    throw new Error('Complete the run before opening its report.');
  }
  return run;
}

function reportData(run, exporting = false) {
  const evidence = run.evidence.filter(entry => !exporting || entry.review?.status === 'approved')
    .map(({ id, caseId, step, at, image, review, captureId }) => ({ id, caseId, step, at, image, review, captureKey: captureId ?? at }));
  return {
    id: run.id, workbook: run.workbook, startedAt: run.startedAt,
    completedAt: run.endedEarly?.at ?? (run.index === run.cases.length ? run.results.at(-1)?.at : undefined),
    ...(run.endedEarly && { endedEarly: run.endedEarly, ...(!exporting && { draft: run.draft }) }),
    partial: run.index !== run.cases.length,
    cases: run.cases.map(({ id, title, priority, sheet, row, expected, steps }) => ({ id, title, priority, sheet, row, expected, stepCount: steps.length })),
    results: run.results.map(({ caseId, status, actual, reason, bugId, environment, project, build, at, stoppedAtStep, endedEarly }) =>
      ({ caseId, status, actual, reason, bugId, environment, project, build, at, stoppedAtStep, endedEarly })),
    evidence
  };
}

async function handleReport(message) {
  const partial = message.partial === true && ['get-report', 'open-report'].includes(message.type);
  const run = partial ? await load(message.runId) : await completedRun(message.runId);
  if (!run?.cases.length) throw new Error('That saved run is no longer available.');
  if (message.type === 'open-report') {
    await chrome.tabs.create({ url: chrome.runtime.getURL(`report.html?run=${encodeURIComponent(run.id)}${partial ? '&partial=1' : ''}`) });
    return true;
  }
  if (message.type === 'export-report') {
    if (run.evidence.some(entry => !['approved', 'excluded'].includes(entry.review?.status))) {
      throw new Error('Review or exclude every screenshot before exporting.');
    }
    const approvedCases = new Set(run.evidence.filter(entry => entry.review?.status === 'approved' && reportImage.test(entry.image)).map(entry => entry.caseId));
    const missing = run.results.filter(result => result.status === 'FAIL' && !approvedCases.has(result.caseId));
    if (missing.length) throw new Error(`Approved evidence required: ${missing.map(result => result.caseId).join(', ')}`);
    return reportData(run, true);
  }
  if (message.type === 'report-review') {
    const entry = run.evidence.find(item => item.id === message.id);
    if (!entry || (entry.captureId ?? entry.at) !== message.captureKey) throw new Error('The screenshot changed. Reopen its preview.');
    if (!['approved', 'excluded'].includes(message.review)) throw new Error('Choose an evidence review decision.');
    entry.review = { status: message.review, at: new Date().toISOString() };
  }
  if (message.type === 'report-attach') {
    const item = run.cases.find(candidate => candidate.id === message.caseId);
    if (!item || !run.results.some(result => result.caseId === item.id && result.status === 'FAIL')) throw new Error('Choose a failed case.');
    if (!Number.isInteger(message.step) || message.step < 1 || message.step > item.steps.length) throw new Error('Enter a valid case step.');
    if (typeof message.image !== 'string' || message.image.length > 2_800_000 || !reportImage.test(message.image)) {
      throw new Error('Choose a PNG or JPEG image under 2 MB.');
    }
    const id = `${item.id}-EV-${run.evidence.length + 1}`;
    run.evidence.push({ id, caseId: item.id, step: message.step, at: new Date().toISOString(), image: message.image });
    run.results.find(result => result.caseId === item.id).evidence.push(id);
  }
  if (message.type === 'report-review' || message.type === 'report-attach') {
    await persist(run);
    const owner = ownerOf(await bindings(), run.id);
    if (owner) await notify(owner, run);
  }
  return reportData(run);
}

// Read on every request so a workbook added to catalog/index.json needs no extension reload.
async function catalogIndex() {
  const response = await fetch(chrome.runtime.getURL('catalog/index.json'));
  if (!response.ok) throw new Error('The catalog workbook could not be loaded.');
  let index;
  try { index = await response.json(); }
  catch { throw new Error('The catalog index is invalid.'); }
  if (!index || typeof index !== 'object' || Array.isArray(index) || !Array.isArray(index.workbooks)) {
    throw new Error('The catalog index is invalid.');
  }
  const seen = new Set();
  return index.workbooks.filter(item =>
    /^[a-z0-9-]+$/.test(item?.id) && typeof item.title === 'string' &&
    /^[\w.-]+\.xlsx$/.test(item.file) && Array.isArray(item.paths) &&
    item.paths.every(path => typeof path === 'string' && (path === '/aware' || path.startsWith('/aware/'))) &&
    !seen.has(item.id) && (seen.add(item.id), true))
    .map(({ id, title, file, paths }) => ({ id, title, file, paths }));
}

async function handle(message, sender) {
  const tab = qaTab(sender.tab ?? await chrome.tabs.get(message.tabId));
  if (message.type === 'runner-visibility-preference') {
    const key = visibilityKey(tab.id);
    if (typeof message.hidden !== 'boolean') return (await chrome.storage.session.get(key))[key] === true;
    if (message.hidden) await chrome.storage.session.set({ [key]: true });
    else await chrome.storage.session.remove(key);
    return message.hidden;
  }
  if (message.type === 'get-catalog') return catalogIndex();
  if (message.type === 'load-catalog-workbook') {
    const entry = (await catalogIndex()).find(item => item.id === message.workbookId);
    if (!entry) throw new Error('Unknown catalog workbook.');
    const response = await fetch(chrome.runtime.getURL(`catalog/${entry.file}`));
    if (!response.ok) throw new Error('The catalog workbook could not be loaded.');
    return Array.from(new Uint8Array(await response.arrayBuffer()));
  }
  const switching = message.type === 'start' || message.type === 'resume-run';
  let sourceTab;
  if (switching) {
    const attached = await bindings();
    if (message.type === 'resume-run') sourceTab = ownerOf(attached, message.id);
    // Drafts use the same worker queue, so flush them before acquiring the lock.
    if (message.pause === true && attached[tab.id] === message.expectedRunId &&
        (message.type === 'start' || attached[tab.id] !== message.id)) {
      await flushTab(tab.id, message.expectedRunId, true);
    }
    if (sourceTab && Number(sourceTab) !== tab.id && current(await load(message.id))) {
      await flushTab(sourceTab, message.id, true);
    }
  }
  return exclusive(async () => {
    const attached = await bindings();
    if (message.type === 'get-previous-runs') return (await profileRuns()).filter(item => item.id !== attached[tab.id]);
    const run = await load(attached[tab.id]);
    if (message.type === 'get-run') {
      if (current(run) && run.draft.status === 'PASS' && run.draft.actual === undefined) {
        setDraftVerdict(run, 'PASS');
        return publish(tab.id, run);
      }
      return publicRun(run);
    }
    if (message.type === 'get-capture-check') {
      const key = diagnosticKey(tab.id);
      return (await chrome.storage.local.get(key))[key] ?? null;
    }
    if (message.type === 'review-evidence' || message.type === 'export-evidence') {
      const key = diagnosticKey(tab.id);
      const entry = message.standalone ? (await chrome.storage.local.get(key))[key] : run?.evidence.find(item => item.id === message.id);
      const captureKey = entry?.captureId ?? entry?.at;
      if (!entry || captureKey !== message.captureKey) throw new Error('The screenshot changed. Reopen its preview.');
      if (message.type === 'export-evidence') {
        if (entry.review?.status !== 'approved') throw new Error('Approve the screenshot before saving it.');
        return entry.image;
      }
      if (!['approved', 'excluded'].includes(message.review)) throw new Error('Choose an evidence review decision.');
      entry.review = { status: message.review, at: new Date().toISOString() };
      if (message.standalone) await chrome.storage.local.set({ [key]: entry });
      else await publish(tab.id, run);
      return entry.review;
    }
    if (message.type === 'export-run') return exportRun(run);
    if (switching) {
      if (message.type === 'resume-run' && run?.id === message.id && current(run)) return publicRun(run);
      if ((message.expectedRunId ?? null) !== (run?.id ?? null)) throw new Error('The current run changed. Reopen the QA Runner popup.');
      if (current(run) && message.pause !== true) throw new Error('Pause the active run before switching to another.');
      let next;
      let reopening = false;
      if (message.type === 'resume-run') {
        if (ownerOf(attached, message.id) !== sourceTab) throw new Error('The current run changed. Reopen the QA Runner popup.');
        next = await load(message.id);
        if (!next) throw new Error('That saved run is no longer available.');
        reopening = Boolean(next.endedEarly);
        if (reopening) next = reopenEarlyRun(next);
        else if (current(next) && (next.draft.environment === undefined || next.draft.build === undefined)) {
          next.draft = { ...await rememberedContext(), ...next.draft };
          await persist(next);
        }
      } else {
        if (!message.cases?.length || message.cases.some(item => !item.id || !item.steps?.length)) throw new Error('Select at least one complete case.');
        if (message.workbookId && !(await library()).some(book => book.id === message.workbookId)) {
          throw new Error('That workbook is no longer available.');
        }
        next = { id: crypto.randomUUID(), workbook: message.workbook,
          ...(message.workbookId && { workbookId: message.workbookId }), cases: message.cases, index: 0, step: 0, results: [], evidence: [],
          draft: await rememberedContext(), startedAt: new Date().toISOString() };
        await persist(next);
      }
      const updated = { ...attached, [tab.id]: next.id };
      if (sourceTab && Number(sourceTab) !== tab.id) delete updated[sourceTab];
      await chrome.storage.session.set({ [bindingsKey]: updated });
      if (reopening) {
        try { await persist(next); }
        catch (error) {
          await chrome.storage.session.set({ [bindingsKey]: attached });
          throw error;
        }
      }
      if (sourceTab && Number(sourceTab) !== tab.id) await notify(sourceTab, null);
      await notify(tab.id, next);
      return publicRun(next);
    }
    if (message.type === 'get-evidence') return run?.evidence.find(item => item.id === message.id) ?? null;
    const activeCase = current(run);
    if (message.type === 'finish-early') {
      if (!run || run.id !== message.runId) throw new Error('The current run changed. Reopen the QA Runner popup.');
      // Confirm against the saved snapshot, including updates queued by another Runner surface.
      if (!activeCase || run.index !== message.index || run.step !== message.step ||
          run.results.length !== message.saved || run.updatedAt !== message.updatedAt) return publicRun(run);
      const at = new Date().toISOString();
      const stoppedAtStep = Math.min(run.step + 1, activeCase.steps.length);
      const evidence = run.evidence.filter(entry => entry.caseId === activeCase.id && entry.review?.status !== 'excluded').map(entry => entry.id);
      run.endedEarly = { at, saved: run.results.length };
      for (const item of run.cases.slice(run.index)) {
        const stopped = item === activeCase;
        run.results.push({
          caseId: item.id, status: 'NOT TESTED', reason: earlyFinishReason, endedEarly: true, at,
          evidence: stopped ? evidence : [], ...(stopped && { stoppedAtStep })
        });
      }
      run.index = run.cases.length;
      return publish(tab.id, run);
    }
    if (message.type === 'sync-step') {
      if (!activeCase || run.id !== message.runId || activeCase.id !== message.caseId ||
          run.index !== message.index || run.step !== message.from ||
          !Number.isInteger(message.to) || message.to <= run.step || message.to >= activeCase.steps.length) return null;
      run.step = message.to;
      return publish(tab.id, run);
    }
    if (!activeCase || run.id !== message.runId || activeCase.id !== message.caseId) throw new Error('This case is no longer active.');
    if (message.type === 'capture') {
      if (message.annotated && message.from !== run.step) throw new Error('The current step changed.');
      const from = Number.isInteger(message.from) && message.from >= 0 && message.from <= activeCase.steps.length
        ? message.from : run.step;
      return capture(tab, run, message.annotated === true, from);
    }
    let context;
    if (message.type === 'step') {
      if (run.step !== message.from) throw new Error('The current step changed.');
      run.step = Math.min(activeCase.steps.length, Math.max(0, run.step + (message.back ? -1 : 1)));
    } else if (message.type === 'draft') {
      if (message.status !== undefined && message.status !== '' && !verdicts.includes(message.status)) throw new Error('Choose a status.');
      if (typeof message.actual === 'string' && (message.status === undefined || message.actual !== (run.draft.actual ?? ''))) {
        run.draft.actual = message.actual.slice(0, 4000);
        delete run.draft.actualFromExpected;
      }
      if (typeof message.reason === 'string') run.draft.reason = message.reason.slice(0, 1000);
      if (message.environment !== undefined) {
        if (!environments.has(message.environment)) throw new Error('Choose an environment.');
        run.draft.environment = message.environment;
      }
      if (typeof message.build === 'string') run.draft.build = message.build.slice(0, 80);
      const build = typeof message.build === 'string' ? run.draft.build.trim() : '';
      if (message.environment || build) {
        context = { ...await rememberedContext(), ...(message.environment && { environment: message.environment }), ...(build && { build }) };
      }
      if (verdicts.includes(message.status) || message.status === '') setDraftVerdict(run, message.status);
      run.draft.updatedAt = new Date().toISOString();
    } else if (message.type === 'save') {
      const copied = message.status === 'PASS' && run.draft.actualFromExpected && message.actual === run.draft.actual;
      let actual = typeof message.actual === 'string' ? message.actual.trim().slice(0, 4000) : '';
      if (copied) actual = run.draft.actual;
      const reason = typeof message.reason === 'string' ? message.reason.trim().slice(0, 1000) : '';
      const evidence = run.evidence.filter(item => item.caseId === activeCase.id && item.review?.status !== 'excluded').map(item => item.id);
      if (!verdicts.includes(message.status)) throw new Error('Choose a status.');
      if (executed.includes(message.status) && !actual) throw new Error('Enter Actual Result.');
      if (message.status === 'FAIL' && !evidence.length) throw new Error('Capture evidence before saving FAIL.');
      if (message.status === 'NOT TESTED' && !reason) throw new Error('Enter a reason for this status.');
      const environment = message.environment;
      const build = typeof message.build === 'string' ? message.build.trim().slice(0, 80) : '';
      if (!environments.has(environment)) throw new Error('Choose an environment.');
      if (!build) throw new Error('Enter the build shown in About.');
      const { origin, pathname } = new URL(tab.url);
      run.results.push({ caseId: activeCase.id, status: message.status, actual, evidence, environment, build, url: origin + pathname,
        ...(message.status === 'NOT TESTED' ? { reason } : {}),
        ...(copied ? { actualSource: 'Expected Result' } : {}), at: new Date().toISOString() });
      run.index++;
      run.step = 0;
      context = { environment, build };
      run.draft = { ...context };
    } else throw new Error('Unknown QA command.');
    return publish(tab.id, run, context);
  });
}

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (sender.id !== chrome.runtime.id) return false;
  if (['get-library', 'get-workbook', 'save-workbook', 'delete-workbook'].includes(message?.type)) {
    if (sender.tab && !sender.url?.startsWith(chrome.runtime.getURL('popup.html'))) return false;
    exclusive(() => handleLibrary(message)).then(value => respond({ value }), error => respond({ error: error.message }));
    return true;
  }
  if (['open-report', 'get-report', 'export-report', 'report-review', 'report-attach'].includes(message?.type)) {
    exclusive(() => handleReport(message)).then(value => respond({ value }), error => respond({ error: error.message }));
    return true;
  }
  if (!['get-run', 'start', 'resume-run', 'get-previous-runs', 'get-evidence', 'get-capture-check', 'capture', 'step', 'sync-step', 'draft', 'save', 'finish-early', 'review-evidence', 'export-evidence', 'export-run', 'get-catalog', 'load-catalog-workbook', 'runner-visibility-preference'].includes(message?.type)) return false;
  handle(message, sender).then(value => respond({ value }), error => respond({ error: error.message }));
  return true;
});

chrome.commands.onCommand.addListener((command, candidate) => {
  if (!['capture-evidence', 'draft-pass', 'draft-fail'].includes(command)) return;
  (async () => {
    const tab = qaTab(candidate ?? (await chrome.tabs.query({ active: true, lastFocusedWindow: true }))[0]);
    await exclusive(async () => {
      const attached = await bindings();
      const run = await load(attached[tab.id]);
      if (command === 'capture-evidence') {
        if (current(run)) await capture(tab, run);
        else await chrome.storage.local.set({ [diagnosticKey(tab.id)]: await takeScreenshot(tab) });
      } else {
        if (!current(run)) return;
        setDraftVerdict(run, command === 'draft-pass' ? 'PASS' : 'FAIL');
        run.draft.updatedAt = new Date().toISOString();
        await publish(tab.id, run);
      }
      await chrome.action.setBadgeBackgroundColor({ tabId: tab.id, color: '#166451' });
      await chrome.action.setBadgeText({ tabId: tab.id, text: command === 'capture-evidence' ? 'EV' : run.draft.status });
    });
  })().catch(async error => {
    if (!candidate?.id || !candidate.url?.startsWith(`${qaOrigin}/`)) return;
    await chrome.action.setBadgeText({ tabId: candidate.id, text: 'ERR' }).catch(() => {});
    await chrome.tabs.sendMessage(candidate.id, { type: 'qa-error', error: error.message }).catch(() => {});
  });
});
