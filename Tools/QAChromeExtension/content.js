(() => {
  const host = document.createElement('div');
  host.style.cssText = 'all:initial;position:fixed;z-index:900;display:none;pointer-events:none';
  const root = host.attachShadow({ mode: 'open' });
  const styles = document.createElement('style');
  styles.textContent = `
    .qa-root { color-scheme:light dark; --ink:light-dark(#172a25,#eaf5ef); --paper:light-dark(#fff,#142820); --mint:light-dark(#e7f6ef,#253f32); --line:light-dark(#80ac9a,#629380); --accent:light-dark(#07594c,#a5e7d0); --on-accent:light-dark(#fff,#142820); position:relative; height:100%; color:var(--ink); font:14px/1.4 system-ui,sans-serif; }
    * { box-sizing:border-box; } [hidden] { display:none !important; }
    .strip { display:flex; align-items:center; gap:5px; width:100%; height:100%; min-width:0; padding:2px 5px; border:1px solid var(--line); border-radius:6px; background:var(--mint); pointer-events:auto; }
    .step { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    b, small { white-space:nowrap; } small { font-size:11px; }
    button, textarea, input { color:inherit; font:inherit; border:1px solid var(--line); background:var(--paper); border-radius:5px; }
    button { padding:3px 6px; white-space:nowrap; cursor:pointer; }
    button:disabled { opacity:.55; }
    button[aria-pressed=true], .primary { background:var(--accent); color:var(--on-accent); border-color:var(--accent); }
    :focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
    .panel { position:fixed; top:var(--panel-top); right:var(--panel-right); width:min(calc(100vw - 24px),560px); max-height:65vh; overflow:auto; padding:12px; border:1px solid var(--line); border-radius:7px; background:var(--paper); pointer-events:auto; }
    .panel p { margin:0 0 6px; white-space:pre-wrap; } .panel label { display:block; margin-bottom:6px; }
    textarea, input { display:block; width:100%; margin-top:3px; padding:5px; } .actions, .choices { display:flex; align-items:center; flex-wrap:wrap; gap:5px; margin:5px 0; }
    fieldset { min-width:0; margin:0 0 8px; padding:0; border:0; } legend { font-weight:650; }
    summary { cursor:pointer; width:fit-content; } .hint { font-size:12px; }
    [role=alert] { color:light-dark(#9b2540,#ffaec0); }
    .compact .counter, .compact .wide-control { display:none; }
  `;
  root.append(styles);
  const frame = document.createElement('div');
  frame.className = 'qa-root';
  frame.innerHTML = `
    <div class="strip" role="group" aria-label="360 Plus QA runner">
      <b data-case></b><small class="counter" data-count></small><span class="step" data-step></span>
      <button type="button" data-back aria-label="Previous QA step">‹</button>
      <button type="button" data-next>Next</button>
      <button type="button" data-result>Result</button>
      <button type="button" data-search>Search</button>
      <button type="button" data-clean class="wide-control" title="Hide QA for a clean view. Press Escape to restore it.">Clean view</button>
    </div>
    <form class="panel" hidden aria-label="QA result">
      <p data-title></p><p data-data hidden></p><p data-expected></p>
      <fieldset><legend>Status</legend>
        <div class="choices"><button type="button" data-verdict="PASS" aria-pressed="false">PASS</button><button type="button" data-verdict="FAIL" aria-pressed="false">FAIL</button><button type="button" data-verdict="NOT TESTED" aria-pressed="false">NOT TESTED</button></div>
        <details data-more><summary>More statuses</summary><div class="choices"><button type="button" data-verdict="BLOCKED" aria-pressed="false">BLOCKED</button><button type="button" data-verdict="SKIPPED_ACTIVE_BUG" aria-pressed="false">SKIPPED_ACTIVE_BUG</button><button type="button" data-verdict="NEEDS CLARIFICATION" aria-pressed="false">NEEDS CLARIFICATION</button></div></details>
      </fieldset>
      <label>Actual Result <textarea data-field="actual" rows="3" maxlength="4000"></textarea></label>
      <p class="hint" data-copied hidden>Copied from Expected Result. You can edit it.</p>
      <label data-reason hidden>Reason (required) <textarea data-field="reason" rows="2" maxlength="1000"></textarea></label>
      <label data-bug hidden>Active Azure DevOps bug ID (required) <input data-field="bugId" inputmode="numeric" maxlength="30"></label>
      <p data-evidence></p><p class="hint" data-draft role="status"></p><p role="alert" hidden></p>
      <div class="actions"><button type="button" data-capture>Capture evidence</button><button type="button" data-save-draft>Save draft</button><button type="submit" class="primary">Save and advance</button><button type="button" data-clean>Clean view</button><button type="button" data-close>Close</button></div>
    </form>`;
  root.append(frame);
  document.documentElement.append(host);
  const find = selector => root.querySelector(selector);
  const form = find('form');
  const actual = find('[data-field="actual"]');
  const reason = find('[data-field="reason"]');
  const bugId = find('[data-field="bugId"]');
  const draftFields = { actual, reason, bugId };
  const verdictButtons = [...root.querySelectorAll('[data-verdict]')];
  const supportedPrimary = ['PASS', 'FAIL', 'NOT TESTED'];
  const executed = ['PASS', 'FAIL'];
  let run;
  let caseId;
  let runId;
  let nativeSearch = false;
  let fallbackSearch = false;
  let polling = false;
  let mayRender = false;
  let lastError = '';
  let draftTimer;
  let dirty = {};
  let draftSend;
  let sending = {};
  let saveState = '';
  let manualClean = false;
  let cleanTrigger;
  let capture;
  const current = () => run?.cases[run.index];

  function nativeButton() { return document.getElementById('smartsearch-esc-button'); }
  function searchAnchor() {
    const trigger = nativeButton();
    let parent = trigger?.parentElement;
    while (parent && parent !== document.body) {
      if (parent.querySelector('input')) return parent;
      parent = parent.parentElement;
    }
    return null;
  }
  function stripBounds(anchor, search) {
    const centerY = search.top + search.height / 2;
    const onHeaderRow = rect => rect.width > 0 && rect.top <= centerY && rect.bottom >= centerY;
    const logo = [...document.querySelectorAll('img[alt="Logo"]')].find(element => {
      const rect = element.getBoundingClientRect();
      return onHeaderRow(rect) && rect.right <= search.left;
    });
    const fullscreen = [...document.querySelectorAll('button[aria-label="Fullscreen"], button[aria-label="Exit Fullscreen"]')].find(element => {
      const rect = element.getBoundingClientRect();
      return onHeaderRow(rect) && rect.left >= search.right;
    });
    if (!logo || !fullscreen) return search;
    let header = anchor.parentElement;
    while (header && (!header.contains(logo) || !header.contains(fullscreen))) header = header.parentElement;
    if (!header || header.getBoundingClientRect().height > 140) return search;
    const gap = 12;
    let left = logo.getBoundingClientRect().right + gap;
    let right = fullscreen.getBoundingClientRect().left - gap;
    const obstacles = [...header.querySelectorAll('button, a, input, select, [role="button"], time, span, div')];
    for (const element of obstacles) {
      if (anchor.contains(element)) continue;
      const control = element.matches('button, a, input, select, [role="button"], time') ||
        (!element.childElementCount && /^\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AP]M)?$/i.test(element.textContent.trim()));
      if (!control) continue;
      const rect = element.getBoundingClientRect();
      if (!onHeaderRow(rect) || getComputedStyle(element).visibility !== 'visible' || rect.right < left || rect.left > right) continue;
      if (rect.right <= search.left) left = Math.max(left, rect.right + gap);
      else if (rect.left >= search.right) right = Math.min(right, rect.left - gap);
      else return null;
    }
    if (left > search.left || right < search.right) return search;
    return { left, width: right - left };
  }
  function layout() {
    const show = current() && !nativeSearch && !manualClean && !capture && !inFullscreen();
    if (!show) { host.style.display = 'none'; return; }
    const anchor = searchAnchor();
    const rect = anchor?.getBoundingClientRect();
    if (!rect || rect.height < 18 || rect.height > 75 || rect.width < 250 || rect.width > innerWidth * .9 || rect.top < 0 || rect.top > 100) {
      host.style.display = 'none';
      return;
    }
    const strip = stripBounds(anchor, rect);
    if (!strip) { host.style.display = 'none'; return; }
    host.style.left = `${strip.left}px`;
    host.style.top = `${rect.top}px`;
    host.style.width = `${strip.width}px`;
    host.style.height = `${rect.height}px`;
    frame.style.setProperty('--panel-top', `${rect.bottom + 4}px`);
    const outside = innerWidth - strip.left - strip.width;
    const maxRight = Math.max(12, innerWidth - 572);
    frame.style.setProperty('--panel-right', `${Math.min(maxRight, Math.max(12, outside))}px`);
    frame.classList.toggle('compact', strip.width < 560);
    host.style.display = 'block';
  }
  function inFullscreen() { return Boolean(document.fullscreenElement || document.webkitFullscreenElement); }
  function renderDraft() {
    if (!current()) return;
    const draft = { ...run.draft, ...sending, ...dirty };
    for (const [key, input] of Object.entries(draftFields)) {
      if (root.activeElement !== input) input.value = draft[key] ?? '';
    }
    for (const button of verdictButtons) button.setAttribute('aria-pressed', String(button.dataset.verdict === draft.status));
    find('[data-reason]').hidden = !draft.status || executed.includes(draft.status);
    find('[data-bug]').hidden = draft.status !== 'SKIPPED_ACTIVE_BUG';
    find('[data-copied]').hidden = !draft.actualFromExpected || 'actual' in dirty || 'actual' in sending;
    const message = saveState || (run.draft.updatedAt ? 'Draft saved' : '');
    const feedback = find('[data-draft]');
    if (feedback.textContent !== message) feedback.textContent = message;
  }
  function render() {
    const item = current();
    if (!item) { host.style.display = 'none'; caseId = undefined; return; }
    if (item.id !== caseId || run.id !== runId) {
      clearTimeout(draftTimer);
      if (run.id !== runId) manualClean = false;
      caseId = item.id;
      runId = run.id;
      dirty = {};
      sending = {};
      saveState = '';
      for (const [key, input] of Object.entries(draftFields)) input.value = run.draft[key] ?? '';
      find('[data-more]').open = Boolean(run.draft.status && !supportedPrimary.includes(run.draft.status));
      form.hidden = true;
      lastError = '';
    }
    renderDraft();
    const text = item.steps[run.step] ?? 'Record Actual Result and status.';
    find('[data-case]').textContent = `QA ${item.id.split('-').at(-1)}`;
    find('[data-case]').title = item.id;
    find('[data-count]').textContent = `${run.index + 1}/${run.cases.length} · ${Math.min(run.step + 1, item.steps.length)}/${item.steps.length}`;
    find('[data-step]').textContent = text;
    find('[data-step]').title = text;
    find('[data-back]').disabled = run.step === 0;
    find('[data-next]').hidden = run.step >= item.steps.length;
    find('[data-next]').textContent = run.step === item.steps.length - 1 ? 'Finish steps' : 'Next';
    find('[data-title]').textContent = `${item.id} · ${item.title}\n${text}`;
    find('[data-data]').hidden = !item.data || item.data === '-';
    find('[data-data]').textContent = `Test Data: ${item.data}`;
    find('[data-expected]').textContent = `Expected Result:\n${item.expected}`;
    const evidence = run.evidence.filter(entry => entry.caseId === item.id && entry.review?.status !== 'excluded');
    const pending = evidence.filter(entry => entry.review?.status !== 'approved').length;
    find('[data-evidence]').textContent = evidence.length ? `Evidence: ${evidence.length} attached${pending ? ` · ${pending} need review in the Chrome popup` : ''}` : 'Evidence: none captured';
    const alert = find('[role="alert"]');
    alert.hidden = !lastError;
    alert.textContent = lastError;
    layout();
  }
  function errorMessage(error) {
    lastError = String(error.message ?? error);
    if (!nativeSearch) form.hidden = false;
    render();
  }
  async function send(type, fields = {}) {
    const response = await chrome.runtime.sendMessage({ type, runId: run?.id, caseId: current()?.id, ...fields });
    if (response?.error) throw new Error(response.error);
    if (response && 'value' in response) { run = response.value; render(); }
  }
  function invoke(type, fields) { return send(type, fields).catch(errorMessage); }
  async function flushDraft() {
    clearTimeout(draftTimer);
    while (current() && (draftSend || Object.keys(dirty).length)) {
      if (!draftSend) {
        const patch = dirty;
        const savingCase = caseId;
        dirty = {};
        sending = patch;
        saveState = 'Saving draft…';
        renderDraft();
        draftSend = send('draft', patch).then(() => {
          saveState = Object.keys(dirty).length ? 'Unsaved changes' : 'Draft saved';
        }).catch(error => {
          if (caseId === savingCase) dirty = { ...patch, ...dirty };
          saveState = 'Draft not saved · Retry Save draft';
          throw error;
        }).finally(() => {
          sending = {};
          draftSend = undefined;
          renderDraft();
        });
      }
      await draftSend;
    }
  }
  function editDraft(patch, immediate = false) {
    clearTimeout(draftTimer);
    clearError();
    dirty = { ...dirty, ...patch };
    saveState = 'Unsaved changes';
    renderDraft();
    if (immediate) flushDraft().catch(errorMessage);
    else draftTimer = setTimeout(() => flushDraft().catch(errorMessage), 280);
  }
  function clearError() {
    lastError = '';
    find('[role="alert"]').hidden = true;
    for (const element of root.querySelectorAll('[aria-invalid]')) element.removeAttribute('aria-invalid');
  }
  async function step(back) {
    try {
      await flushDraft();
      await send('step', { from: run.step, back });
      if (current() && run.step === current().steps.length) { form.hidden = false; focusResult(); }
    } catch (error) { errorMessage(error); }
  }
  function setSearch(open) {
    nativeSearch = open;
    layout();
    if (!open || polling) return;
    polling = true;
    const until = Date.now() + 900;
    const check = () => {
      if (!nativeSearch || !current()) { polling = false; return; }
      const button = nativeButton();
      const box = searchAnchor();
      const field = box?.querySelector('input');
      const shortcutVisible = /ctrl\s*k|cmd\s*k/i.test(button?.textContent ?? '');
      if (Date.now() > until && shortcutVisible && document.activeElement !== field) {
        polling = false;
        setSearch(false);
      } else setTimeout(check, 200);
    };
    setTimeout(check, 200);
  }

  function focusResult() { (verdictButtons.find(button => button.getAttribute('aria-pressed') === 'true') ?? verdictButtons[0]).focus(); }
  function closeResult() {
    form.hidden = true;
    find('[data-result]').focus();
    flushDraft().catch(errorMessage);
  }
  function captureError() {
    const credentialRoute = /\/(?:login|log-in|signin|sign-in|oauth2?|reset-password|change-password)(?:\/|$)/i.test(location.pathname);
    const credentialField = [...document.querySelectorAll('input[type="password"]')]
      .some(input => input.getClientRects().length && getComputedStyle(input).visibility === 'visible');
    if (credentialRoute || credentialField) return 'Capture is disabled on credential screens.';
    if (document.visibilityState !== 'visible') return 'Make the QA tab visible before capturing.';
    return '';
  }
  function restoreCapture(id) {
    if (capture?.id !== id) return;
    clearTimeout(capture.timer);
    capture = undefined;
    layout();
  }
  function prepareCapture(id, respond) {
    const error = captureError();
    if (error || capture) { respond({ error: error || 'Another capture is already running.' }); return false; }
    capture = { id, timer: setTimeout(() => restoreCapture(id), 8000) };
    layout();
    const deadline = setTimeout(() => {
      restoreCapture(id);
      respond({ error: 'Chrome did not paint the clean frame. Capture again.' });
    }, 1500);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (capture?.id !== id) return;
      clearTimeout(deadline);
      const viewError = captureError();
      if (viewError) { restoreCapture(id); respond({ error: viewError }); }
      else respond({ ready: true, fullscreen: inFullscreen() });
    }));
    return true;
  }
  function rejectResult(message, control) {
    errorMessage(message);
    control.setAttribute('aria-invalid', 'true');
    control.focus();
  }

  find('[data-back]').addEventListener('click', () => step(true));
  find('[data-next]').addEventListener('click', () => step(false));
  find('[data-result]').addEventListener('click', () => { if (form.hidden) { form.hidden = false; focusResult(); } else closeResult(); });
  find('[data-close]').addEventListener('click', closeResult);
  for (const button of root.querySelectorAll('[data-clean]')) button.addEventListener('click', () => {
    manualClean = true;
    cleanTrigger = button;
    layout();
    flushDraft().catch(errorMessage);
  });
  find('[data-search]').addEventListener('click', () => {
    const button = nativeButton();
    if (!button) return;
    setSearch(true);
    button.click();
    fallbackSearch = true;
    searchAnchor()?.querySelector('input')?.focus();
  });
  find('[data-capture]').addEventListener('click', async () => {
    try { await flushDraft(); await send('capture'); } catch (error) { errorMessage(error); }
  });
  find('[data-save-draft]').addEventListener('click', () => {
    if (!draftSend && !Object.keys(dirty).length && !run.draft.updatedAt) return;
    flushDraft().catch(errorMessage);
  });
  for (const [field, input] of Object.entries(draftFields)) {
    input.addEventListener('input', () => editDraft({ [field]: input.value }));
    input.addEventListener('blur', () => flushDraft().catch(errorMessage));
  }
  for (const button of verdictButtons) button.addEventListener('click', () => editDraft({ status: button.dataset.verdict }, true));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const submit = find('button[type="submit"]');
    if (submit.disabled) return;
    submit.disabled = true;
    clearError();
    const initialCase = caseId;
    try {
      await flushDraft();
      if (initialCase !== caseId) return;
      const status = run.draft.status;
      const verdict = verdictButtons.find(button => button.dataset.verdict === status);
      if (!verdict) return rejectResult('Choose a status.', verdictButtons[0]);
      if (executed.includes(status) && !actual.value.trim()) return rejectResult('Enter Actual Result.', actual);
      if (!executed.includes(status) && !reason.value.trim()) return rejectResult('Enter a reason for this status.', reason);
      if (status === 'SKIPPED_ACTIVE_BUG' && !/^[1-9]\d*$/.test(bugId.value.trim())) return rejectResult('Enter the linked active Azure DevOps bug ID.', bugId);
      if (status === 'FAIL' && !run.evidence.some(entry => entry.caseId === caseId && entry.review?.status !== 'excluded')) {
        return rejectResult('Capture evidence before saving FAIL.', find('[data-capture]'));
      }
      await send('save', { status, actual: actual.value, reason: reason.value, bugId: bugId.value });
      if (current()) find('[data-next]').focus();
    } catch (error) { errorMessage(error); }
    finally { submit.disabled = false; }
  });
  window.addEventListener('keydown', event => {
    if (!current()) return;
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
      fallbackSearch = false;
      setSearch(true);
    } else if (event.key === 'Escape' && nativeSearch) {
      fallbackSearch = false;
      setTimeout(() => setSearch(false), 0);
    } else if (event.key === 'Escape' && manualClean && !inFullscreen()) {
      manualClean = false;
      layout();
      cleanTrigger?.focus();
    } else if (event.key === 'Escape' && !form.hidden && form.contains(root.activeElement)) {
      closeResult();
    }
  }, true);
  document.addEventListener('pointerdown', event => {
    if (!nativeSearch || !fallbackSearch || event.target.closest('#smartsearch-esc-button') || searchAnchor()?.contains(event.target)) return;
    fallbackSearch = false;
    setTimeout(() => setSearch(false), 0);
  }, true);
  chrome.runtime.onMessage.addListener((message, sender, respond) => {
    if (sender.id !== chrome.runtime.id) return;
    if (message.type === 'run-updated') { run = message.run; render(); }
    if (message.type === 'qa-error') errorMessage(message.error);
    if (message.type === 'flush-run-draft') {
      if (run?.id !== message.runId) { respond({ error: 'The current run changed. Reopen the QA Runner popup.' }); return false; }
      flushDraft().then(() => respond({ ok: true }), error => respond({ error: error.message }));
      return true;
    }
    if (message.type === 'prepare-capture') return prepareCapture(message.captureId, respond);
    if (message.type === 'check-capture') respond({ ready: capture?.id === message.captureId && !captureError() && host.style.display === 'none', fullscreen: inFullscreen() });
    if (message.type === 'restore-capture') { restoreCapture(message.captureId); respond({ ok: true }); }
  });
  const observer = new MutationObserver(() => {
    if (!current() || mayRender) return;
    mayRender = true;
    requestAnimationFrame(() => { mayRender = false; layout(); });
  });
  observer.observe(document.documentElement, { childList: true, characterData: true, subtree: true });
  window.addEventListener('resize', layout);
  document.addEventListener('fullscreenchange', layout);
  document.addEventListener('webkitfullscreenchange', layout);
  invoke('get-run');
})();
