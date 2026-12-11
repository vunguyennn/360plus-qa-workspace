(() => {
  function drawMark(context, mark) {
    const { start, end, kind, color, weight, text } = mark;
    context.strokeStyle = context.fillStyle = color;
    context.lineWidth = weight;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    if (kind === 'oval') {
      context.ellipse((start.x + end.x) / 2, (start.y + end.y) / 2,
        Math.max(1, Math.abs(start.x - end.x) / 2), Math.max(1, Math.abs(start.y - end.y) / 2), 0, 0, Math.PI * 2);
    } else if (kind === 'rectangle') {
      context.rect(start.x, start.y, end.x - start.x, end.y - start.y);
    } else if (kind === 'arrow') {
      const angle = Math.atan2(end.y - start.y, end.x - start.x);
      const head = Math.max(11, weight * 3);
      context.moveTo(start.x, start.y);
      context.lineTo(end.x, end.y);
      for (const offset of [-0.5, 0.5]) {
        context.moveTo(end.x, end.y);
        context.lineTo(end.x - head * Math.cos(angle + offset), end.y - head * Math.sin(angle + offset));
      }
    } else {
      const { width, height } = context.canvas.getBoundingClientRect();
      context.font = '600 15px system-ui';
      context.textBaseline = 'top';
      const box = Math.min(width - 8, context.measureText(text).width + 14);
      if (box <= 14) return;
      const x = Math.max(4, Math.min(start.x, width - box - 4));
      const y = Math.max(4, Math.min(start.y, height - 28));
      context.fillRect(x, y, box, 25);
      context.fillStyle = '#fff';
      context.fillText(text, x + 7, y + 4, box - 14);
    }
    context.stroke();
  }

  function createAnnotation({ translate, onCancel, onSave }) {
    const host = document.createElement('div');
    host.style.cssText = 'all:initial;position:fixed;inset:0;z-index:2147483647';
    const shadow = host.attachShadow({ mode: 'open' });
    shadow.innerHTML = `<style>
      :host { color-scheme:light dark; }
      * { box-sizing:border-box; }
      canvas { position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:crosshair; }
      .toolbar { position:absolute;left:12px;top:72px;max-width:calc(100% - 24px);max-height:calc(100% - 84px);overflow:auto;
        display:grid;gap:7px;padding:9px;border:1px solid light-dark(#b6d4ca,#47655a);border-radius:10px;
        background:light-dark(#fff,#192d26);color:light-dark(#142d25,#edf6f1);box-shadow:0 6px 20px #0003;font:14px/1.4 system-ui,sans-serif; }
      .tools,.actions { display:grid;gap:4px; }
      .settings { display:flex;align-items:center;flex-wrap:wrap;gap:5px; }
      label { display:flex;align-items:center;gap:4px;font-size:12px; }
      button,input,select { color:inherit;background:transparent;font:inherit;border:1px solid light-dark(#b6d4ca,#47655a);border-radius:6px;padding:5px 7px;min-height:32px; }
      button { text-align:start;cursor:pointer; }
      button:hover:enabled,button[aria-pressed=true] { background:light-dark(#e2f3eb,#29463b); }
      button[aria-pressed=true] { border-color:light-dark(#07594c,#a3e3ce); }
      button:disabled { opacity:.5; }
      button.primary { color:#fff;background:#07594c;border-color:#07594c; }
      :focus-visible { outline:2px solid light-dark(#07594c,#a3e3ce);outline-offset:1px; }
      input[type=color] { width:32px;padding:3px; }
      input[type=text] { width:min(150px,100%); }
      p { margin:0;font-size:12px;max-width:200px;overflow-wrap:anywhere; }
      [hidden] { display:none !important; }
      @media(max-height:600px) { .toolbar { top:12px;max-height:calc(100% - 24px); } }
      @media(pointer:coarse) { button,input,select { min-height:44px; } }
    </style>
    <canvas></canvas>
    <section class="toolbar" aria-label="${translate('Annotate evidence')}">
      <strong>${translate('Annotate evidence')}</strong>
      <div class="tools"></div>
      <div class="settings">
        <label>${translate('Color')} <input type="color" value="#bd3042"></label>
        <label>${translate('Line width')} <select><option value="2">2</option><option value="3" selected>3</option><option value="5">5</option></select></label>
      </div>
      <label class="note" hidden>${translate('Text')} <input type="text" maxlength="80"></label>
      <div class="settings">
        <button type="button" data-undo aria-label="${translate('Undo')}">↶</button>
        <button type="button" data-redo aria-label="${translate('Redo')}">↷</button>
      </div>
      <p data-status role="status"></p>
      <div class="actions"><button type="button" data-cancel>${translate('Cancel')}</button>
        <button type="button" class="primary" data-save>${translate('Capture & save')}</button></div>
    </section>`;
    const find = selector => shadow.querySelector(selector);
    const canvas = find('canvas');
    const context = canvas.getContext('2d');
    const toolbar = find('.toolbar');
    const undo = find('[data-undo]');
    const redo = find('[data-redo]');
    const save = find('[data-save]');
    const text = find('input[type=text]');
    const marks = [];
    const undone = [];
    let active = 'oval';
    let draft;
    let busy = false;
    let lastError = '';

    const choices = Object.entries({ oval: 'Oval', rectangle: 'Rectangle', arrow: 'Arrow', text: 'Text' }).map(([kind, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = translate(label);
      button.dataset.kind = kind;
      button.addEventListener('click', () => {
        active = kind;
        update();
        if (kind === 'text') text.focus();
      });
      find('.tools').append(button);
      return button;
    });

    function paint() {
      context.clearRect(0, 0, canvas.width, canvas.height);
      for (const mark of marks) drawMark(context, mark);
      if (draft) drawMark(context, draft);
    }
    function update() {
      for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.kind === active));
      find('.note').hidden = active !== 'text';
      undo.disabled = !marks.length;
      redo.disabled = !undone.length;
      save.disabled = busy || !marks.length;
      find('[data-cancel]').disabled = busy;
      find('[data-status]').textContent = lastError || translate(active === 'text' ? 'Click the page to place text.' : 'Drag on the page to draw.');
      paint();
    }
    function add(mark) {
      marks.push(mark);
      undone.length = 0;
      update();
    }
    function point(event) {
      const box = canvas.getBoundingClientRect();
      return { x: Math.max(0, Math.min(box.width, event.clientX - box.left)), y: Math.max(0, Math.min(box.height, event.clientY - box.top)) };
    }
    canvas.addEventListener('pointerdown', event => {
      if (busy || draft || event.button !== 0) return;
      const start = point(event);
      const mark = { kind: active, start, end: start, color: find('input[type=color]').value,
        weight: Number(find('select').value), text: text.value.trim() };
      if (active === 'text') {
        if (mark.text) add(mark);
        else text.focus();
        return;
      }
      draft = { ...mark, pointer: event.pointerId };
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove', event => {
      if (draft?.pointer !== event.pointerId) return;
      draft.end = point(event);
      paint();
    });
    canvas.addEventListener('pointerup', event => {
      if (draft?.pointer !== event.pointerId) return;
      const mark = draft;
      draft = undefined;
      mark.end = point(event);
      if (Math.hypot(mark.start.x - mark.end.x, mark.start.y - mark.end.y) > 3) add(mark);
      else paint();
    });
    canvas.addEventListener('pointercancel', () => { draft = undefined; paint(); });
    canvas.addEventListener('wheel', event => event.preventDefault(), { passive: false });
    undo.addEventListener('click', () => { if (!busy && marks.length) { undone.push(marks.pop()); update(); } });
    redo.addEventListener('click', () => { if (!busy && undone.length) { marks.push(undone.pop()); update(); } });
    find('[data-cancel]').addEventListener('click', onCancel);
    save.addEventListener('click', async () => {
      if (busy || !marks.length) return;
      busy = true;
      lastError = '';
      draft = undefined;
      update();
      try { await onSave(); }
      finally { busy = false; update(); }
    });

    document.documentElement.append(host);
    const bounds = canvas.getBoundingClientRect();
    const ratio = window.devicePixelRatio;
    canvas.width = Math.round(bounds.width * ratio);
    canvas.height = Math.round(bounds.height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    update();
    choices[0].focus();
    return {
      close: () => host.remove(),
      hasMarks: () => Boolean(marks.length || draft),
      ready: () => busy && marks.length > 0 && host.isConnected,
      capturing: value => { toolbar.hidden = value; },
      cleanFrame: () => toolbar.hidden && host.isConnected,
      error: message => { lastError = message; update(); }
    };
  }

  globalThis.qaRunnerAnnotation = { createAnnotation, drawMark };
})();
