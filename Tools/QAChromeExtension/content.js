(() => {
  const host = document.createElement('div');
  host.style.cssText = 'all:initial;position:fixed;z-index:1300;display:none;pointer-events:none';
  const root = host.attachShadow({ mode: 'open' });
  const styles = document.createElement('style');
  styles.textContent = `
    :host { color-scheme:light dark; --ink:light-dark(#142e26,#e4f4eb); --paper:light-dark(#fff,#20362b); --mint:light-dark(#e7f6ef,#253f32); --line:light-dark(#80ac9a,#629380); color:var(--ink); font:13px/1.35 system-ui,sans-serif; }
    * { box-sizing:border-box; } [hidden] { display:none !important; }
    .strip { display:flex; align-items:center; gap:5px; width:100%; height:100%; min-width:0; padding:2px 5px; border:1px solid var(--line); border-radius:6px; background:var(--mint); pointer-events:auto; }
    .step { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    b, small { white-space:nowrap; } small { font-size:11px; }
    button, select, textarea { color:inherit; font:inherit; border:1px solid var(--line); background:var(--paper); border-radius:5px; }
    button { padding:3px 6px; white-space:nowrap; cursor:pointer; }
    button:disabled { opacity:.55; }
    .panel { position:absolute; inset:calc(100% + 4px) 0 auto auto; width:min(100%,560px); max-height:65vh; overflow:auto; padding:10px; border:1px solid var(--line); border-radius:7px; background:var(--paper); pointer-events:auto; }
    .panel p { margin:0 0 6px; white-space:pre-wrap; } .panel label { display:block; margin-bottom:6px; }
    textarea { display:block; width:100%; margin-top:3px; padding:5px; } .actions { display:flex; align-items:center; flex-wrap:wrap; gap:5px; margin-top:5px; }
    [role=alert] { color:light-dark(#9b2540,#ffaec0); }
    @container (max-width:500px) { .counter { display:none; } }
  `;
  root.append(styles);
  const frame = document.createElement('div');
  frame.style.cssText = 'height:100%;container-type:inline-size;position:relative';
  frame.innerHTML = `
    <div class="strip" role="group" aria-label="360 Plus QA runner">
      <b data-case></b><small class="counter" data-count></small><span class="step" data-step></span>
      <button type="button" data-back aria-label="Previous QA step">‹</button>
      <button type="button" data-next>Next</button>
      <button type="button" data-result>Result</button>
      <button type="button" data-search>Search</button>
    </div>
    <form class="panel" hidden aria-label="QA result">
      <p data-title></p><p data-data hidden></p><p data-expected></p>
      <label>Actual Result <textarea rows="3" maxlength="4000"></textarea></label>
      <label>Status <select><option>PASS</option><option>FAIL</option><option>NOT TESTED</option></select></label>
      <p data-evidence></p><p role="alert" hidden></p>
      <div class="actions"><button type="button" data-capture>Capture evidence</button><button type="submit">Save and advance</button><button type="button" data-close>Close</button></div>
    </form>`;
  root.append(frame);
  document.documentElement.append(host);
  const find = selector => root.querySelector(selector);
  const form = find('form');
  const actual = find('textarea');
  const status = find('select');
  let run;
  let caseId;
  let nativeSearch = false;
  let fallbackSearch = false;
  let polling = false;
  let mayRender = false;
  let lastError = '';
  let draftTimer;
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
  function stripBounds(search) {
    const centerY = search.top + search.height / 2;
    const onHeaderRow = rect => rect.width > 0 && rect.top <= centerY && rect.bottom >= centerY;
    const logo = [...document.querySelectorAll('img[alt="Logo"]')]
      .map(element => element.getBoundingClientRect())
      .find(rect => onHeaderRow(rect) && rect.right <= search.left);
    const fullscreen = [...document.querySelectorAll('button[aria-label="Fullscreen"], button[aria-label="Exit Fullscreen"]')]
      .map(element => element.getBoundingClientRect())
      .filter(rect => onHeaderRow(rect) && rect.left >= search.right)
      .sort((a, b) => a.left - b.left)[0];
    if (!logo || !fullscreen) return search;
    const gap = 12;
    const left = logo.right + gap;
    const right = fullscreen.left - gap;
    if (left > search.left || right < search.right) return search;
    return { left, width: right - left };
  }
  function layout() {
    const show = current() && !nativeSearch && !document.fullscreenElement && !document.webkitFullscreenElement;
    if (!show) { host.style.display = 'none'; return; }
    const rect = searchAnchor()?.getBoundingClientRect();
    if (!rect || rect.height < 18 || rect.height > 75 || rect.width < 210 || rect.width > innerWidth * .9 || rect.top < 0 || rect.top > 100) {
      host.style.display = 'none';
      return;
    }
    const strip = stripBounds(rect);
    host.style.left = `${strip.left}px`;
    host.style.top = `${rect.top}px`;
    host.style.width = `${strip.width}px`;
    host.style.height = `${rect.height}px`;
    host.style.display = 'block';
  }
  function render() {
    const item = current();
    if (!item) { host.style.display = 'none'; return; }
    if (item.id !== caseId) {
      clearTimeout(draftTimer);
      caseId = item.id;
      actual.value = run.draft.actual ?? '';
      form.hidden = true;
      lastError = '';
    } else if (root.activeElement !== actual) actual.value = run.draft.actual ?? actual.value;
    if (root.activeElement !== status) status.value = run.draft.status ?? '';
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
    const evidence = run.evidence.filter(entry => entry.caseId === item.id);
    find('[data-evidence]').textContent = evidence.length ? `Evidence: ${evidence.map(entry => entry.id).join(', ')}` : 'Evidence: none captured';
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
  async function step(back) {
    const from = run.step;
    await invoke('step', { from, back });
    if (current() && run.step === current().steps.length) { form.hidden = false; actual.focus(); }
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

  find('[data-back]').addEventListener('click', () => step(true));
  find('[data-next]').addEventListener('click', () => step(false));
  find('[data-result]').addEventListener('click', () => { form.hidden = !form.hidden; if (!form.hidden) actual.focus(); });
  find('[data-close]').addEventListener('click', () => { form.hidden = true; });
  find('[data-search]').addEventListener('click', () => {
    const button = nativeButton();
    if (!button) return;
    setSearch(true);
    button.click();
    fallbackSearch = true;
    searchAnchor()?.querySelector('input')?.focus();
  });
  find('[data-capture]').addEventListener('click', () => invoke('capture'));
  actual.addEventListener('input', () => {
    clearTimeout(draftTimer);
    draftTimer = setTimeout(() => invoke('draft', { actual: actual.value }), 280);
  });
  status.addEventListener('change', async () => {
    clearTimeout(draftTimer);
    const save = form.querySelector('button[type="submit"]');
    save.disabled = status.disabled = true;
    try { await invoke('draft', { status: status.value, actual: actual.value }); }
    finally { save.disabled = status.disabled = false; }
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    clearTimeout(draftTimer);
    invoke('save', { actual: actual.value, status: status.value });
  });
  window.addEventListener('keydown', event => {
    if (!current()) return;
    if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
      fallbackSearch = false;
      setSearch(true);
    } else if (event.key === 'Escape' && nativeSearch) {
      fallbackSearch = false;
      setTimeout(() => setSearch(false), 0);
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
    if (message.type === 'capture-context') respond({ fullscreen: Boolean(document.fullscreenElement || document.webkitFullscreenElement) });
  });
  const observer = new MutationObserver(() => {
    if (!current() || mayRender) return;
    mayRender = true;
    requestAnimationFrame(() => { mayRender = false; layout(); });
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  window.addEventListener('resize', layout);
  document.addEventListener('fullscreenchange', layout);
  document.addEventListener('webkitfullscreenchange', layout);
  invoke('get-run');
})();
