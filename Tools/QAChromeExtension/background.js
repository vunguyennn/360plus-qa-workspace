const qaOrigin = 'https://qaweb360plus.360awareqa.com';
const verdicts = ['PASS', 'FAIL', 'BLOCKED', 'NOT TESTED'];
const queue = new Map();
const tabKey = tabId => `run-for-tab:${tabId}`;
const runKey = runId => `run:${runId}`;
const diagnosticKey = tabId => `capture-check:${tabId}`;
const current = run => run?.cases[run.index];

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

function exclusive(tabId, task) {
  const next = (queue.get(tabId) ?? Promise.resolve()).catch(() => {}).then(task);
  queue.set(tabId, next);
  const clear = () => { if (queue.get(tabId) === next) queue.delete(tabId); };
  next.then(clear, clear);
  return next;
}

async function load(tabId) {
  const key = tabKey(tabId);
  const id = (await chrome.storage.local.get(key))[key];
  if (!id) return null;
  const keyForRun = runKey(id);
  return (await chrome.storage.local.get(keyForRun))[keyForRun] ?? null;
}

function publicRun(run) {
  return run && { ...run, evidence: run.evidence.map(({ image, ...metadata }) => metadata) };
}

async function publish(tabId, run, extra = {}) {
  await chrome.storage.local.set({ [runKey(run.id)]: run, ...extra });
  await chrome.tabs.sendMessage(tabId, { type: 'run-updated', run: publicRun(run) }).catch(() => {});
  return publicRun(run);
}

async function takeScreenshot(tab) {
  const verify = async () => {
    const [active] = await chrome.tabs.query({ active: true, windowId: tab.windowId });
    if (qaTab(active).id !== tab.id || active.url !== tab.url) throw new Error('The 360 Plus tab changed. Capture again.');
  };
  await verify();
  const context = await chrome.tabs.sendMessage(tab.id, { type: 'capture-context' });
  const image = await chrome.tabs.captureVisibleTab(tab.windowId, { format: 'jpeg', quality: 88 });
  await verify();
  if (!image?.startsWith('data:image/jpeg;base64,')) throw new Error('Chrome did not return screenshot data.');
  return { image, at: new Date().toISOString(), url: new URL(tab.url).pathname, fullscreen: context?.fullscreen === true };
}

async function capture(tab, run) {
  const activeCase = current(run);
  if (!activeCase) throw new Error('Select an active case before capturing evidence.');
  const screenshot = await takeScreenshot(tab);
  const id = `${activeCase.id}-EV-${run.evidence.length + 1}`;
  run.evidence.push({ id, caseId: activeCase.id, step: run.step + 1, ...screenshot });
  return publish(tab.id, run);
}

async function handle(message, sender) {
  const tab = qaTab(sender.tab ?? await chrome.tabs.get(message.tabId));
  return exclusive(tab.id, async () => {
    const run = await load(tab.id);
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
    if (message.type === 'start') {
      if (current(run)) throw new Error('Finish the active run before starting another.');
      if (!message.cases?.length || message.cases.some(item => !item.id || !item.steps?.length)) throw new Error('Select at least one complete case.');
      const next = { id: crypto.randomUUID(), workbook: message.workbook, cases: message.cases, index: 0, step: 0, results: [], evidence: [], draft: {}, startedAt: new Date().toISOString() };
      return publish(tab.id, next, { [tabKey(tab.id)]: next.id });
    }
    if (message.type === 'get-evidence') return run?.evidence.find(item => item.id === message.id) ?? null;
    const activeCase = current(run);
    if (!activeCase || run.id !== message.runId || activeCase.id !== message.caseId) throw new Error('This case is no longer active.');
    if (message.type === 'capture') return capture(tab, run);
    if (message.type === 'step') {
      if (run.step !== message.from) throw new Error('The current step changed.');
      run.step = Math.min(activeCase.steps.length, Math.max(0, run.step + (message.back ? -1 : 1)));
    } else if (message.type === 'draft') {
      if (typeof message.actual === 'string' && (message.status === undefined || message.actual !== (run.draft.actual ?? ''))) {
        run.draft.actual = message.actual.slice(0, 4000);
        delete run.draft.actualFromExpected;
      }
      if (verdicts.includes(message.status) || message.status === '') setDraftVerdict(run, message.status);
    } else if (message.type === 'save') {
      const copied = message.status === 'PASS' && run.draft.actualFromExpected && message.actual === run.draft.actual;
      let actual = typeof message.actual === 'string' ? message.actual.trim().slice(0, 4000) : '';
      if (copied) actual = run.draft.actual;
      const evidence = run.evidence.filter(item => item.caseId === activeCase.id).map(item => item.id);
      if (!actual || !verdicts.includes(message.status)) throw new Error('Enter Actual Result and choose a status.');
      if (['PASS', 'FAIL'].includes(message.status) && run.step < activeCase.steps.length) throw new Error('Finish the case steps before saving PASS or FAIL.');
      if (message.status === 'FAIL' && !evidence.length) throw new Error('Capture evidence before saving FAIL.');
      run.results.push({ caseId: activeCase.id, status: message.status, actual, evidence, ...(copied ? { actualSource: 'Expected Result' } : {}), at: new Date().toISOString() });
      run.index++;
      run.step = 0;
      run.draft = {};
    } else throw new Error('Unknown QA command.');
    return publish(tab.id, run);
  });
}

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (sender.id !== chrome.runtime.id || !['get-run', 'start', 'get-evidence', 'get-capture-check', 'capture', 'step', 'draft', 'save'].includes(message?.type)) return false;
  handle(message, sender).then(value => respond({ value }), error => respond({ error: error.message }));
  return true;
});

chrome.commands.onCommand.addListener((command, candidate) => {
  if (!['capture-evidence', 'draft-pass', 'draft-fail'].includes(command)) return;
  (async () => {
    const tab = qaTab(candidate ?? (await chrome.tabs.query({ active: true, lastFocusedWindow: true }))[0]);
    await exclusive(tab.id, async () => {
      const run = await load(tab.id);
      if (command === 'capture-evidence') {
        if (current(run)) await capture(tab, run);
        else await chrome.storage.local.set({ [diagnosticKey(tab.id)]: await takeScreenshot(tab) });
      }
      else {
        if (!current(run)) return;
        setDraftVerdict(run, command === 'draft-pass' ? 'PASS' : 'FAIL');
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
