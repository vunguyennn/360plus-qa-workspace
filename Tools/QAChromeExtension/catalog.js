(() => {
  // Workbooks come from catalog/index.json, so adding one needs no code change.
  const cleanPath = value => value.replace(/\/+$/, '') || '/';
  const escape = value => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  function pathPattern(pattern) {
    const wildcard = pattern.endsWith('/*');
    const base = cleanPath(wildcard ? pattern.slice(0, -2) : pattern);
    const source = base.split('/').map(part => part === ':id' ? '\\d+' : escape(part)).join('/');
    return new RegExp(`^${source}${wildcard ? '(?:/.*)?' : ''}$`);
  }
  const matches = (entry, pathname) => entry.paths.some(pattern => pathPattern(pattern).test(cleanPath(pathname)));

  async function request(type, fields = {}) {
    const response = await chrome.runtime.sendMessage({ type, ...fields });
    if (response?.error) throw new Error(response.error);
    if (!response || !('value' in response)) throw new Error('Reload the QA tab and try again.');
    return response.value;
  }

  async function loadCases(workbookId) {
    const [{ readWorkbook }, bytes] = await Promise.all([
      import(chrome.runtime.getURL('workbook.mjs')),
      request('load-catalog-workbook', { workbookId })
    ]);
    const { cases, guidanceRows } = await readWorkbook(Uint8Array.from(bytes).buffer);
    if (!cases.length) throw new Error('No cases found in the catalog workbook.');
    const { guidance, issues } = globalThis.qaRunnerGuidedSteps.matchEntries(guidanceRows, cases);
    if (issues.length) throw new Error('The catalog workbook contains invalid Guided Steps.');
    return cases.map(item => guidance.has(item.id) ? { ...item, guidance: guidance.get(item.id) } : item);
  }

  function create({ translate: t, send, language, runnerHidden, hasRunnerContext, toggleRunner }) {
    const host = document.createElement('div');
    host.style.cssText = 'all:initial;position:fixed;bottom:12px;left:80px;z-index:899';
    host.hidden = true;
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        :host([hidden]), [hidden] { display:none !important; }
        .launcher { display:flex; align-items:flex-end; gap:6px; max-width:calc(100vw - 92px); font:14px/1.4 system-ui,sans-serif; }
        details { min-width:0; color:#172a25; }
        summary, button { background:#07594c; color:white; cursor:pointer; border:0; border-radius:7px; padding:6px 10px; font:inherit; }
        summary, [data-toggle-runner] { border:1px solid #a9c8bb; }
        summary { width:max-content; max-width:100%; box-sizing:border-box; }
        [data-toggle-runner] { flex-shrink:0; }
        section { width:min(360px, calc(100vw - 100px)); max-width:100%; max-height:50vh; overflow:auto; box-sizing:border-box; padding:12px; background:#f0f7f4; border:1px solid #a9c8bb; border-radius:8px; box-shadow:0 4px 14px #14282022; }
        label, select { display:block; margin:6px 0; }
        select { width:100%; box-sizing:border-box; font:inherit; }
        button:disabled { cursor:default; opacity:.6; }
        output { display:block; margin:6px 0; }
      </style>
      <div class="launcher"><details>
        <summary data-i18n="Available workbooks"></summary>
        <section aria-label="QA Runner">
          <strong data-title></strong>
          <label for="qa-catalog-workbook" data-workbook-label data-i18n="Workbook" hidden></label>
          <select id="qa-catalog-workbook" data-workbook hidden></select>
          <p><button type="button" data-resume hidden></button></p>
          <label for="qa-catalog-case" data-i18n="Test case"></label>
          <select id="qa-catalog-case" data-case disabled></select>
          <button type="button" data-start disabled></button>
          <output data-mapping></output>
          <output data-status role="status"></output>
        </section>
      </details><button type="button" data-toggle-runner></button></div>`;
    const get = selector => root.querySelector(selector);
    const details = get('details');
    const toggle = get('[data-toggle-runner]');
    toggle.addEventListener('click', toggleRunner);
    const title = get('[data-title]');
    const workbookSelect = get('[data-workbook]');
    const workbookLabel = get('[data-workbook-label]');
    const select = get('[data-case]');
    const start = get('[data-start]');
    const resume = get('[data-resume]');
    const feedback = get('[data-status]');
    const mapping = get('[data-mapping]');
    const cases = new Map();
    let run;
    let entries;
    let catalogError;
    let entry;
    let saved;
    let busy = false;
    let suppressedNow = false;
    let pendingLoad = false;

    function available() {
      return (entries ?? []).filter(item => matches(item, location.pathname));
    }

    function choose(id) {
      const shown = available();
      const next = shown.find(item => item.id === id) ?? shown[0];
      if (next === entry) return false;
      entry = next;
      return true;
    }

    function fillCases() {
      const list = entry && cases.get(entry.id);
      const placeholder = new Option(t('Choose a case'), '', true, true);
      placeholder.disabled = true;
      select.replaceChildren(placeholder, ...(list ?? []).map(item => new Option(`${item.id} · ${item.title}`, item.id)));
    }

    function render(nextRun, suppressed) {
      run = nextRun;
      suppressedNow = suppressed;
      const shown = available();
      if (!shown.includes(entry) && choose(workbookSelect.value)) {
        fillCases();
        pendingLoad = Boolean(details.open && entry);
      }
      const hasCatalog = Boolean(entry || catalogError);
      const hiddenByUser = runnerHidden();
      const hide = suppressed || (!hasCatalog && !hiddenByUser && !hasRunnerContext());
      if (host.hidden !== hide) host.hidden = hide;
      if (hide) return;
      host.lang = language();
      const toggleLabel = t(hiddenByUser ? 'Show QA Runner' : 'Hide QA Runner');
      if (toggle.textContent !== toggleLabel) toggle.textContent = toggleLabel;
      details.hidden = hiddenByUser || !hasCatalog;
      if (details.hidden) return;
      globalThis.qaRunnerI18n.translateMarkup(root, language());
      if (catalogError) {
        feedback.textContent = globalThis.qaRunnerI18n.errorText(language(), catalogError);
        return;
      }
      if (title.textContent !== entry.title) title.textContent = entry.title;
      const several = shown.length > 1;
      workbookSelect.hidden = workbookLabel.hidden = !several;
      const optionIds = [...workbookSelect.options].map(option => option.value).join('|');
      if (optionIds !== shown.map(item => item.id).join('|')) {
        workbookSelect.replaceChildren(...shown.map(item => new Option(item.title, item.id)));
      }
      if (workbookSelect.value !== entry.id) workbookSelect.value = entry.id;
      workbookSelect.disabled = busy;
      const active = run?.cases[run.index];
      const startLabel = active ? t('Pause current & start') : t('Start case');
      if (start.textContent !== startLabel) start.textContent = startLabel;
      start.disabled = busy || !select.value;
      select.disabled = busy || !cases.get(entry.id)?.length;
      const own = saved?.workbook === entry.file ? saved : undefined;
      resume.hidden = !own || own.id === run?.id;
      resume.disabled = busy;
      if (!resume.hidden) resume.textContent = t(active ? 'Pause current & resume {id}' : 'Resume {id}', { id: own.activeCaseId });
      const target = run?.workbook === entry.file && active?.guidance?.[run.step]?.target?.value;
      const mappingLabel = target ? t('Saved Guided Step: {target}', { target }) : '';
      if (mapping.textContent !== mappingLabel) mapping.textContent = mappingLabel;
      if (pendingLoad && !busy) {
        pendingLoad = false;
        perform(loadSelected);
      }
    }

    async function perform(action) {
      if (busy) return;
      busy = true;
      feedback.textContent = '';
      render(run, suppressedNow);
      try { await action(); }
      catch (error) { feedback.textContent = globalThis.qaRunnerI18n.errorText(language(), error.message); }
      finally { busy = false; render(run, suppressedNow); }
    }

    async function loadSelected() {
      const selected = entry;
      if (!selected) return;
      const previous = await request('get-previous-runs');
      if (entry !== selected) return;
      const selectedSaved = previous.find(item => item.workbook === selected.file && item.activeCaseId);
      if (!cases.has(selected.id)) {
        const loaded = await loadCases(selected.id);
        if (entry !== selected) return;
        cases.set(selected.id, loaded);
      }
      saved = selectedSaved;
      fillCases();
    }

    details.addEventListener('toggle', () => {
      if (details.open && entry) perform(loadSelected);
    });
    workbookSelect.addEventListener('change', () => {
      if (!choose(workbookSelect.value)) return;
      fillCases();
      if (details.open) { pendingLoad = true; render(run, suppressedNow); }
      else render(run, suppressedNow);
    });
    select.addEventListener('change', () => render(run, suppressedNow));

    async function switchRun(type, fields) {
      await send(type, { expectedRunId: run?.id ?? null, pause: Boolean(run?.cases[run.index]), ...fields });
      details.open = false;
    }
    start.addEventListener('click', () => {
      const item = cases.get(entry?.id)?.find(candidate => candidate.id === select.value);
      if (item) perform(() => switchRun('start', { workbook: entry.file, cases: [item] }));
    });
    resume.addEventListener('click', () => {
      if (saved) perform(() => switchRun('resume-run', { id: saved.id }));
    });
    document.documentElement.append(host);
    request('get-catalog').then(list => {
      entries = list;
      render(run, suppressedNow);
    }).catch(error => {
      catalogError = error.message;
      details.open = true;
      render(run, suppressedNow);
    });
    return { render, owns: path => path.includes(host) };
  }

  globalThis.qaRunnerCatalog = { create, pathPattern };
})();
