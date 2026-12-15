(() => {
  const { languageKey, normalizeLanguage, translate, translateMarkup, errorText } = globalThis.qaRunnerI18n;
  const guidedSteps = globalThis.qaRunnerGuidedSteps;
  let language = 'en';
  let catalog;
  const t = (message, fields) => translate(language, message, fields);
  const host = document.createElement('div');
  host.style.cssText = 'all:initial;display:none;flex:none;min-width:0;width:100%;pointer-events:none';
  const root = host.attachShadow({ mode: 'open' });
  const styles = document.createElement('style');
  styles.textContent = `
    .qa-root {
      color-scheme:light dark;
      --ink:light-dark(#13383f,#e6f7fa);
      --muted:light-dark(#47646b,#b1d1d7);
      --paper:light-dark(#fff,#162e36);
      --soft:light-dark(#e8f8f8,#21414a);
      --ice:light-dark(#d4eefb,#233f54);
      --line:light-dark(#c5e5e7,#35606a);
      --accent:light-dark(#086671,#a6e8e9);
      --on-accent:light-dark(#fff,#11383d);
      color:var(--ink); font:14px/1.4 system-ui,sans-serif;
    }
    * { box-sizing:border-box; } [hidden] { display:none !important; }
    .strip { position:fixed; z-index:900; top:var(--strip-top); left:var(--strip-left); width:var(--strip-width); height:var(--strip-height); display:flex; align-items:center; gap:10px; padding:2px 7px; border:1px solid var(--line); border-radius:8px; background:linear-gradient(135deg,var(--soft),var(--ice)); pointer-events:auto; }
    .docked { --dock-inset:clamp(6px,2vw,12px); position:relative; display:grid; width:min(100%,1140px); margin-inline:auto; padding:var(--panel-offset,4px) var(--dock-inset) 4px; }
    .in-rule-dialog .strip { position:relative; inset:auto; width:auto; min-height:54px; height:auto; margin:8px 8px 0; }
    .qa-root:not(.docked) :is(.panel,.result-resize), .in-rule-dialog :is(.panel,.result-resize), .panel[hidden] + .result-resize { display:none; }
    .identity { display:grid; flex:none; padding-inline-end:9px; border-inline-end:1px solid var(--line); line-height:1.2; }
    .step-copy { display:grid; grid-template-columns:auto minmax(0,1fr); align-items:baseline; column-gap:6px; flex:1; min-width:0; line-height:1.2; }
    .counter { color:var(--muted); font-size:11px; font-weight:700; white-space:nowrap; font-variant-numeric:tabular-nums; }
    .bar-step,.bar-title { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
    .bar-step { font-weight:700; }
    .bar-title { grid-column:1 / -1; color:var(--muted); font-size:12px; }
    .qa-root:not(.completed) .strip { padding:6px 10px; }
    .qa-root:not(.completed) .counter { font-size:13px; }
    .qa-root:not(.completed) [data-step-count] { color:var(--accent); }
    .qa-root:not(.completed) .bar-step { font-size:20px; line-height:23px; }
    .qa-root:not(.completed) .bar-title { font-size:14px; line-height:19px; }
    .strip-actions { display:flex; flex:none; align-items:center; gap:4px; }
    .strip-actions button { min-height:28px; }
    .strip-actions [data-back],.strip-actions [data-overflow-toggle] { min-width:28px; font-size:16px; line-height:1; }
    .strip-overflow { position:relative; }
    .strip-menu { position:absolute; inset-block-start:calc(100% + 4px); inset-inline-end:0; display:grid; min-width:144px; padding:4px; border:1px solid var(--line); border-radius:8px; background:var(--paper); box-shadow:0 4px 14px light-dark(#13383f22,#0007); }
    .strip-menu button { display:flex; align-items:center; justify-content:space-between; gap:8px; text-align:start; }
    .finish-dialog { width:min(440px,calc(100% - 28px)); max-height:calc(100dvh - 28px); overflow:auto; padding:16px;
      background:var(--paper); color:var(--ink); border:1px solid var(--line); border-radius:10px; font:14px/1.4 system-ui,sans-serif; pointer-events:auto; }
    .finish-dialog::backdrop { background:light-dark(#13383f59,#0009); }
    .finish-dialog h2 { margin:0 0 8px; font-size:17px; }
    .finish-dialog p { margin:8px 0; }
    .finish-dialog .actions { justify-content:flex-end; }
    .finish-dialog button { min-height:36px; }
    .early-results { display:grid; gap:8px; }
    .early-results table { border-collapse:collapse; width:100%; table-layout:fixed; font-size:13px; }
    .early-results :is(td,th) { padding:6px; border-bottom:1px solid var(--line); text-align:start; vertical-align:top; overflow-wrap:anywhere; }
    .early-results thead th { background:var(--soft); }
    .early-results th:first-child { width:38%; }
    .early-results th:nth-child(2) { width:23%; }
    .early-results td p { margin:0; white-space:pre-wrap; }
    .early-results td p + p { margin-top:4px; }
    .strip-menu kbd { color:var(--muted); font:inherit; font-size:11px; padding:1px 4px; border:1px solid var(--line); border-radius:4px; white-space:nowrap; }
    .case-ref { color:var(--accent); font-size:12px; white-space:nowrap; } small { font-size:12px; }
    textarea, input, select { color:inherit; font:inherit; border:1px solid var(--line); background:var(--paper); border-radius:5px; }
    button { min-height:26px; padding:3px 8px; border:2px solid transparent; border-radius:7px; background:var(--button-fill,var(--soft)); color:var(--button-ink,var(--ink)); font:700 12px/1.2 system-ui,sans-serif; overflow-wrap:anywhere; cursor:pointer; }
    button:enabled:hover { filter:brightness(.92); }
    button:disabled { opacity:.55; cursor:default; }
    .primary { --button-fill:var(--accent); --button-ink:var(--on-accent); }
    .qa-root:not(.completed) .strip-actions { gap:5px; }
    .qa-root:not(.completed) :is([data-back],[data-next],[data-result],[data-overflow-toggle]) { min-height:36px; font-size:14px; white-space:nowrap; }
    .qa-root:not(.completed) :is([data-back],[data-overflow-toggle]) { min-width:34px; font-size:19px; }
    .qa-root:not(.completed) :is([data-back],[data-result]) { background:var(--paper); color:var(--ink); border:1px solid var(--line); }
    .qa-root:not(.completed) [data-result][aria-expanded=true] { border-color:var(--accent); box-shadow:none; }
    .next-arrow { margin-inline-start:6px; }
    .finish-label ~ .next-arrow, .compact .next-arrow { display:none; }
    [data-verdict="PASS"] { --button-fill:light-dark(#dcf4e5,#244b39); --button-ink:light-dark(#126133,#a5eec1); }
    [data-verdict="FAIL"] { --button-fill:light-dark(#fbe2e4,#592d37); --button-ink:light-dark(#92262d,#ffc5ca); }
    [data-verdict="NOT TESTED"] { --button-fill:light-dark(#e6edf3,#344652); --button-ink:light-dark(#3e5467,#d1e2f1); }
    [data-verdict] { min-inline-size:90px; max-inline-size:100%; }
    button:is([aria-pressed=true],[aria-expanded=true]) { border-color:currentColor; box-shadow:0 0 0 1px var(--button-ink,var(--accent)); }
    .strip-overflow button { background:transparent; color:var(--ink); font-weight:600; }
    .strip-overflow button:enabled:hover, .strip-overflow button[aria-expanded=true] { background:var(--soft); filter:none; }
    .strip-overflow button[aria-expanded=true] { border-color:var(--line); box-shadow:none; }
    @media (forced-colors:active) {
      button:is([aria-pressed=true],[aria-expanded=true]) { border-color:Highlight; }
    }
    :focus-visible { outline:2px solid var(--accent); outline-offset:2px; }
    .panel {
      container-type:inline-size; min-width:0; width:100%; height:var(--result-height,auto);
      max-height:var(--result-height,min(14rem,28dvh));
      margin:0; overflow:auto; padding:10px clamp(8px,2vw,14px) 24px; border:1px solid var(--line);
      border-radius:10px; background:var(--paper); pointer-events:auto;
    }
    .panel h2,.panel h3,.panel p { margin:0; } .panel h2 { font-size:15px; } .panel h3 { color:var(--accent);font-size:14px; }
    .panel-heading,.actions,.choices,.foot { display:flex;align-items:center;flex-wrap:wrap;gap:6px 9px; }
    .panel-heading { justify-content:space-between; margin-bottom:10px; }
    .panel-heading > div { min-width:0; overflow-wrap:anywhere; }
    .work { display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px;align-items:start; }
    .instruction,.entry,.expected { display:grid;gap:7px;min-width:0; }
    .result-context summary { display:list-item;width:100%;min-height:28px;padding:4px 0;color:var(--accent);font-size:13px;font-weight:600;list-style-position:inside;overflow:hidden;text-overflow:ellipsis;white-space:nowrap; }
    .result-context-fields { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin-top:4px; }
    .result-context:not([open]) .result-context-fields { display:none; }
    .step-card { background:var(--soft); border-radius:7px; padding:7px 9px; overflow-wrap:anywhere; }
    .expected { border:1px solid var(--line); border-radius:8px; padding:8px 10px; background:var(--paper); }
    .checks { margin:0;padding-inline-start:20px;display:grid;gap:6px; }
    .checks li { white-space:pre-wrap;overflow-wrap:anywhere; }
    .checks li::marker { color:var(--accent);font-weight:700; }
    .sequence { display:flex; flex-wrap:wrap; gap:4px; margin-top:2px; }
    .sequence span,.badge { padding:2px 5px; border-radius:5px; background:var(--soft); color:var(--accent); font-size:12px; }
    .sequence .target { background:var(--accent);color:var(--on-accent);font-weight:700; }
    .badge { font-weight:700;text-transform:uppercase; }
    .panel label { display:block;font-weight:600; }
    textarea, input, select { display:block; width:100%; margin-top:3px; padding:5px; }
    fieldset { min-width:0; margin:0; padding:0; border:0; } legend { font-weight:650;margin-bottom:4px; }
    summary { cursor:pointer; width:fit-content; } .hint { font-size:12px;color:var(--muted); }
    .foot { justify-content:space-between; border-top:1px solid var(--line); margin-top:9px;padding-top:8px; }
    .capture-actions { position:relative;display:inline-flex; }
    .capture-actions [data-capture] { border-start-end-radius:0;border-end-end-radius:0; }
    .capture-actions [data-capture-menu] { border-start-start-radius:0;border-end-start-radius:0;margin-inline-start:1px; }
    .capture-options { position:absolute;z-index:2;inset-inline-start:0;bottom:calc(100% + 4px);width:max-content;max-width:calc(100vw - 54px);padding:4px;background:var(--paper);border:1px solid var(--line);border-radius:7px;box-shadow:0 4px 14px #0002; }
    .qa-root.completed :is(.identity,.work,.foot,[data-back],[data-next],[data-step-count],[data-panel-case]), .qa-root:not(.completed) [data-completion] { display:none; }
    .completed .bar-step { grid-column:1 / -1; font-size:17px; line-height:18px; }
    .completed .bar-title { grid-column:1 / -1; font-size:13px; line-height:14px; }
    .result-resize {
      position:absolute; right:calc(var(--dock-inset) + 4px); bottom:8px;
      display:grid; place-items:center; width:22px; height:22px;
      border-radius:4px; background:var(--paper); color:var(--muted);
      cursor:ns-resize; touch-action:none; pointer-events:auto;
    }
    .result-resize:hover,.result-resize:focus-visible { color:var(--accent); }
    .result-resize::after {
      content:""; width:11px; height:11px; clip-path:polygon(100% 0,100% 100%,0 100%);
      background:repeating-linear-gradient(135deg,transparent 0 2px,currentColor 2px 3px,transparent 3px 5px);
    }
    .completed .panel h2 { font-size:17px; }
    .completed [data-result] { font-size:13px; }
    .qa-root:not(.completed) [data-early-results] { display:none; }
    [data-completion] { display:grid; gap:8px; margin-bottom:8px; }
    .completion-details { display:flex; flex-wrap:wrap; gap:8px 24px; margin:0; }
    .completion-details > div { min-width:0; }
    .completion-details dt { font-size:13px; color:var(--muted); }
    .completion-details dd { margin:1px 0 0; font-weight:650; overflow-wrap:anywhere; }
    [data-completion-count] { color:var(--accent); font-variant-numeric:tabular-nums; }
    [role=alert] { color:light-dark(#9b2540,#ffaec0); }
    .compact .identity { display:none; }
    .compact .strip { gap:5px; padding-inline:5px; }
    .compact:not(.completed) .strip { padding-inline:6px; }
    .compact:not(.completed) .bar-step { grid-area:1 / 1 / 2 / -1; }
    .compact .step-copy .counter { grid-area:2 / 1; }
    .compact:not(.completed) .bar-title { grid-area:2 / 2; }
    .qa-root.compact .strip-actions { gap:3px; }
    .compact [data-next] .finish-label { display:none; }
    .qa-root:not(.compact) .finish-icon { display:none; }
    @container (max-width:680px) { .work { grid-template-columns:minmax(0,1fr); } }
    @container (max-width:390px) {
      .result-context-fields { grid-template-columns:minmax(0,1fr); }
      .foot > .actions { width:100%; justify-content:flex-end; }
    }
  `;
  root.append(styles);
  const frame = document.createElement('div');
  frame.className = 'qa-root';
  frame.innerHTML = `
    <div class="strip" role="group" aria-label="360 Plus QA runner">
      <div class="identity"><b class="case-ref" data-case></b><small class="counter" data-case-count></small></div>
      <div class="step-copy">
        <span class="counter" data-step-count></span>
        <strong class="bar-step" data-bar-step aria-live="polite"></strong>
        <span class="bar-title" data-bar-title></span>
      </div>
      <div class="strip-actions">
        <button type="button" data-back data-i18n-aria-label="Previous QA step">‹</button>
        <button type="button" class="primary" data-next><span data-next-label></span><span class="next-arrow" aria-hidden="true">→</span><span class="finish-icon" data-finish-icon aria-hidden="true" hidden>✓</span></button>
        <button type="button" data-result aria-expanded="false" aria-controls="qa-horizontal-result"></button>
        <div class="strip-overflow">
          <button type="button" data-overflow-toggle data-i18n-aria-label="More QA actions" aria-expanded="false" aria-controls="qa-strip-actions">…</button>
          <div class="strip-menu" id="qa-strip-actions" role="group" data-i18n-aria-label="More QA actions" hidden>
            <button type="button" data-search><span data-i18n="Search"></span><kbd aria-hidden="true">Ctrl+K</kbd></button>
            <button type="button" data-guidance hidden></button>
            <button type="button" data-finish-early data-i18n="Finish early" hidden></button>
          </div>
        </div>
      </div>
    </div>
    <form class="panel" id="qa-horizontal-result" hidden data-i18n-aria-label="QA result">
      <div class="panel-heading"><div><small class="case-ref" data-panel-case></small><h2 data-title tabindex="-1"></h2><small data-run-progress hidden></small></div><button type="button" data-close data-i18n="Close"></button></div>
      <div class="work"><section class="instruction" data-i18n-aria-label="Current step and expected result">
        <div class="step-card"><small class="hint" data-step-label></small><p data-step></p><p class="hint" data-guide-status role="status" hidden></p></div>
        <section class="expected" data-i18n-aria-label="Expected Result"><h3 data-i18n="Expected Result"></h3><ol class="checks" data-expected></ol></section>
      </section><div class="entry"><fieldset><legend data-i18n="Status"></legend>
        <div class="choices"><button type="button" data-verdict="PASS" aria-pressed="false"></button><button type="button" data-verdict="FAIL" aria-pressed="false"></button><button type="button" data-verdict="NOT TESTED" aria-pressed="false"></button></div>
      </fieldset>
      <label><span data-i18n="Actual Result"></span><textarea data-field="actual" rows="3" maxlength="4000"></textarea></label>
      <p class="hint" data-copied data-i18n="Copied from Expected Result. You can edit it." hidden></p>
      <label data-reason hidden><span data-i18n="Reason (required)"></span><textarea data-field="reason" rows="2" maxlength="1000"></textarea></label>
      <details class="result-context" data-context>
        <summary data-context-summary></summary>
        <div class="result-context-fields">
          <label><span data-i18n="Environment"></span><select data-field="environment">
            <option value="" disabled data-i18n="Choose an environment"></option>
            <option>QA</option><option>QA2</option><option>DEV</option><option>DEMO</option><option>IO</option>
          </select></label>
          <label><span data-i18n="Build (Avatar > About)"></span><input data-field="build" maxlength="80"></label>
        </div>
      </details>
      <p role="alert" hidden></p></div></div>
      <div class="foot"><div><p class="hint" data-evidence role="status"></p><p class="hint" data-draft role="status"></p></div><div class="actions">
        <div class="capture-actions"><button type="button" data-capture></button><button type="button" data-capture-menu aria-controls="qa-capture-options" aria-expanded="false" data-i18n-aria-label="Capture options">▾</button>
          <div class="capture-options" id="qa-capture-options" hidden><button type="button" data-annotate data-i18n="Capture with annotations"></button></div></div>
        <button type="submit" class="primary" data-i18n="Save and advance"></button></div></div>
      <div data-completion>
        <dl class="completion-details">
          <div><dt data-i18n="Cases saved"></dt><dd data-completion-count></dd></div>
          <div><dt>Workbook</dt><dd data-completion-workbook></dd></div>
          <div data-early-total hidden><dt data-i18n="Total cases"></dt><dd></dd></div>
          <div data-early-untested hidden><dt data-i18n="Marked Not tested"></dt><dd></dd></div>
        </dl>
        <div class="actions"><button type="button" class="primary" data-open-report data-i18n="View report"></button><span class="hint" data-report-error role="status"></span></div>
      </div>
      <section class="early-results" data-early-results data-i18n-aria-label="Test Results" hidden>
        <table>
          <thead><tr><th scope="col" data-i18n="Test case"></th><th scope="col" data-i18n="Status"></th><th scope="col" data-i18n="Actual result or reason"></th></tr></thead>
          <tbody data-early-rows></tbody>
        </table>
      </section>
    </form>
    <div class="result-resize" role="slider" tabindex="0" aria-orientation="vertical" aria-controls="qa-horizontal-result" data-i18n-aria-label="Result panel height"></div>
    <dialog class="finish-dialog" aria-labelledby="qa-finish-title" aria-describedby="qa-finish-description">
      <h2 id="qa-finish-title" data-i18n="Finish this run early?"></h2>
      <p data-finish-position></p>
      <dl class="completion-details">
        <div><dt data-i18n="Total cases"></dt><dd data-finish-total></dd></div>
        <div><dt data-i18n="Cases saved"></dt><dd data-finish-saved></dd></div>
      </dl>
      <p id="qa-finish-description"></p>
      <p data-finish-feedback role="status" hidden></p>
      <div class="actions">
        <button type="button" data-finish-cancel data-i18n="Continue running" autofocus></button>
        <button type="button" class="primary" data-finish-confirm data-i18n="Confirm finish"></button>
      </div>
    </dialog>`;
  root.append(frame);
  document.documentElement.append(host);
  const find = selector => root.querySelector(selector);
  const guideHost = document.createElement('div');
  guideHost.setAttribute('aria-hidden', 'true');
  guideHost.hidden = true;
  guideHost.style.cssText = 'all:initial;display:none;position:fixed;inset:0;z-index:2147483647;pointer-events:none';
  const guideRoot = guideHost.attachShadow({ mode: 'open' });
  guideRoot.innerHTML = `
    <style>
      .ring,.arrow { position:absolute; box-sizing:border-box; pointer-events:none }
      .ring { border:2px solid #007e70; border-radius:6px; outline:2px solid white }
      .arrow { display:grid; place-items:center; width:30px; height:30px; border:2px solid white;
        border-radius:50%; background:#07594c; color:white; font:700 21px/1 system-ui }
      @media (forced-colors:active) {
        .ring { border-color:Highlight; outline-color:Canvas }
        .arrow { color:ButtonText; background:ButtonFace; border-color:ButtonText }
      }
    </style>
    <div class="ring"></div><div class="arrow"></div>`;
  document.documentElement.append(guideHost);
  const guideRing = guideRoot.querySelector('.ring');
  const guideArrow = guideRoot.querySelector('.arrow');
  const form = find('form');
  const resultResize = find('.result-resize');
  const overflow = find('.strip-overflow');
  const overflowToggle = find('[data-overflow-toggle]');
  const overflowActions = find('#qa-strip-actions');
  const finishAction = find('[data-finish-early]');
  const finishDialog = find('.finish-dialog');
  const finishCancel = find('[data-finish-cancel]');
  const finishConfirm = find('[data-finish-confirm]');
  const finishFeedback = find('[data-finish-feedback]');
  const actual = find('[data-field="actual"]');
  const reason = find('[data-field="reason"]');
  const environment = find('[data-field="environment"]');
  const build = find('[data-field="build"]');
  const draftFields = { actual, reason, environment, build };
  const verdictButtons = [...root.querySelectorAll('[data-verdict]')];
  const executed = ['PASS', 'FAIL'];
  let run;
  let caseId;
  let runId;
  let nativeSearch = false;
  let runnerHidden;
  let visibilityReady;
  let mayRender = false;
  let lastError = '';
  let draftTimer;
  let dirty = {};
  let draftSend;
  let sending = {};
  let saveState = '';
  let capture;
  let annotation;
  let guidanceEnabled = true;
  let ruleDialog;
  let guidePopover = null;
  let stepTransition;
  let finishSnapshot;
  let finishMessage = '';
  let earlyResultsKey;
  let manualStepRun;
  let guideFrame;
  let guideScrollContext;
  let scrolledTargets = new WeakSet();
  const current = () => run?.cases[run.index];
  const completed = () => Boolean(run?.cases.length && run.index === run.cases.length);
  const hasRunnerContext = () => Boolean(current()) || completed();

  function expectedPoints(expected) {
    const lines = expected.trim().split(/\r?\n|\s+\/\s+(?=\d+[.)]\s)/).map(line => line.trim()).filter(Boolean);
    const bullet = /^(?:\d+[.)]|[-*•])\s+/;
    if (!lines.some(line => bullet.test(line))) return lines;
    const points = [];
    for (const line of lines) {
      if (bullet.test(line) || !points.length) points.push(line.replace(bullet, ''));
      else points[points.length - 1] += `\n${line}`;
    }
    return points;
  }
  function renderExpected(expected) {
    const points = expectedPoints(expected);
    const labels = points.map(point => /^(.+?)\s+shows (?:the )?["“']([^"”']+)["”'] (status|badge)\.?$/i.exec(point));
    const targets = new Set(labels.filter(Boolean).map(label => label[1].toLowerCase()));
    const rows = points.map((point, pointIndex) => {
      const row = document.createElement('li');
      const order = /^Order:\s*(.+)$/i.exec(point);
      const label = labels[pointIndex];
      if (order && order[1].includes(',') && !/[()]/.test(order[1])) {
        const sequence = document.createElement('div');
        sequence.className = 'sequence';
        const terms = order[1].split(',').map(term => term.trim());
        row.append('Order');
        terms.forEach((term, index) => {
          if (index) sequence.append(' › ');
          const chip = document.createElement('span');
          if (targets.has(term.toLowerCase())) chip.className = 'target';
          chip.textContent = term;
          sequence.append(chip);
        });
        row.append(sequence);
      } else if (label) {
        const badge = document.createElement('span');
        badge.className = 'badge';
        badge.textContent = label[2];
        row.append(`${label[1]} shows `, badge, ` ${label[3]}`);
      } else row.textContent = point;
      return row;
    });
    find('[data-expected]').replaceChildren(...rows);
  }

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
  function setGuidePopover(popover) {
    if (guidePopover === popover) return;
    if (guidePopover) guideHost.hidePopover();
    guidePopover = popover;
    if (popover) {
      // Native popovers paint above document stacking contexts, regardless of z-index.
      guideHost.setAttribute('popover', 'manual');
      guideHost.showPopover();
    } else {
      guideHost.removeAttribute('popover');
    }
  }
  function hideGuide() {
    setGuidePopover(null);
    if (!guideHost.hidden) guideHost.hidden = true;
    guideHost.style.display = 'none';
  }
  function updateGuide() {
    if (finishDialog.open) { hideGuide(); return; }
    const item = current();
    const step = guidedSteps.forStep(item, run?.step);
    const toggle = find('[data-guidance]');
    toggle.hidden = !step && !guidedSteps.isPilot(item?.id) && !item?.guidance;
    toggle.textContent = t(guidanceEnabled ? 'Hide click guidance' : 'Show click guidance');
    const status = find('[data-guide-status]');
    const active = guidanceEnabled && Boolean(step);
    const flow = guidanceEnabled && item && manualStepRun !== `${run.id}:${item.id}` &&
      guidedSteps.cameraProgress(document, item, run.step, location.pathname, innerWidth, innerHeight);
    if (flow?.advance && !stepTransition && !capture && !annotation) {
      const activeRunId = run.id;
      stepTransition = send('step', { from: run.step }).catch(error => {
        if (run?.id === activeRunId && current()?.id === item.id) {
          manualStepRun = `${activeRunId}:${item.id}`;
          errorMessage(error);
        }
      }).finally(() => {
        stepTransition = undefined;
        scheduleGuide();
      });
    }
    const target = flow?.target ?? (active && guidedSteps.resolve(document, step, ruleDialog, location.pathname, innerWidth, innerHeight));
    const scrollContext = `${run?.id}:${item?.id}:${run?.step}:${location.pathname}`;
    if (guideScrollContext !== scrollContext) {
      guideScrollContext = scrollContext;
      scrolledTargets = new WeakSet();
    }
    if (target?.scrollTo && !scrolledTargets.has(target.scrollTo)) {
      scrolledTargets.add(target.scrollTo);
      target.scrollTo.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
      scheduleGuide();
    }
    status.hidden = !active || step.allowNoTarget || Boolean(target && !target.scrollTo);
    const message = status.hidden ? '' : t('Click target unavailable. Follow the step manually.');
    if (status.textContent !== message) status.textContent = message;
    if (!target || target.scrollTo) { hideGuide(); return; }
    const { left, top, right, bottom } = target;
    Object.assign(guideRing.style, { left: `${left}px`, top: `${top}px`, width: `${right - left}px`, height: `${bottom - top}px` });
    const arrowSize = 30;
    const gap = 6;
    const x = (left + right - arrowSize) / 2;
    const y = (top + bottom - arrowSize) / 2;
    const positions = [
      ['↓', x, top - arrowSize - gap],
      ['→', left - arrowSize - gap, y],
      ['↑', x, bottom + gap],
      ['←', right + gap, y]
    ];
    const [symbol, arrowLeft, arrowTop] = positions.find(([, px, py]) =>
      px >= 0 && py >= 0 && px + arrowSize <= innerWidth && py + arrowSize <= innerHeight) ?? [];
    guideArrow.style.display = symbol ? '' : 'none';
    if (symbol) {
      guideArrow.textContent = symbol;
      guideArrow.style.left = `${arrowLeft}px`;
      guideArrow.style.top = `${arrowTop}px`;
    }
    if (guideHost.hidden) guideHost.hidden = false;
    guideHost.style.display = 'block';
    setGuidePopover(target.popover);
  }
  function workspaceSlot(anchor) {
    const toolbar = anchor?.closest('ts-primary-toolbar') ?? document.querySelector('ts-primary-toolbar');
    for (let branch = toolbar; branch && branch !== document.body; branch = branch.parentElement) {
      const next = branch.nextElementSibling === host ? host.nextElementSibling : branch.nextElementSibling;
      if (!next?.matches('mat-sidenav-container')) continue;
      const { position } = getComputedStyle(next);
      if (position === 'absolute' || position === 'fixed') continue;
      const parent = getComputedStyle(branch.parentElement);
      if ((parent.display === 'flex' && parent.flexDirection === 'column') || parent.display === 'block') return next;
    }
    return null;
  }
  let headerDock;
  let rejectedHeader;
  function releaseHeaderDock() {
    if (!headerDock) return;
    for (const { element, minHeight, priority, expanded } of headerDock.ancestors) {
      if (!expanded) continue;
      if (minHeight) element.style.setProperty('min-height', minHeight, priority);
      else element.style.removeProperty('min-height');
    }
    headerDock = undefined;
    if (host.parentElement !== document.documentElement) document.documentElement.append(host);
  }
  function headerSlot(anchor, workspace, available) {
    const toolbar = anchor.closest('ts-primary-toolbar');
    const fullWidth = toolbar?.clientWidth * .6;
    for (let row = anchor; toolbar && row !== toolbar; row = row.parentElement) {
      const navigation = row.nextElementSibling;
      if (!navigation?.querySelector('a, button, [role="button"], [role="tab"]')) continue;
      const before = row.getBoundingClientRect();
      const after = navigation.getBoundingClientRect();
      if (!after.height || Math.min(before.width, after.width) < fullWidth ||
          after.top < before.bottom - 1 || after.top > before.bottom + 24) continue;
      const ancestors = [];
      for (let element = row.parentElement; ; element = element.parentElement) {
        const bounds = element.getBoundingClientRect();
        ancestors.push({
          element, height: bounds.height, cssHeight: parseFloat(getComputedStyle(element).height),
          minHeight: element.style.getPropertyValue('min-height'), priority: element.style.getPropertyPriority('min-height')
        });
        if (element === toolbar) break;
      }
      return { anchor, row, navigation, workspace, ancestors, available };
    }
    return null;
  }
  function placeResults(anchor, workspace, available, stripBottom) {
    if (rejectedHeader !== anchor) {
      if (!headerDock) {
        headerDock = headerSlot(anchor, workspace, available);
        if (headerDock) headerDock.navigation.before(host);
      }
      if (headerDock) {
        const { row, navigation, ancestors } = headerDock;
        const rowBottom = row.getBoundingClientRect().bottom;
        frame.style.setProperty('--panel-offset', `${Math.max(4, stripBottom + 4 - rowBottom)}px`);
        const slotHeight = host.getBoundingClientRect().height;
        for (const ancestor of ancestors) {
          const { element, height, cssHeight } = ancestor;
          // An explicitly sized Angular toolbar may need room for its new in-flow child.
          if (Number.isFinite(cssHeight) && (ancestor.expanded || element.getBoundingClientRect().height < height + slotHeight - 1)) {
            element.style.setProperty('min-height', `${cssHeight + slotHeight}px`, 'important');
            ancestor.expanded = true;
          }
        }
        const region = host.getBoundingClientRect();
        const ribbon = navigation.getBoundingClientRect();
        if (region.top >= rowBottom - 1 && Math.abs(find('.strip').getBoundingClientRect().bottom - stripBottom) <= 1 &&
            form.getBoundingClientRect().top >= stripBottom + 3 &&
            ribbon.top >= region.bottom - 1 && workspace.getBoundingClientRect().top >= ribbon.bottom - 1) return;
        releaseHeaderDock();
      }
      rejectedHeader = anchor;
    }
    frame.style.removeProperty('--panel-offset');
    if (host.nextElementSibling !== workspace) workspace.before(host);
  }
  function layout() {
    const suppressed = runnerHidden !== false || nativeSearch || Boolean(capture || annotation) || inFullscreen();
    catalog?.render(run, suppressed);
    const show = hasRunnerContext() && !suppressed;
    if (!show) { hideRunner(); return; }
    const item = current();
    const step = guidedSteps.forStep(item, run?.step);
    ruleDialog = guidedSteps.isPilot(item?.id) || step?.targets.some(target => target.dialog)
      ? guidedSteps.dialogSurface(document) : undefined;
    frame.classList.toggle('in-rule-dialog', Boolean(ruleDialog));
    const resultButton = find('[data-result]');
    resultButton.hidden = Boolean(ruleDialog);
    find('[data-search]').hidden = Boolean(ruleDialog);
    if (ruleDialog) {
      releaseHeaderDock();
      frame.classList.remove('docked');
      if (host.parentElement !== ruleDialog) ruleDialog.prepend(host);
      frame.classList.toggle('compact', ruleDialog.clientWidth < 580);
      host.style.display = 'block';
      updateGuide();
      return;
    }
    const anchor = searchAnchor();
    const workspace = workspaceSlot(anchor);
    const docked = Boolean(anchor && workspace && !form.hidden);
    if (!docked || (headerDock && (headerDock.anchor !== anchor || headerDock.workspace !== workspace))) releaseHeaderDock();
    if (!docked) rejectedHeader = undefined;
    const rect = anchor?.getBoundingClientRect();
    const available = headerDock?.available ?? (rect && rect.height >= 18 && rect.height <= 75 && rect.width >= 160 &&
      rect.width <= innerWidth * .9 && rect.top >= 0 && rect.top <= 100 ? stripBounds(anchor, rect) : null);
    resultButton.disabled = !workspace;
    resultButton.title = workspace ? '' : t('Result panel is unavailable on this page.');
    if (!available || available.width < 180) { hideRunner(); return; }
    const finished = completed();
    const width = Math.min(available.width, Math.max(rect.width, finished ? 530 : 760));
    const center = rect.left + rect.width / 2;
    const left = Math.max(available.left, Math.min(center - width / 2, available.left + available.width - width));
    const height = Math.max(rect.height, finished ? 36 : 58);
    const top = Math.max(0, rect.top + (rect.height - height) / 2);
    frame.style.setProperty('--strip-left', `${left}px`);
    frame.style.setProperty('--strip-top', `${top}px`);
    frame.style.setProperty('--strip-width', `${width}px`);
    frame.style.setProperty('--strip-height', `${height}px`);
    frame.classList.toggle('compact', width < 445);
    frame.classList.toggle('docked', docked);
    host.style.display = 'block';
    if (docked) {
      applyResultHeight();
      placeResults(anchor, workspace, available, top + height);
      updateResizeValue();
    } else if (host.parentElement !== document.documentElement) document.documentElement.append(host);
    updateGuide();
  }
  function hideRunner() {
    releaseHeaderDock();
    finishDialog.close();
    setOverflowOpen(false);
    host.style.display = 'none';
    hideGuide();
  }
  function inFullscreen() { return Boolean(document.fullscreenElement || document.webkitFullscreenElement); }
  function renderDraft() {
    if (!current()) return;
    const draft = { ...run.draft, ...sending, ...dirty };
    for (const [key, input] of Object.entries(draftFields)) {
      if (root.activeElement !== input) input.value = draft[key] ?? '';
    }
    const summary = find('[data-context-summary]');
    const context = [draft.environment?.trim() || t('Environment missing'), draft.build?.trim() ? t('Build {build}', { build: draft.build.trim() }) : t('Build missing')].join(' · ');
    if (summary.textContent !== context) summary.textContent = summary.title = context;
    for (const button of verdictButtons) button.setAttribute('aria-pressed', String(button.dataset.verdict === draft.status));
    find('[data-reason]').hidden = !draft.status || executed.includes(draft.status);
    find('[data-copied]').hidden = !draft.actualFromExpected || 'actual' in dirty || 'actual' in sending;
    const message = t(saveState || (run.draft.updatedAt ? 'Draft saved' : ''));
    const feedback = find('[data-draft]');
    if (feedback.textContent !== message) feedback.textContent = message;
  }
  function renderEarlyResults() {
    const { endedEarly, cases, results, draft } = run;
    const total = find('[data-early-total]');
    const untested = find('[data-early-untested]');
    total.hidden = untested.hidden = find('[data-early-results]').hidden = !endedEarly;
    if (!endedEarly) return;
    total.lastElementChild.textContent = cases.length;
    untested.lastElementChild.textContent = cases.length - endedEarly.saved;
    const key = [run.id, endedEarly.at, endedEarly.saved, language].join(':');
    if (earlyResultsKey === key) return;
    earlyResultsKey = key;
    const rows = new DocumentFragment();
    cases.forEach((item, index) => {
      const result = results[index];
      const row = document.createElement('tr');
      const caseCell = document.createElement('th');
      caseCell.scope = 'row';
      caseCell.textContent = item.id;
      caseCell.append(document.createElement('br'), item.title);
      const statusCell = document.createElement('td');
      statusCell.textContent = t(executed.includes(result.status) ? result.status : 'NOT TESTED');
      const details = document.createElement('td');
      const addLine = (text, hint = false) => {
        if (!text) return;
        const line = document.createElement('p');
        if (hint) line.className = 'hint';
        line.textContent = text;
        details.append(line);
      };
      addLine(result.actual);
      addLine(result.endedEarly ? t('Run ended early') : result.reason);
      if (result.stoppedAtStep) {
        addLine(t('Stopped at step {step}/{total}', { step: result.stoppedAtStep, total: item.steps.length }), true);
        const notes = [!draft.actualFromExpected && draft.actual?.trim(), draft.reason?.trim()].filter(Boolean);
        if (notes.length) addLine(t('Draft') + ' · ' + notes.join('\n'), true);
      }
      row.append(caseCell, statusCell, details);
      rows.append(row);
    });
    find('[data-early-rows]').replaceChildren(rows);
  }

  function render() {
    const item = current();
    const finished = completed();
    if (!finished) earlyResultsKey = undefined;
    const progress = find('[data-run-progress]');
    progress.hidden = !item;
    if (item) {
      const total = run.cases.length;
      const saved = run.results.length;
      progress.textContent = t('In progress') + ' · ' + t('{total} total · {saved} saved · {remaining} remaining', { total, saved, remaining: total - saved });
    }
    finishAction.hidden = !item;
    if (finishDialog.open && (!item || run.id !== finishSnapshot?.runId)) finishDialog.close();
    frame.classList.toggle('completed', finished);
    if (!item) {
      if (finished) {
        if (caseId !== undefined || run.id !== runId) {
          form.scrollTop = 0;
          setOverflowOpen(false);
          setResultOpen(true);
        }
        caseId = undefined;
        runId = run.id;
        const title = t(run.endedEarly ? 'Ended early' : 'Run complete');
        const barStep = find('[data-bar-step]');
        if (barStep.textContent !== title) barStep.textContent = title;
        barStep.title = title;
        find('[data-bar-title]').textContent = run.workbook ?? '';
        find('[data-bar-title]').title = run.workbook ?? '';
        find('[data-title]').textContent = t('Run results');
        const saved = run.endedEarly?.saved ?? run.results.length;
        find('[data-completion-count]').textContent = `${saved}/${run.cases.length}`;
        find('[data-completion-workbook]').textContent = run.workbook ?? '';
        renderEarlyResults();
        layout();
      } else {
        setResultOpen(false);
        layout();
        caseId = undefined;
        runId = undefined;
      }
      return;
    }
    if (item.id !== caseId || run.id !== runId) {
      clearTimeout(draftTimer);
      if (run.id !== runId) {
        setResultOpen(true);
      }
      caseId = item.id;
      runId = run.id;
      dirty = {};
      sending = {};
      saveState = '';
      for (const [key, input] of Object.entries(draftFields)) input.value = run.draft[key] ?? '';
      find('[data-context]').open = false;
      setOverflowOpen(false);
      renderExpected(item.expected ?? '');
      form.scrollTop = 0;
      lastError = '';
    }
    renderDraft();
    const text = item.steps[run.step] ?? t('Record Actual Result and status.');
    find('[data-case]').textContent = `QA ${item.id.split('-').at(-1)}`;
    find('[data-case]').title = item.id;
    find('[data-panel-case]').textContent = item.id;
    find('[data-case-count]').textContent = t('Case {current}/{total}', { current: run.index + 1, total: run.cases.length });
    find('[data-step-count]').textContent = run.step < item.steps.length
      ? t('Step {step}/{total}', { step: run.step + 1, total: item.steps.length })
      : t('Steps complete');
    const barStep = find('[data-bar-step]');
    if (barStep.textContent !== text) barStep.textContent = text;
    barStep.title = text;
    const barTitle = find('[data-bar-title]');
    barTitle.textContent = item.title;
    barTitle.title = item.title;
    find('[data-step-label]').textContent = run.step < item.steps.length ? t('Step {step} of {total}', { step: run.step + 1, total: item.steps.length }) : t('Steps complete');
    find('[data-step]').textContent = text;
    find('[data-back]').disabled = run.step === 0;
    const next = find('[data-next]');
    const lastStep = run.step === item.steps.length - 1;
    const nextLabel = t(lastStep ? 'Finish steps' : 'Next');
    next.hidden = run.step >= item.steps.length;
    next.setAttribute('aria-label', nextLabel);
    next.title = nextLabel;
    find('[data-next-label]').textContent = nextLabel;
    find('[data-next-label]').classList.toggle('finish-label', lastStep);
    find('[data-finish-icon]').hidden = !lastStep;
    find('[data-title]').textContent = item.title;
    const evidence = run.evidence.filter(entry => entry.caseId === item.id && entry.review?.status !== 'excluded');
    const pending = evidence.filter(entry => entry.review?.status !== 'approved').length;
    const evidenceStatus = evidence.length ? [t('Evidence: {count} attached', { count: evidence.length }),
      pending && t('{count} need review in the Chrome popup', { count: pending })
    ].filter(Boolean).join(' · ') : t('Evidence: none captured');
    const evidenceFeedback = find('[data-evidence]');
    if (evidenceFeedback.textContent !== evidenceStatus) evidenceFeedback.textContent = evidenceStatus;
    const alert = find('[role="alert"]');
    alert.hidden = !lastError;
    alert.textContent = lastError ? errorText(language, lastError) : '';
    layout();
  }
  function errorMessage(error) {
    lastError = String(error.message ?? error);
    if (current() && !nativeSearch) setResultOpen(true);
    render();
  }
  async function send(type, fields = {}) {
    const requestedRunId = run?.id;
    const response = await chrome.runtime.sendMessage({ type, runId: requestedRunId, caseId: current()?.id, ...fields });
    if (run?.id !== requestedRunId) return;
    if (response?.error) throw new Error(response.error);
    if (response && 'value' in response && !(type === 'sync-step' && response.value === null)) {
      run = response.value;
      render();
    }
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
          saveState = 'Draft not saved · Edit a field to retry';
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
    if (stepTransition || !current() || capture || annotation) return;
    const context = { runId: run.id, caseId: current().id, from: run.step };
    if (back) manualStepRun = `${context.runId}:${context.caseId}`;
    stepTransition = (async () => {
      await flushDraft();
      if (run?.id !== context.runId || current()?.id !== context.caseId || run.step !== context.from) return;
      await send('step', { ...context, back });
      if (run?.id === context.runId && current()?.id === context.caseId && run.step === current().steps.length) {
        setResultOpen(true);
        render();
        focusResult();
      }
    })().catch(errorMessage).finally(() => {
      stepTransition = undefined;
      scheduleGuide();
    });
    await stepTransition;
  }

  function syncClickedStep(event) {
    if (!event.isTrusted || event.button !== 0 || event.detail > 1 || !current() ||
        stepTransition || capture || annotation || nativeSearch) return;
    const path = event.composedPath();
    if (path.includes(host) || path.includes(guideHost) || catalog?.owns(path)) return;
    const from = run.step;
    const to = guidedSteps.stepAfterClick(document, current(), from, path,
      guidedSteps.dialogSurface(document), location.pathname, innerWidth, innerHeight);
    if (to === undefined || to === from) return;

    // Start the worker write before the site click can navigate away.
    const activeRunId = run.id;
    const activeCaseIndex = run.index;
    stepTransition = send('sync-step', { from, to, index: activeCaseIndex }).catch(error => {
      if (run?.id === activeRunId && run.index === activeCaseIndex) errorMessage(error);
    }).finally(() => {
      stepTransition = undefined;
      scheduleGuide();
    });
  }
  function setSearch(open) {
    nativeSearch = open;
    layout();
  }

  async function requestRunnerVisibility(hidden) {
    const response = await chrome.runtime.sendMessage({ type: 'runner-visibility-preference', hidden });
    if (typeof response?.value !== 'boolean') throw new Error(response?.error || 'Reload the QA tab and try again.');
    return response.value;
  }

  function runnerVisibility(hidden) {
    if (typeof hidden !== 'boolean') return visibilityReady.then(() => ({ hidden: runnerHidden }));
    const update = visibilityReady.then(async () => {
      if (hidden === runnerHidden) return;
      runnerHidden = await requestRunnerVisibility(hidden);
      if (runnerHidden) setCaptureMenu(false);
      layout();
    });
    visibilityReady = update.catch(() => {});
    return update.then(() => ({ hidden: runnerHidden }));
  }

  async function continueCurrentCase(message) {
    if (run?.id !== message.runId || current()?.id !== message.caseId) {
      return { error: 'The current run changed. Reopen the QA Runner popup.' };
    }
    if (inFullscreen()) return { error: 'Exit fullscreen, then try again.' };
    if (nativeSearch) {
      nativeButton()?.click();
      setSearch(false);
      await new Promise(requestAnimationFrame);
      if (run?.id !== message.runId || current()?.id !== message.caseId) {
        return { error: 'The current run changed. Reopen the QA Runner popup.' };
      }
    }
    await runnerVisibility(false);
    if (run?.id !== message.runId || current()?.id !== message.caseId) {
      return { error: 'The current run changed. Reopen the QA Runner popup.' };
    }
    render();
    if (host.style.display === 'none') return { error: 'The QA Runner controls are unavailable on this page.' };
    if (form.hidden) find('[data-next]:not([hidden]), [data-result]').focus();
    else focusResult();
    return { ok: true };
  }

  function focusResult() {
    const target = completed() ? find('[data-title]') : verdictButtons.find(button => button.getAttribute('aria-pressed') === 'true') ?? verdictButtons[0];
    target.focus();
  }
  function setResultOpen(open) {
    form.hidden = !open;
    const button = find('[data-result]');
    button.setAttribute('aria-expanded', String(open));
    button.textContent = t(completed() ? (open ? 'Hide results' : 'View results') : 'Result');
  }
  let resultHeight;
  let resultDrag;
  function resultHeightLimits() {
    const max = Math.max(48, Math.floor(innerHeight * .56));
    return { min: Math.min(80, max), max };
  }
  function applyResultHeight() {
    if (resultHeight === undefined) return;
    const { min, max } = resultHeightLimits();
    form.style.setProperty('--result-height', `${Math.max(min, Math.min(max, resultHeight))}px`);
  }
  function updateResizeValue() {
    const { min, max } = resultHeightLimits();
    const height = Math.round(form.getBoundingClientRect().height);
    resultResize.setAttribute('aria-valuemin', Math.min(min, height));
    resultResize.setAttribute('aria-valuemax', max);
    resultResize.setAttribute('aria-valuenow', height);
  }
  function resizeResult(height) {
    const { min, max } = resultHeightLimits();
    resultHeight = Math.round(Math.max(min, Math.min(max, height)));
    layout();
  }
  function setOverflowOpen(open) {
    if (overflowActions.hidden === !open) return;
    overflowActions.hidden = !open;
    overflowToggle.setAttribute('aria-expanded', String(open));
  }
  function renderFinishDialog() {
    const { index, total, saved } = finishSnapshot;
    find('[data-finish-position]').textContent = t('Case {current}/{total}', { current: index + 1, total });
    find('[data-finish-total]').textContent = total;
    find('[data-finish-saved]').textContent = saved;
    find('#qa-finish-description').textContent = t('{count} cases without a saved result will be marked Not tested.', { count: total - saved });
    finishFeedback.textContent = finishMessage && t(finishMessage);
    finishFeedback.hidden = !finishMessage;
  }
  function captureFinishSnapshot() {
    finishSnapshot = { runId: run.id, index: run.index, step: run.step,
      saved: run.results.length, total: run.cases.length, updatedAt: run.updatedAt };
    renderFinishDialog();
  }
  function cancelFinish() {
    if (finishConfirm.disabled) return;
    finishDialog.close();
    overflowToggle.focus({ preventScroll: true });
    scheduleGuide();
  }
  async function openFinish() {
    if (!current() || capture || annotation || finishAction.disabled) return;
    const id = run.id;
    finishAction.disabled = true;
    try {
      await flushDraft();
      if (!current() || run.id !== id || !overflowToggle.isConnected || host.style.display === 'none') return;
      setOverflowOpen(false);
      finishMessage = '';
      captureFinishSnapshot();
      hideGuide();
      finishDialog.showModal();
    } catch (error) { errorMessage(error); }
    finally { finishAction.disabled = false; }
  }
  async function confirmFinish() {
    if (finishConfirm.disabled || !finishDialog.open) return;
    finishConfirm.disabled = finishCancel.disabled = true;
    finishDialog.setAttribute('aria-busy', 'true');
    const snapshot = finishSnapshot;
    finishMessage = '';
    renderFinishDialog();
    try {
      await send('finish-early', snapshot);
      if (run?.id !== snapshot.runId) return;
      if (completed()) {
        if (!form.hidden && host.style.display !== 'none') focusResult();
      } else if (finishDialog.open) {
        finishMessage = 'The run changed. Review the updated counts and confirm again.';
        captureFinishSnapshot();
      }
    } catch {
      if (finishDialog.open) {
        finishMessage = 'Could not finish the run. Try again.';
        renderFinishDialog();
      }
    } finally {
      finishConfirm.disabled = finishCancel.disabled = false;
      finishDialog.removeAttribute('aria-busy');
      if (finishDialog.open) finishConfirm.focus();
    }
  }
  function closeResult() {
    setResultOpen(false);
    render();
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
  function setCaptureMenu(open) {
    find('#qa-capture-options').hidden = !open;
    find('[data-capture-menu]').setAttribute('aria-expanded', String(open));
  }
  function annotationIsCurrent() {
    return annotation && annotation.runId === run?.id && annotation.caseId === current()?.id && annotation.step === run?.step &&
      annotation.url === location.href && annotation.width === innerWidth && annotation.height === innerHeight && !inFullscreen();
  }
  function closeAnnotation() {
    annotation?.editor.close();
    annotation = undefined;
    render();
    if (!form.hidden && host.style.display !== 'none') find('[data-capture-menu]').focus({ preventScroll: true });
  }
  function startAnnotation() {
    setCaptureMenu(false);
    if (annotation || capture || !current()) return;
    const error = captureError();
    if (error) return errorMessage(error);
    clearError();
    const state = { runId: run.id, caseId: current().id, step: run.step, url: location.href, width: innerWidth, height: innerHeight };
    state.editor = globalThis.qaRunnerAnnotation.createAnnotation({ translate: t, onCancel: closeAnnotation, async onSave() {
      try {
        await flushDraft();
        if (annotation !== state || !annotationIsCurrent()) throw new Error('The capture view changed. Capture again.');
        await send('capture', { annotated: true, from: state.step });
        if (annotation === state) closeAnnotation();
      } catch (failure) {
        if (annotation === state) state.editor.error(errorText(language, failure.message));
        else if (current()) errorMessage(failure);
      }
    } });
    annotation = state;
    layout();
  }
  function restoreCapture(id) {
    if (capture?.id !== id) return;
    clearTimeout(capture.timer);
    if (capture.annotated) annotation?.editor.capturing(false);
    capture = undefined;
    layout();
  }
  function prepareCapture(id, annotated, respond) {
    const error = captureError();
    if (error || capture) { respond({ error: error || 'Another capture is already running.' }); return false; }
    if (annotated ? !annotationIsCurrent() || !annotation.editor.ready() : Boolean(annotation)) {
      respond({ error: annotated ? 'The capture view changed. Capture again.' : 'Finish or cancel your annotation first.' });
      return false;
    }
    capture = { id, annotated, timer: setTimeout(() => restoreCapture(id), 8000) };
    if (annotated) annotation.editor.capturing(true);
    layout();
    const deadline = setTimeout(() => {
      restoreCapture(id);
      respond({ error: 'Chrome did not paint the clean frame. Capture again.' });
    }, 1500);
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (capture?.id !== id) return;
      clearTimeout(deadline);
      const viewError = captureError();
      if (viewError || (annotated && !annotationIsCurrent())) { restoreCapture(id); respond({ error: viewError || 'The capture view changed. Capture again.' }); }
      else respond({ ready: true, fullscreen: inFullscreen() });
    }));
    return true;
  }
  function rejectResult(message, control) {
    errorMessage(message);
    const context = control.closest('[data-context]');
    if (context) context.open = true;
    control.setAttribute('aria-invalid', 'true');
    control.focus();
  }

  find('[data-back]').addEventListener('click', () => step(true));
  find('[data-next]').addEventListener('click', () => step(false));
  find('[data-guidance]').addEventListener('click', () => {
    guidanceEnabled = !guidanceEnabled;
    setOverflowOpen(false);
    overflowToggle.focus();
    layout();
  });
  find('[data-result]').addEventListener('click', () => { if (form.hidden) { setResultOpen(true); render(); focusResult(); } else closeResult(); });
  find('[data-close]').addEventListener('click', closeResult);
  resultResize.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    resultDrag = { pointer: event.pointerId, y: event.clientY, height: form.getBoundingClientRect().height };
    resultResize.setPointerCapture(event.pointerId);
    resultResize.focus({ preventScroll: true });
  });
  resultResize.addEventListener('pointermove', event => {
    if (event.pointerId === resultDrag?.pointer) resizeResult(resultDrag.height + event.clientY - resultDrag.y);
  });
  resultResize.addEventListener('lostpointercapture', () => { resultDrag = undefined; });
  resultResize.addEventListener('keydown', event => {
    const height = form.getBoundingClientRect().height;
    const { min, max } = resultHeightLimits();
    const sizes = { ArrowUp: height + 24, ArrowDown: height - 24, Home: min, End: max };
    if (!Object.hasOwn(sizes, event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    resizeResult(sizes[event.key]);
  });
  find('[data-open-report]').addEventListener('click', async event => {
    const button = event.currentTarget;
    const feedback = find('[data-report-error]');
    button.disabled = true;
    feedback.textContent = '';
    try {
      const response = await chrome.runtime.sendMessage({ type: 'open-report', runId: run?.id });
      if (!response?.value) throw new Error(response?.error || 'Could not open the report. Try again.');
    } catch (error) { feedback.textContent = errorText(language, error.message); }
    finally { button.disabled = false; }
  });
  overflowToggle.addEventListener('click', () => setOverflowOpen(overflowActions.hidden));
  finishAction.addEventListener('click', openFinish);
  finishCancel.addEventListener('click', cancelFinish);
  finishConfirm.addEventListener('click', confirmFinish);
  finishDialog.addEventListener('cancel', event => { event.preventDefault(); cancelFinish(); });
  find('[data-search]').addEventListener('click', () => {
    const button = nativeButton();
    if (!button) return;
    setSearch(true);
    button.click();
    searchAnchor()?.querySelector('input')?.focus();
  });
  find('[data-capture]').addEventListener('click', async event => {
    const button = event.currentTarget;
    setCaptureMenu(false);
    button.disabled = true;
    button.textContent = t('Capturing…');
    clearError();
    const context = { runId: run?.id, caseId: current()?.id, from: run?.step };
    try {
      await flushDraft();
      if (run?.id === context.runId && current()?.id === context.caseId) await send('capture', context);
    } catch (error) { errorMessage(error); }
    finally { button.disabled = false; button.textContent = t('Capture evidence'); }
  });
  find('[data-capture-menu]').addEventListener('click', () => {
    const open = find('#qa-capture-options').hidden;
    setCaptureMenu(open);
    if (open) find('[data-annotate]').focus();
  });
  find('[data-annotate]').addEventListener('click', startAnnotation);
  for (const [field, input] of Object.entries(draftFields)) {
    const isEnvironment = field === 'environment';
    input.addEventListener(isEnvironment ? 'change' : 'input', () => editDraft({ [field]: input.value }, isEnvironment));
    input.addEventListener('blur', () => flushDraft().catch(errorMessage));
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) flushDraft().catch(errorMessage);
  });
  for (const button of verdictButtons) button.addEventListener('click', () => editDraft({ status: button.dataset.verdict }, true));
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const submit = find('button[type="submit"]');
    if (submit.disabled || !current()) return;
    submit.disabled = true;
    clearError();
    const initialCase = caseId;
    const initialRun = runId;
    try {
      await flushDraft();
      if (initialCase !== caseId || initialRun !== runId) return;
      const status = run.draft.status;
      const verdict = verdictButtons.find(button => button.dataset.verdict === status);
      if (!verdict) return rejectResult('Choose a status.', verdictButtons[0]);
      if (executed.includes(status) && !actual.value.trim()) return rejectResult('Enter Actual Result.', actual);
      if (!executed.includes(status) && !reason.value.trim()) return rejectResult('Enter a reason for this status.', reason);
      if (status === 'FAIL' && !run.evidence.some(entry => entry.caseId === caseId && entry.review?.status !== 'excluded')) {
        return rejectResult('Capture evidence before saving FAIL.', find('[data-capture]'));
      }
      if (!environment.value) return rejectResult('Choose an environment.', environment);
      const selectedBuild = build.value.trim();
      if (!selectedBuild) return rejectResult('Enter the build shown in About.', build);
      const previous = run.results.at(-1);
      if (previous?.environment && previous.build && (previous.environment !== environment.value || previous.build !== selectedBuild) &&
          !window.confirm(t('Confirm the environment and build before saving.\nPrevious: {oldEnvironment} · {oldBuild}\nCurrent: {environment} · {build}', {
            oldEnvironment: previous.environment, oldBuild: previous.build, environment: environment.value, build: selectedBuild
          }))) return;
      await send('save', { status, actual: actual.value, reason: reason.value, environment: environment.value, build: selectedBuild });
      if (!form.hidden && host.style.display !== 'none') find('[data-title]').focus({ preventScroll: true });
    } catch (error) { errorMessage(error); }
    finally { submit.disabled = false; }
  });
  window.addEventListener('keydown', event => {
    if (finishDialog.open) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        cancelFinish();
      }
      return;
    }
    if (annotation) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopImmediatePropagation();
        if (!annotation.editor.ready()) closeAnnotation();
      }
      return;
    }
    if (event.key === 'Escape' && !find('#qa-capture-options').hidden) {
      setCaptureMenu(false);
      find('[data-capture-menu]').focus();
      event.stopPropagation();
      return;
    }
    if (event.key === 'Escape' && nativeSearch) {
      setTimeout(() => setSearch(false), 0);
    } else if (!hasRunnerContext()) return;
    else if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key.toLowerCase() === 'k') {
      setSearch(true);
    } else if (event.key === 'Escape' && !overflowActions.hidden) {
      setOverflowOpen(false);
      overflowToggle.focus();
      event.stopPropagation();
    } else if (event.key === 'Escape' && !form.hidden && form.contains(root.activeElement)) {
      closeResult();
    }
  }, true);
  function dismissOverflowOutside(event) {
    if (!overflowActions.hidden && !event.composedPath().includes(overflow)) setOverflowOpen(false);
  }
  document.addEventListener('focusin', dismissOverflowOutside, true);
  document.addEventListener('pointerdown', dismissOverflowOutside, true);
  document.addEventListener('pointerdown', event => {
    if (!find('#qa-capture-options').hidden && !event.composedPath().includes(find('.capture-actions'))) setCaptureMenu(false);
  }, true);
  window.addEventListener('click', syncClickedStep, true);
  document.addEventListener('click', event => {
    // Ignore the synthetic click from the Runner that opens Smart Search.
    if (nativeSearch && event.isTrusted && nativeButton()?.contains(event.target)) {
      setTimeout(() => setSearch(false), 0);
    }
  }, true);
  chrome.runtime.onMessage.addListener((message, sender, respond) => {
    if (sender.id !== chrome.runtime.id) return;
    if (message.type === 'run-updated') {
      run = message.run;
      if (annotation && !annotationIsCurrent()) closeAnnotation();
      else render();
    }
    if (message.type === 'qa-error') errorMessage(message.error);
    if (message.type === 'runner-visibility') {
      runnerVisibility(message.hidden).then(respond, error => respond({ error: error.message }));
      return true;
    }
    if (message.type === 'continue-current-case') {
      continueCurrentCase(message).then(respond, error => respond({ error: error.message }));
      return true;
    }
    if (message.type === 'flush-run-draft') {
      if (run?.id !== message.runId) { respond({ error: 'The current run changed. Reopen the QA Runner popup.' }); return false; }
      flushDraft().then(() => respond({ ok: true }), error => respond({ error: error.message }));
      return true;
    }
    if (message.type === 'prepare-capture') return prepareCapture(message.captureId, message.annotated === true, respond);
    if (message.type === 'check-capture') respond({ ready: capture?.id === message.captureId && !captureError() && host.style.display === 'none' && guideHost.hidden &&
      (!capture.annotated || (annotationIsCurrent() && annotation.editor.cleanFrame())), fullscreen: inFullscreen() });
    if (message.type === 'restore-capture') { restoreCapture(message.captureId); respond({ ok: true }); }
  });
  const observer = new MutationObserver(records => {
    if (records.every(record => record.target === guideHost)) return;
    if (!hasRunnerContext() || mayRender) return;
    mayRender = true;
    requestAnimationFrame(() => { mayRender = false; layout(); });
  });
  observer.observe(document.documentElement, { childList: true, characterData: true, subtree: true, attributes: true,
    attributeFilter: ['aria-selected', 'aria-expanded', 'aria-hidden', 'aria-disabled', 'disabled', 'hidden'] });
  new ResizeObserver(() => {
    if (headerDock && !form.hidden) layout();
  }).observe(form);
  function scheduleGuide() {
    if (guideFrame || !guidanceEnabled || !current()) return;
    guideFrame = requestAnimationFrame(() => {
      guideFrame = undefined;
      if (host.style.display !== 'none') updateGuide();
    });
  }
  document.addEventListener('scroll', scheduleGuide, { capture: true, passive: true });
  document.addEventListener('transitionend', scheduleGuide);
  document.addEventListener('animationend', scheduleGuide);
  document.addEventListener('toggle', event => {
    if (event.target !== guideHost) scheduleGuide();
  }, true);
  document.addEventListener('change', scheduleGuide);
  document.addEventListener('input', scheduleGuide);
  window.addEventListener('resize', () => {
    releaseHeaderDock();
    rejectedHeader = undefined;
    layout();
  });
  function cancelAnnotationOnViewChange() {
    if (!annotation) return;
    closeAnnotation();
    if (current()) errorMessage('The capture view changed. Capture again.');
  }
  for (const event of ['resize', 'popstate', 'hashchange', 'fullscreenchange', 'webkitfullscreenchange']) {
    window.addEventListener(event, cancelAnnotationOnViewChange);
  }
  document.addEventListener('scroll', () => {
    if (annotation?.editor.hasMarks()) cancelAnnotationOnViewChange();
  }, { capture: true, passive: true });
  document.addEventListener('fullscreenchange', layout);
  document.addEventListener('webkitfullscreenchange', layout);
  function applyLanguage(value) {
    language = normalizeLanguage(value);
    host.lang = language;
    translateMarkup(root, language);
    if (finishDialog.open) renderFinishDialog();
    setResultOpen(!form.hidden);
    for (const button of verdictButtons) button.textContent = t(button.dataset.verdict);
    const button = find('[data-capture]');
    button.textContent = t(button.disabled ? 'Capturing…' : 'Capture evidence');
    render();
  }
  let preferenceChanged = false;
  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes[languageKey]) return;
    preferenceChanged = true;
    applyLanguage(changes[languageKey].newValue);
  });
  applyLanguage(language);
  catalog = globalThis.qaRunnerCatalog.create({ translate: t, send, language: () => language });
  window.navigation?.addEventListener('currententrychange', layout);
  layout();
  chrome.storage.local.get(languageKey).then(preference => {
    if (!preferenceChanged) applyLanguage(preference[languageKey]);
  }).catch(() => {});
  visibilityReady = requestRunnerVisibility().catch(() => false).then(hidden => {
    runnerHidden = hidden;
    layout();
  });
  invoke('get-run');
})();
