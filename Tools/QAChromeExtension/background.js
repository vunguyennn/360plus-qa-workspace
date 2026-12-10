const qaOrigin = 'https://qaweb360plus.360awareqa.com';
const executed = ['PASS', 'FAIL'];
const dispositions = ['NOT TESTED', 'BLOCKED', 'SKIPPED_ACTIVE_BUG', 'NEEDS CLARIFICATION'];
const verdicts = [...executed, ...dispositions];
const queue = new Map();
const tabKey = tabId => `run-for-tab:${tabId}`;
const historyKey = tabId => `previous-runs-for-tab:${tabId}`;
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

async function previousRunIds(tabId) {
  const key = historyKey(tabId);
  return (await chrome.storage.local.get(key))[key] ?? [];
}

async function listPreviousRuns(tabId) {
  const keys = (await previousRunIds(tabId)).map(runKey);
  if (!keys.length) return [];
  const records = await chrome.storage.local.get(keys);
  return keys.flatMap(key => {
    const run = records[key];
    return run ? [{ id: run.id, workbook: run.workbook, saved: run.results.length, total: run.cases.length, activeCaseId: current(run)?.id }] : [];
  });
}

async function switchRun(tabId, currentRun, nextRun, previousIds) {
  const ids = previousIds.filter(id => id !== nextRun.id && id !== currentRun?.id);
  if (currentRun) ids.unshift(currentRun.id);
  return publish(tabId, nextRun, { [tabKey(tabId)]: nextRun.id, [historyKey(tabId)]: ids });
}

function publicRun(run) {
  return run && { ...run, evidence: run.evidence.map(({ image, url, ...metadata }) => metadata) };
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

async function publish(tabId, run, extra = {}) {
  await chrome.storage.local.set({ [runKey(run.id)]: run, ...extra });
  await chrome.tabs.sendMessage(tabId, { type: 'run-updated', run: publicRun(run) }).catch(() => {});
  return publicRun(run);
}

async function takeScreenshot(tab) {
  let switchedTab = false;
  const trackActivation = event => {
    if (event.windowId === tab.windowId && event.tabId !== tab.id) switchedTab = true;
  };
  const verify = async () => {
    const [active] = await chrome.tabs.query({ active: true, windowId: tab.windowId });
    if (switchedTab || qaTab(active).id !== tab.id || active.url !== tab.url) throw new Error('The 360 Plus tab changed. Capture again.');
  };
  const captureId = crypto.randomUUID();
  const message = type => chrome.tabs.sendMessage(tab.id, { type, captureId }, { frameId: 0 });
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

async function capture(tab, run) {
  const activeCase = current(run);
  if (!activeCase) throw new Error('Select an active case before capturing evidence.');
  const screenshot = await takeScreenshot(tab);
  const id = `${activeCase.id}-EV-${run.evidence.length + 1}`;
  run.evidence.push({ id, caseId: activeCase.id, step: Math.min(run.step + 1, activeCase.steps.length), ...screenshot });
  return publish(tab.id, run);
}

async function handle(message, sender) {
  const tab = qaTab(sender.tab ?? await chrome.tabs.get(message.tabId));
  const switching = message.type === 'start' || message.type === 'resume-run';
  if (switching && message.pause === true) {
    // The content script writes drafts through this worker, so wait before taking the tab lock.
    let ready;
    try { ready = await chrome.tabs.sendMessage(tab.id, { type: 'flush-run-draft', runId: message.expectedRunId }, { frameId: 0 }); }
    catch { throw new Error('Reload the QA tab before pausing its current run.'); }
    if (!ready?.ok) throw new Error(ready?.error || 'The current draft could not be saved.');
  }
  return exclusive(tab.id, async () => {
    const run = await load(tab.id);
    if (message.type === 'get-previous-runs') return listPreviousRuns(tab.id);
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
      if ((message.expectedRunId ?? null) !== (run?.id ?? null)) throw new Error('The current run changed. Reopen the QA Runner popup.');
      if (current(run) && message.pause !== true) throw new Error('Pause the active run before switching to another.');
      const previousIds = await previousRunIds(tab.id);
      if (message.type === 'resume-run') {
        if (!previousIds.includes(message.id)) throw new Error('That saved run is unavailable in this tab.');
        const key = runKey(message.id);
        const previous = (await chrome.storage.local.get(key))[key];
        if (!previous) throw new Error('That saved run is no longer available.');
        return switchRun(tab.id, run, previous, previousIds);
      }
      if (!message.cases?.length || message.cases.some(item => !item.id || !item.steps?.length)) throw new Error('Select at least one complete case.');
      const next = { id: crypto.randomUUID(), workbook: message.workbook, cases: message.cases, index: 0, step: 0, results: [], evidence: [], draft: {}, startedAt: new Date().toISOString() };
      return switchRun(tab.id, run, next, previousIds);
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
      if (typeof message.reason === 'string') run.draft.reason = message.reason.slice(0, 1000);
      if (typeof message.bugId === 'string') run.draft.bugId = message.bugId.slice(0, 30);
      if (verdicts.includes(message.status) || message.status === '') setDraftVerdict(run, message.status);
      run.draft.updatedAt = new Date().toISOString();
    } else if (message.type === 'save') {
      const copied = message.status === 'PASS' && run.draft.actualFromExpected && message.actual === run.draft.actual;
      let actual = typeof message.actual === 'string' ? message.actual.trim().slice(0, 4000) : '';
      if (copied) actual = run.draft.actual;
      const reason = typeof message.reason === 'string' ? message.reason.trim().slice(0, 1000) : '';
      const bugId = typeof message.bugId === 'string' ? message.bugId.trim().slice(0, 30) : '';
      const evidence = run.evidence.filter(item => item.caseId === activeCase.id && item.review?.status !== 'excluded').map(item => item.id);
      if (!verdicts.includes(message.status)) throw new Error('Choose a status.');
      if (executed.includes(message.status) && !actual) throw new Error('Enter Actual Result.');
      if (executed.includes(message.status) && run.step < activeCase.steps.length) throw new Error('Finish the case steps before saving PASS or FAIL.');
      if (message.status === 'FAIL' && !evidence.length) throw new Error('Capture evidence before saving FAIL.');
      if (dispositions.includes(message.status) && !reason) throw new Error('Enter a reason for this status.');
      if (message.status === 'SKIPPED_ACTIVE_BUG' && !/^[1-9]\d*$/.test(bugId)) throw new Error('Enter the linked active Azure DevOps bug ID.');
      run.results.push({ caseId: activeCase.id, status: message.status, actual, evidence, ...(dispositions.includes(message.status) ? { reason } : {}), ...(message.status === 'SKIPPED_ACTIVE_BUG' ? { bugId } : {}), ...(copied ? { actualSource: 'Expected Result' } : {}), at: new Date().toISOString() });
      run.index++;
      run.step = 0;
      run.draft = {};
    } else throw new Error('Unknown QA command.');
    return publish(tab.id, run);
  });
}

chrome.runtime.onMessage.addListener((message, sender, respond) => {
  if (sender.id !== chrome.runtime.id || !['get-run', 'start', 'resume-run', 'get-previous-runs', 'get-evidence', 'get-capture-check', 'capture', 'step', 'draft', 'save', 'review-evidence', 'export-evidence', 'export-run'].includes(message?.type)) return false;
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
