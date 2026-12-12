(() => {
  const workbookId = 'manage-devices';
  const workbook = 'Manage_Devices_Automation_Test_Cases.xlsx';
  const path = '/aware/manage/devices';

  async function request(type, fields = {}) {
    const response = await chrome.runtime.sendMessage({ type, ...fields });
    if (response?.error) throw new Error(response.error);
    if (!response || !('value' in response)) throw new Error('Reload the QA tab and try again.');
    return response.value;
  }

  async function loadCases() {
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

  function create({ translate: t, send, language }) {
    const host = document.createElement('div');
    host.style.cssText = 'all:initial;position:fixed;bottom:12px;left:80px;z-index:899';
    host.hidden = true;
    const root = host.attachShadow({ mode: 'open' });
    root.innerHTML = `
      <style>
        :host([hidden]), [hidden] { display:none !important; }
        details { color:#172a25; font:14px/1.4 system-ui,sans-serif; }
        summary, button { background:#07594c; color:white; cursor:pointer; border:0; border-radius:7px; padding:6px 10px; font:inherit; }
        summary { width:max-content; border:1px solid #a9c8bb; }
        section { width:min(360px, calc(100vw - 100px)); max-height:50vh; overflow:auto; box-sizing:border-box; padding:12px; background:#f0f7f4; border:1px solid #a9c8bb; border-radius:8px; box-shadow:0 4px 14px #14282022; }
        label, select { display:block; margin:6px 0; }
        select { width:100%; box-sizing:border-box; font:inherit; }
        button:disabled { cursor:default; opacity:.6; }
        output { display:block; margin:6px 0; }
      </style>
      <details>
        <summary data-i18n="Available workbooks"></summary>
        <section aria-label="QA Runner">
          <strong>Manage Devices</strong>
          <p><button type="button" data-resume hidden></button></p>
          <label for="qa-catalog-case" data-i18n="Test case"></label>
          <select id="qa-catalog-case" disabled></select>
          <button type="button" data-start disabled></button>
          <output data-mapping></output>
          <output data-status role="status"></output>
        </section>
      </details>`;
    const get = selector => root.querySelector(selector);
    const details = get('details');
    const select = get('select');
    const start = get('[data-start]');
    const resume = get('[data-resume]');
    const feedback = get('[data-status]');
    const mapping = get('[data-mapping]');
    let run;
    let cases;
    let saved;
    let busy = false;

    function render(nextRun, suppressed) {
      run = nextRun;
      const hide = location.pathname.replace(/\/$/, '') !== path || suppressed;
      if (host.hidden !== hide) host.hidden = hide;
      host.lang = language();
      globalThis.qaRunnerI18n.translateMarkup(root, language());
      const active = run?.cases[run.index];
      const startLabel = active ? t('Pause current & start') : t('Start case');
      if (start.textContent !== startLabel) start.textContent = startLabel;
      start.disabled = busy || !select.value;
      select.disabled = busy || !cases?.length;
      resume.hidden = !saved || saved.id === run?.id;
      resume.disabled = busy;
      if (!resume.hidden) resume.textContent = t(active ? 'Pause current & resume {id}' : 'Resume {id}', { id: saved.activeCaseId });
      const target = run?.workbook === workbook && active?.guidance?.[run.step]?.target?.value;
      const mappingLabel = target ? t('Saved Guided Step: {target}', { target }) : '';
      if (mapping.textContent !== mappingLabel) mapping.textContent = mappingLabel;
    }

    async function perform(action) {
      if (busy) return;
      busy = true;
      feedback.textContent = '';
      render(run, host.hidden);
      try { await action(); }
      catch (error) { feedback.textContent = globalThis.qaRunnerI18n.errorText(language(), error.message); }
      finally { busy = false; render(run, host.hidden); }
    }

    async function loadHistory() {
      const previous = await request('get-previous-runs');
      saved = previous.find(item => item.workbook === workbook && item.activeCaseId);
    }

    details.addEventListener('toggle', () => {
      if (!details.open) return;
      perform(async () => {
        await loadHistory();
        if (cases) return;
        cases = await loadCases();
        const placeholder = new Option(t('Choose a case'), '', true, true);
        placeholder.disabled = true;
        select.replaceChildren(placeholder, ...cases.map(item => new Option(`${item.id} · ${item.title}`, item.id)));
      });
    });
    select.addEventListener('change', () => render(run, host.hidden));

    async function switchRun(type, fields) {
      await send(type, { expectedRunId: run?.id ?? null, pause: Boolean(run?.cases[run.index]), ...fields });
      details.open = false;
    }
    start.addEventListener('click', () => {
      const item = cases?.find(entry => entry.id === select.value);
      if (item) perform(() => switchRun('start', { workbook, cases: [item] }));
    });
    resume.addEventListener('click', () => {
      if (saved) perform(() => switchRun('resume-run', { id: saved.id }));
    });
    document.documentElement.append(host);
    return { render };
  }

  globalThis.qaRunnerCatalog = { create };
})();
