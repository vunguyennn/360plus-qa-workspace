const assert = require('node:assert/strict');
const { existsSync, readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = name => readFileSync(join(__dirname, '..', name), 'utf8');

test('guided steps require the pilot case and exact instruction at its workbook position', () => {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  const { forStep } = context.qaRunnerGuidedSteps;
  const steps = ['Sign in as Workspace Admin Test', 'Open Spaces > Projects > AI_QA_TEST project > Rules', 'Click New Rule',
    'Enter Rule Name AI_QA_TEST_NS_<run ID>', 'Select the Note Submitted trigger', 'Select both templates', 'Save', 'Reopen the rule'];
  const item = { id: 'RULES-NOTE-SUBMITTED-AUTO-003', steps };
  assert.deepEqual(steps.map((_, index) => Boolean(forStep(item, index))), [false, true, true, true, true, true, true, false]);
  assert.equal(forStep({ ...item, id: 'OTHER-AUTO-003' }, 2).targets[0].exactName, 'New Rule');
  assert.equal(forStep({ ...item, steps: ['', '', 'Click Delete Rule'] }, 2), undefined);
  assert.equal(forStep({ ...item, id: 'RULES-NOTE-SUBMITTED-AUTO-001', steps: [...steps.slice(0, 3), 'Read the Trigger Type options'] }, 3).allowNoTarget, true);
  const templateCheck = { id: 'RULES-NOTE-SUBMITTED-AUTO-002', steps: steps.slice(0, 5) };
  assert.deepEqual(templateCheck.steps.map((_, index) => Boolean(forStep(templateCheck, index))), [false, true, true, true, true]);
  assert.equal(forStep(templateCheck, 4).targets.at(-1).name.test('Select Note Templates'), true);
  const nonPilot = { id: 'RULES-NOTE-SUBMITTED-AUTO-004', steps: [
    'Enter Rule Name AI_QA_TEST_NS_<run ID>', 'Select the Note Submitted trigger', 'Open Note Templates again', 'Save'
  ] };
  assert.equal(forStep(nonPilot, 0).targets[0].dialog, true);
  assert.equal(forStep(nonPilot, 1).targets[0].name.test('Note Submitted NEW'), true);
  assert.equal(forStep(nonPilot, 2).targets[0].name.test('Note Templates'), true);
  assert.equal(forStep(nonPilot, 3), undefined);
});

test('site click handler ignores Runner controls, synthetic clicks, and clicks during a step transition', async () => {
  const host = {};
  const launcher = {};
  const site = {};
  const item = { id: 'IMPORTED-101' };
  const requests = [];
  let finish;
  const context = {
    host, guideHost: {}, catalog: { owns: path => path.includes(launcher) }, document: {}, innerWidth: 100, innerHeight: 100, location: { pathname: '/aware/home' },
    current: () => item, run: { id: 'run-1', index: 0, step: 0 },
    guidedSteps: { dialogSurface: () => null, stepAfterClick: () => 1 },
    capture: undefined, annotation: undefined, nativeSearch: false, stepTransition: undefined,
    send: (type, fields) => {
      requests.push({ type, ...fields });
      return new Promise(resolve => { finish = resolve; });
    },
    scheduleGuide: () => {}, errorMessage: error => { throw error; }
  };
  const code = source('content.js').split('  function syncClickedStep(event) {')[1].split('  function setSearch')[0];
  vm.runInNewContext('function syncClickedStep(event) {' + code, context);
  const click = (overrides = {}) => context.syncClickedStep({
    isTrusted: true, button: 0, detail: 1, composedPath: () => [site], ...overrides
  });
  click({ composedPath: () => [host] });
  click({ composedPath: () => [launcher] });
  click({ isTrusted: false });
  click({ button: 1 });
  click({ detail: 2 });
  assert.equal(requests.length, 0);
  click();
  click();
  assert.deepEqual(requests.map(({ type, from, to, index }) => [type, from, to, index]), [['sync-step', 0, 1, 0]]);
  const pending = context.stepTransition;
  finish();
  await pending;
  assert.equal(context.stepTransition, undefined);
});

test('click synchronization uses the shared resolver for imported cases and skips only to a unique later step', () => {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  const { stepAfterClick } = context.qaRunnerGuidedSteps;
  const button = (innerText, left) => ({
    innerText, getAttribute: () => null, closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true, getBoundingClientRect: () => ({ left, top: 10, right: left + 20, bottom: 40 }),
    contains(hit) { return hit === this; }
  });
  const settings = button('Settings', 10);
  const save = button('Save', 40);
  const icon = {};
  const duplicate = button('Save', 70);
  let controls = [settings, save];
  const doc = {
    querySelectorAll: selector => selector.startsWith('[data-testid=') ? [] : controls,
    elementFromPoint: x => x < 35 ? settings : x < 65 ? save : duplicate
  };
  const click = (item, step, path, pathname = '/aware/home') =>
    stepAfterClick(doc, item, step, path, null, pathname, 100, 100);
  const item = { id: 'IMPORTED-001', steps: [
    'Click "Settings" in the application navigation.', 'Verify the panel', 'Bấm "Save".'
  ] };
  assert.equal(click(item, 0, [icon, settings]), 1);
  assert.equal(click(item, 0, [save]), 2);
  assert.equal(click(item, 2, [save]), 2);
  assert.equal(click(item, 3, [save]), undefined);
  assert.equal(click(item, 0, [icon]), undefined);
  assert.equal(click({ ...item, steps: [...item.steps, 'Click Save'] }, 0, [save]), undefined);
  assert.equal(click({ ...item, steps: ['Click Save', ...item.steps] }, 0, [save]), 1);
  controls.push(duplicate);
  assert.equal(click(item, 0, [save]), undefined);
  controls.pop();
  save.closest = () => save;
  assert.equal(click(item, 0, [save]), undefined);
  save.closest = () => null;

  const bundled = { id: 'IMPORTED-002', steps: ['Edit the details and click Save', 'Verify the result'] };
  assert.equal(click(bundled, 0, [save]), undefined);
  bundled.guidance = { 0: { instruction: bundled.steps[0], path: '/aware/home',
    target: { kind: 'buttonLabel', value: 'Save' } } };
  assert.equal(click(bundled, 0, [save]), 1);
  assert.equal(click(bundled, 0, [save], '/aware/rules'), undefined);
});

test('ordinary workbooks guide a single click and preserve manual execution for ambiguous instructions or controls', () => {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  const { forStep, resolve } = context.qaRunnerGuidedSteps;
  const item = { id: 'OTHER-101', steps: ['Click the “New Device” button.', 'Bấm Lưu.', 'Click Filters and New Device',
    'Click Filters then click “New Device”', 'Verify New Device', 'Click to proceed'] };
  assert.equal(forStep(item, 0).targets[0].exactName, 'New Device');
  assert.equal(forStep(item, 1).targets[0].exactName, 'Lưu');
  for (const index of [2, 3, 4, 5]) assert.equal(forStep(item, index), undefined);
  const button = (innerText, left) => ({
    innerText, getAttribute: () => null, closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true, getBoundingClientRect: () => ({ left, top: 10, right: left + 25, bottom: 40 }),
    contains(hit) { return hit === this; }
  });
  const first = button('NEW DEVICE', 10);
  const second = button('New Device', 50);
  let controls = [first, button('New Device Details', 50)];
  const doc = { querySelectorAll: () => controls, elementFromPoint: x => x < 40 ? first : second };
  const step = forStep(item, 0);
  assert.equal(resolve(doc, step, null, '/aware/manage/devices', 100, 100)?.left, 10);
  controls = [first, second];
  assert.equal(resolve(doc, step, null, '/aware/manage/devices', 100, 100), undefined);

  const pilot = { id: 'MANAGE-DEVICES-AUTO-006', steps: ['', '', 'Open filters and New Device'] };
  const deviceHint = forStep(pilot, 2);
  const example = JSON.parse(source('examples/manage-devices-pilot.json')).steps[0];
  assert.equal(deviceHint.path, example.path);
  assert.equal(deviceHint.targets[0].exactName, example.target.value);
});

test('configured guidance matches exact workbook steps and requires a unique reachable control on its path', () => {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  const { readConfig, forStep, resolve } = context.qaRunnerGuidedSteps;
  const item = { id: 'DEV-101', steps: ['Open Devices', 'Review device filters', 'Check status'] };
  const entry = { caseId: item.id, step: 1, instruction: 'Open   Devices', path: '/aware/manage/devices/',
    target: { kind: 'testId', value: 'device-open-control' } };
  const label = { ...entry, step: 2, instruction: item.steps[1], target: { kind: 'buttonLabel', value: 'Filter devices' } };
  const { guidance, issues } = readConfig(JSON.stringify({ version: 1, steps: [entry, label,
    { ...entry, instruction: 'Run stale instructions' }, { ...entry, path: '/aware/manage?query=value' },
    { ...entry, target: { kind: 'testId', value: 'injection"]' } },
    { ...entry, step: 3, instruction: item.steps[2] }, { ...entry, step: 3, instruction: item.steps[2] }] }), [item]);
  assert.deepEqual(Object.keys(guidance.get(item.id)), ['0', '1']);
  assert.deepEqual(Array.from(issues, issue => issue.row), [3, 4, 5, 6, 7]);
  assert.throws(() => readConfig('{broken', [item]), /valid JSON/);
  const configured = { ...item, guidance: guidance.get(item.id) };
  const step = forStep(configured, 0);
  assert.equal(step.path, '/aware/manage/devices');
  assert.equal(forStep({ ...configured, steps: ['Renamed'] }, 0), undefined);
  const node = {
    innerText: 'Filter devices', getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 10, top: 10, right: 80, bottom: 36 }), contains: element => element === node
  };
  let nodes = [node];
  const doc = { querySelectorAll: () => nodes, elementFromPoint: () => node };
  assert.equal(resolve(doc, step, null, '/aware/manage/devices/', 100, 100)?.left, 10);
  assert.equal(resolve(doc, step, null, '/aware/manage/other', 100, 100), undefined);
  assert.equal(resolve(doc, forStep(configured, 1), null, '/aware/manage/devices', 100, 100)?.left, 10);
  node.innerText = 'Filter devices now';
  assert.equal(resolve(doc, forStep(configured, 1), null, '/aware/manage/devices', 100, 100), undefined);
  nodes.push({ ...node, contains: () => true });
  assert.equal(resolve(doc, step, null, '/aware/manage/devices', 100, 100), undefined);
  nodes = [{ ...node, getBoundingClientRect: () => ({ left: 101, top: 10, right: 150, bottom: 40 }) }];
  assert.equal(resolve(doc, step, null, '/aware/manage/devices', 100, 100), undefined);
});

test('guided resolver rejects blocked, disabled, duplicated and out-of-scope click targets', () => {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  const { forStep, resolve } = context.qaRunnerGuidedSteps;
  const step = forStep({ id: 'RULES-NOTE-SUBMITTED-AUTO-004', steps: ['Click New Rule'] }, 0);
  const bounds = { left: 20, top: 20, right: 90, bottom: 40 };
  const button = () => ({
    innerText: 'New Rule', getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true, getBoundingClientRect: () => bounds,
    contains(hit) { return hit === this; }
  });
  const first = button();
  const second = { ...button(), getBoundingClientRect: () => ({ ...bounds, top: 60, bottom: 90 }) };
  const disabled = { ...button(), matches: () => true };
  let matches = [first, disabled];
  let covered = false;
  const doc = { querySelectorAll: () => matches, elementFromPoint: (_, y) => covered ? null : y < 50 ? first : second };
  const path = '/aware/projects/project/123/rules';
  assert.equal(resolve(doc, step, null, path, 500, 500)?.top, 20);
  assert.equal(resolve(doc, step, null, '/aware/manage/projects', 500, 500), undefined);
  assert.equal(resolve(doc, step, null, '/aware/projects/project/123/dashboard', 500, 500), undefined);
  covered = true;
  assert.equal(resolve(doc, step, null, path, 500, 500), undefined);
  covered = false;
  matches = [first, second];
  assert.equal(resolve(doc, step, null, path, 500, 500), undefined);
  const offscreen = { ...button(), getBoundingClientRect: () => ({ ...bounds, top: 520, bottom: 540 }) };
  matches = [offscreen];
  assert.equal(resolve(doc, step, null, path, 500, 500)?.scrollTo, offscreen);
});

test('shared Rules steps reach the icon-only New Rule, Alert Center and Notes targets observed on QA', () => {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  const { forStep, resolve } = context.qaRunnerGuidedSteps;
  const control = (testId, text = '', aria = null) => ({
    innerText: text, getAttribute: name => name === 'data-testid' ? testId : name === 'aria-label' ? aria : null,
    closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 10, top: 10, right: 50, bottom: 40 }), contains(hit) { return hit === this; }
  });
  const page = nodes => ({
    querySelectorAll: selector => nodes.filter(node => selector.split(',').some(part => {
      const id = part.match(/data-testid(\^|\$)?="([^"]+)"/);
      if (!id) return /button|input/.test(part) && !node.getAttribute('data-testid');
      const value = node.getAttribute('data-testid') ?? '';
      return id[1] === '^' ? value.startsWith(id[2]) : id[1] === '$' ? value.endsWith(id[2]) : value === id[2];
    })),
    elementFromPoint() { return nodes[0]; }, getElementById: () => null
  });
  const step = (id, text) => forStep({ id, steps: [text] }, 0);
  const at = (text, nodes, path) => resolve(page(nodes), step('RULES-NOTE-SUBMITTED-AUTO-012', text), null, path, 500, 500);

  const icon = control('projects-rules-add-rule-to-project-button');
  assert.equal(at('Click New Rule', [icon], '/aware/projects/project/16681/rules')?.left, 10);
  assert.equal(at('Click New Rule', [icon], '/aware/projects/project/16681/notes'), undefined);

  const entry = control('main-sidebar-item-alertCenter', 'Alert Center');
  const either = 'Open Alert Center > Info Alerts (or Action Alerts for an action rule)';
  assert.equal(at(either, [entry], '/aware/home')?.left, 10);
  assert.equal(at(either, [entry], '/aware/alerts-center/action-alerts'), undefined);
  const info = control('sidebar-item-link-_aware_alerts-center_info-alerts', 'Info Alerts');
  assert.equal(at('Open Alert Center > Info Alerts', [info], '/aware/alerts-center/action-alerts')?.left, 10);
  assert.equal(at('Open Alert Center > Info Alerts', [info], '/aware/alerts-center/info-alerts'), undefined);

  const search = { ...control(''), getAttribute: name => name === 'placeholder' ? 'Search by device, rule name, rule title, trigger, or trigger condition' : null };
  const searchPage = { querySelectorAll: selector => selector.startsWith('input[placeholder^="Search by device, rule name"]') ? [search] : [],
    elementFromPoint: () => search, getElementById: () => null };
  const searchStep = step('RULES-NOTE-SUBMITTED-AUTO-014', 'Search the rule name');
  assert.equal(resolve(searchPage, searchStep, null, '/aware/alerts-center/info-alerts', 500, 500)?.left, 10);
  assert.equal(resolve(searchPage, searchStep, null, '/aware/alerts-center/broadcast-events/list', 500, 500), undefined);

  const card = text => control('shared-ts-widget-table-toggle-quick-filter-status-action', text);
  const cards = [card('8 All'), card('0 Note Submitted'), card('0 SOS')];
  const cardPage = { querySelectorAll: () => cards, elementFromPoint: () => cards[1], getElementById: () => null };
  const header = step('RULES-NOTE-SUBMITTED-AUTO-019', 'Click the Note Submitted header filter');
  assert.equal(resolve(cardPage, header, null, '/aware/alerts-center/info-alerts', 500, 500)?.left, 10);
  assert.equal(resolve(cardPage, header, null, '/aware/alerts-center/action-alerts', 500, 500), undefined);

  const add = control('project-detail-note-button-add', '', 'New Note');
  assert.equal(at('Click New Note > Standard', [add], '/aware/projects/project/16681/notes')?.left, 10);
  assert.equal(step('RULES-NOTE-SUBMITTED-AUTO-006', 'Next to Alert').targets[0].tab, 'Trigger');
  assert.equal(step('RULES-NOTE-SUBMITTED-AUTO-031', 'Open Rules').targets.length, 1);
  assert.ok(step('RULES-NOTE-SUBMITTED-AUTO-009', 'Open Spaces > Subsites > [Subsite] > Rules > New Rule'));
});

test('case 035 resolves New Device, Camera and Stream Source Type without workbook mappings', () => {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  const { cameraProgress, forStep, resolve } = context.qaRunnerGuidedSteps;
  const path = '/aware/manage/devices';
  const item = { id: 'MANAGE-DEVICES-AUTO-035', steps: ['Sign in as Workspace Admin Test', 'Open Manage > Devices',
    'Click New Device > Camera', 'Choose RTMP Stream'] };
  const control = (innerText, left) => ({
    innerText, getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left, top: 70, right: left + 30, bottom: 100 }),
    contains(hit) { return hit === this; }
  });
  const button = control('New Device', 10);
  const menu = control('Camera', 60);
  const field = control('Stream Source Type', 100);
  const dialog = { querySelector: () => ({ textContent: 'New Camera' }), querySelectorAll: () => [field] };
  let visible = button;
  const doc = {
    querySelectorAll(selector) {
      if (selector.startsWith('mat-mdc-dialog-container')) return visible === field ? [dialog] : [];
      if (selector === '[role="menuitem"]') return visible === menu ? [menu] : [];
      return [visible];
    },
    elementFromPoint: () => visible
  };
  assert.equal(forStep(item, 1).path, '/aware/home');
  assert.equal(cameraProgress(doc, item, 0, path, 500, 500).advance, true);
  assert.equal(cameraProgress(doc, item, 2, path, 500, 500).target.left, 10);
  visible = menu;
  assert.equal(cameraProgress(doc, item, 2, path, 500, 500).target.left, 60);
  visible = field;
  assert.equal(cameraProgress(doc, item, 2, path, 500, 500).advance, true);
  assert.equal(resolve(doc, forStep(item, 3), null, path, 500, 500).left, 100);
  assert.equal(cameraProgress(doc, item, 3, path, 500, 500), undefined);
});

test('click guidance enters the top layer for a popover target and leaves on hiding', () => {
  const applicationPopover = {};
  let surface = applicationPopover;
  const field = {
    innerText: '', getAttribute: name => name === 'aria-label' ? 'Stream Source Type' : null,
    closest: selector => selector === ':popover-open' ? surface : null,
    matches: () => false, querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 40, top: 80, right: 240, bottom: 104 }),
    contains: element => element === field
  };
  const calls = [];
  const guideHost = {
    hidden: false, style: { display: 'block' },
    setAttribute: (...args) => calls.push(['set', ...args]),
    showPopover: () => calls.push(['show']),
    hidePopover: () => calls.push(['hide']),
    removeAttribute: name => calls.push(['remove', name])
  };
  const context = vm.createContext({ guideHost, guidePopover: null });
  vm.runInContext(source('guided-steps.js'), context);
  const { forStep, resolve } = context.qaRunnerGuidedSteps;
  const path = '/aware/manage/devices';
  const instruction = 'Choose RTMP Stream';
  const step = forStep({
    id: 'MANAGE-DEVICES-AUTO-035', steps: [instruction],
    guidance: { 0: { path, instruction, target: { kind: 'controlLabel', value: 'Stream Source Type' } } }
  }, 0);
  const doc = { querySelectorAll: () => [field], elementFromPoint: () => field };
  const content = source('content.js');
  const { setGuidePopover, hideGuide } = vm.runInContext(
    `${content.slice(content.indexOf('  function setGuidePopover('), content.indexOf('  function updateGuide('))}\n({ setGuidePopover, hideGuide })`,
    context
  );

  setGuidePopover(resolve(doc, step, null, path, 500, 500).popover);
  setGuidePopover(resolve(doc, step, null, path, 500, 500).popover);
  assert.deepEqual(calls, [['set', 'popover', 'manual'], ['show']]);

  hideGuide();
  assert.deepEqual(calls.slice(2), [['hide'], ['remove', 'popover']]);
  assert.equal(guideHost.hidden, true);
  assert.equal(guideHost.style.display, 'none');

  surface = null;
  setGuidePopover(resolve(doc, step, null, path, 500, 500).popover);
  assert.equal(calls.length, 4);
});

test('catalog paths scope each packaged workbook to its pages and the Rules workbook matches its source', () => {
  const context = vm.createContext({});
  vm.runInContext(source('catalog.js'), context);
  const { pathPattern } = context.qaRunnerCatalog;
  const { workbooks } = JSON.parse(source('catalog/index.json'));
  const pages = path => workbooks.filter(item => item.paths.some(pattern => pathPattern(pattern).test(path))).map(item => item.id);
  assert.ok(pages('/aware/manage/devices').includes('manage-devices'));
  assert.deepEqual(pages('/aware/projects/project/123/rules'), ['rules-note-submitted']);
  assert.deepEqual(pages('/aware/projects/project/123'), ['rules-note-submitted']);
  assert.deepEqual(pages('/aware/projects/project/abc/rules'), []);
  assert.deepEqual(pages('/aware/manage/devicesx'), []);
  const packaged = readFileSync(join(__dirname, '..', 'catalog', 'Rules_Note_Submitted_Automation_Test_Cases.xlsx'));
  const original = readFileSync(join(__dirname, '..', '..', '..', 'Test Cases', 'Rules_Note_Submitted_Automation_Test_Cases.xlsx'));
  assert.ok(packaged.equals(original), 'packaged Rules workbook must match Test Cases');
});

const environment = { environment: 'QA', build: '5.0.0.1200' };

function worker(storage = {}, fetchWorkbook, session = {}) {
  const listeners = {};
  const notifications = [];
  const captureMessages = [];
  const image = 'data:image/jpeg;base64,AAAA';
  const tab = { id: 4, windowId: 1, url: 'https://qaweb360plus.360awareqa.com/aware/rules?token=example' };
  const capture = { active: tab, failure: '', blocked: false, moved: false, restore: false, flushError: '' };
  const chrome = {
    runtime: { id: 'runner', getURL: path => `chrome-extension://runner/${path}`,
      onMessage: { addListener: callback => { listeners.request = callback; } } },
    commands: { onCommand: { addListener: callback => { listeners.command = callback; } } },
    storage: {
      session: {
        get: async key => ({ [key]: structuredClone(session[key]) }),
        set: async values => Object.assign(session, structuredClone(values)),
        remove: async key => { delete session[key]; }
      },
      local: {
      get: async keys => keys === null ? structuredClone(storage) : Object.fromEntries((Array.isArray(keys) ? keys : [keys]).map(key => [key, structuredClone(storage[key])])),
      remove: async keys => {
        if (capture.failRemoval) { capture.failRemoval = false; throw new Error('Removal interrupted'); }
        for (const key of Array.isArray(keys) ? keys : [keys]) delete storage[key];
      },
      set: async values => {
        if (capture.failure === 'storage') throw new Error('Storage quota');
        Object.assign(storage, structuredClone(values));
      }
    } },
    tabs: {
      onActivated: {
        addListener: callback => { capture.activation = callback; },
        removeListener: () => { delete capture.activation; }
      },
      get: async id => ({ ...tab, id }),
      query: async () => [capture.active],
      sendMessage: async (_, message) => {
        if (message.type === 'run-updated') { notifications.push(message); return; }
        if (message.type === 'flush-run-draft') return capture.flushError ? { error: capture.flushError } : { ok: true };
        captureMessages.push(message);
        if (message.type === 'prepare-capture' && capture.blocked) return { error: 'Credential screen' };
        if (message.type === 'restore-capture') capture.restore = true;
        return { ready: true, fullscreen: message.type !== 'check-capture' || !capture.moved };
      },
      captureVisibleTab: async () => {
        if (capture.failure === 'image') throw new Error('Capture failed');
        if (capture.switched) capture.activation({ windowId: tab.windowId, tabId: tab.id + 1 });
        return image;
      }
    },
    action: { setBadgeBackgroundColor: async () => {}, setBadgeText: async ({ text }) => listeners.badge?.(text) }
  };
  vm.runInNewContext(source('background.js'), { chrome, URL, crypto, fetch: fetchWorkbook });
  const request = (type, fields = {}) => new Promise(resolve => listeners.request({ type, tabId: tab.id, ...(type === 'save' ? environment : {}), ...fields }, { id: 'runner' }, resolve));
  const shortcut = command => new Promise(resolve => { listeners.badge = resolve; listeners.command(command, tab); });
  return { request, shortcut, storage, notifications, capture, captureMessages, image };
}

test('Runner visibility survives a worker restart and stays scoped to the tab', async () => {
  const session = {};
  const first = worker({}, undefined, session).request;
  assert.equal((await first('runner-visibility-preference')).value, false);
  assert.equal((await first('runner-visibility-preference', { hidden: true })).value, true);

  const reopened = worker({}, undefined, session).request;
  assert.equal((await reopened('runner-visibility-preference')).value, true);
  assert.equal((await reopened('runner-visibility-preference', { tabId: 5 })).value, false);
  assert.equal((await reopened('runner-visibility-preference', { hidden: false })).value, false);
  assert.equal((await first('runner-visibility-preference')).value, false);
});

test('catalog returns only the packaged workbook and retains the selected step mapping in a new browser session', async () => {
  const workbook = 'Manage_Devices_Automation_Test_Cases.xlsx';
  const bytes = readFileSync(join(__dirname, '..', 'catalog', workbook));
  const index = readFileSync(join(__dirname, '..', 'catalog', 'index.json'));
  let loads = 0;
  const first = worker({}, async url => {
    if (url === 'chrome-extension://runner/catalog/index.json') return new Response(index);
    loads++;
    assert.equal(url, `chrome-extension://runner/catalog/${workbook}`);
    return new Response(bytes);
  });
  assert.match((await first.request('load-catalog-workbook', { workbookId: '../other' })).error, /Unknown/);
  const loaded = await first.request('load-catalog-workbook', { workbookId: 'manage-devices' });
  assert.deepEqual(Buffer.from(loaded.value), bytes);
  assert.equal(loads, 1);
  const { value: listed } = await first.request('get-catalog');
  assert.deepEqual(listed.map(item => item.id).slice(0, 2), ['manage-devices', 'rules-note-submitted']);
  for (const item of listed) assert.ok(existsSync(join(__dirname, '..', 'catalog', item.file)), item.file);

  const { steps: [mapping] } = JSON.parse(source('examples/manage-devices-pilot.json'));
  const item = { id: mapping.caseId, title: 'Manage Devices pilot',
    steps: ['Sign in as Workspace Admin Test', 'Open Manage > Devices', mapping.instruction],
    guidance: { 2: { instruction: mapping.instruction, path: mapping.path, target: mapping.target } } };
  const { value: run } = await first.request('start', { workbook, cases: [item] });
  for (const from of [0, 1]) await first.request('step', { runId: run.id, caseId: item.id, from });

  const restarted = worker(first.storage);
  const { value: [saved] } = await restarted.request('get-previous-runs');
  assert.equal(saved.id, run.id);
  assert.equal(saved.activeCaseId, item.id);
  const { value: resumed } = await restarted.request('resume-run', { id: saved.id, expectedRunId: null });
  assert.equal(resumed.step, 2);
  assert.deepEqual(resumed.cases[0].guidance[2], item.guidance[2]);
  assert.equal(resumed.results.length, 0);
});

async function start(request) {
  const { value } = await request('start', { workbook: 'fixture.xlsx', cases: [
    { id: 'QA-001', steps: ['Check first'], expected: 'Expected only after explicit PASS',
      guidance: { 0: { instruction: 'Check first', path: '/aware/manage/devices', target: { kind: 'buttonLabel', value: 'New Device' } } } },
    { id: 'QA-003', steps: ['Check second'], expected: 'Two templates' }
  ] });
  return { runId: value.id, caseId: 'QA-001' };
}

test('click step transitions persist, preserve evidence and drafts, and ignore obsolete or duplicate requests', async () => {
  const first = worker();
  const cases = [
    { id: 'IMPORTED-001', steps: ['Click Settings', 'Verify General', 'Click Save', 'Verify result'] },
    { id: 'IMPORTED-002', steps: ['Click Close', 'Verify result'] }
  ];
  const { value: started } = await first.request('start', { workbook: 'Imported QA', cases });
  const meta = { runId: started.id, caseId: cases[0].id, index: 0 };
  await first.request('draft', { ...meta, actual: 'Draft observation' });
  await first.request('capture', { ...meta, from: 0 });

  const click = { ...meta, from: 0, to: 2 };
  const [updated, duplicate] = await Promise.all([
    first.request('sync-step', click), first.request('sync-step', click)
  ]);
  assert.equal(updated.value.step, 2);
  assert.equal(duplicate.value, null);
  assert.equal(updated.value.draft.actual, 'Draft observation');
  assert.equal(updated.value.draft.status, undefined);
  assert.equal(updated.value.evidence[0].step, 1);
  assert.equal((await first.request('capture', { ...meta, from: 0 })).value.evidence[1].step, 1);
  assert.equal((await first.request('capture', { ...meta, from: 2 })).value.evidence[2].step, 3);
  assert.equal((await first.request('sync-step', { ...meta, from: 2, to: 3, tabId: 9 })).value, null);
  assert.equal((await first.request('sync-step', { ...meta, from: 2, to: 4 })).value, null);
  assert.equal((await first.request('sync-step', { ...meta, from: 2, to: 3, index: 1 })).value, null);

  const reopened = worker(first.storage);
  assert.equal((await reopened.request('resume-run', { id: started.id })).value.step, 2);
  assert.equal((await reopened.request('get-run')).value.step, 2);
  assert.equal((await reopened.request('sync-step', { ...meta, from: 2, to: 3 })).value.step, 3);
  assert.equal((await reopened.request('sync-step', { ...meta, from: 3, to: 3 })).value, null);
  assert.equal((await reopened.request('get-run')).value.results.length, 0);
  assert.equal((await reopened.request('step', { ...meta, from: 3, back: true })).value.step, 2);
  assert.equal((await reopened.request('save', { ...meta, status: 'PASS', actual: 'Observed' })).value.index, 1);
  assert.equal((await reopened.request('sync-step', { ...meta, from: 0, to: 1 })).value, null);
  assert.equal((await reopened.request('get-run')).value.step, 0);
});

test('final step does not assign PASS; acknowledged status, reasons and drafts survive reread', async () => {
  const { request, capture, notifications, storage } = worker();
  const meta = await start(request);
  await request('step', { ...meta, from: 0 });
  assert.equal((await request('get-run')).value.draft.status, undefined);
  assert.match((await request('save', { ...meta })).error, /Choose/);
  let { value: run } = await request('draft', { ...meta, status: 'PASS' });
  assert.equal(run.draft.actual, 'Expected only after explicit PASS');
  assert.ok(run.draft.updatedAt);
  run = (await request('draft', { ...meta, status: 'NOT TESTED' })).value;
  assert.equal(run.draft.actual, '');
  assert.match((await request('save', { ...meta, status: 'NOT TESTED' })).error, /reason/);
  for (const status of ['BLOCKED', 'SKIPPED_ACTIVE_BUG', 'NEEDS CLARIFICATION']) {
    assert.match((await request('draft', { ...meta, status })).error, /Choose a status/);
    assert.match((await request('save', { ...meta, status, reason: 'Known issue' })).error, /Choose a status/);
  }
  capture.failure = 'storage';
  const published = notifications.length;
  assert.match((await request('draft', { ...meta, actual: 'Unsaved edit' })).error, /quota/);
  assert.equal(notifications.length, published);
  assert.equal(storage['run:' + meta.runId].draft.actual, '');
  capture.failure = '';
  capture.switched = true;
  assert.match((await request('capture', meta)).error, /tab changed/);
  capture.switched = false;
  const storedDraft = storage['run:' + meta.runId].draft;
  Object.assign(storedDraft, { status: 'SKIPPED_ACTIVE_BUG', reason: 'Known issue', bugId: '162237' });
  run = (await request('get-run')).value;
  assert.equal(run.draft.status, 'NOT TESTED');
  assert.equal(run.draft.reason, 'Known issue');
  assert.equal(storedDraft.status, 'SKIPPED_ACTIVE_BUG');
  assert.equal(storedDraft.bugId, '162237');
  run = (await request('save', { ...meta, status: 'NOT TESTED', reason: run.draft.reason })).value;
  assert.equal(run.results[0].status, 'NOT TESTED');
  assert.equal(run.cases[run.index].id, 'QA-003');
});

test('PASS and FAIL can save from any step and advance with their existing result requirements', async () => {
  const { request } = worker();
  const { value: run } = await request('start', { workbook: 'fixture.xlsx', cases: [
    { id: 'QA-001', steps: ['Sign in', 'Open Rules', 'Click New Rule', 'Read trigger options'], expected: 'Note Submitted shows NEW' },
    { id: 'QA-003', steps: ['Sign in', 'Open Rules'], expected: 'Both templates selected' }
  ] });
  const first = { runId: run.id, caseId: 'QA-001' };
  await request('step', { ...first, from: 0 });
  await request('step', { ...first, from: 1 });
  assert.match((await request('save', { ...first, status: 'PASS', actual: '' })).error, /Actual Result/);
  const { value: afterPass } = await request('save', { ...first, status: 'PASS', actual: 'Observed the NEW badge' });
  assert.equal(afterPass.results[0].status, 'PASS');
  assert.equal(afterPass.cases[afterPass.index].id, 'QA-003');
  assert.equal(afterPass.step, 0);

  const second = { runId: run.id, caseId: 'QA-003' };
  const failure = { ...second, status: 'FAIL', actual: 'Expected template missing' };
  assert.match((await request('save', failure)).error, /Capture evidence/);
  await request('capture', second);
  const { value: afterFail } = await request('save', failure);
  assert.equal(afterFail.results[1].status, 'FAIL');
  assert.equal(afterFail.results[1].evidence.length, 1);
  assert.equal(afterFail.index, 2);
});

test('clean capture restores the view and enforces per-image review on JPEG and JSON exports', async () => {
  const { request, capture, captureMessages, storage, image } = worker();
  const meta = await start(request);
  capture.blocked = true;
  assert.match((await request('capture', meta)).error, /Credential/);
  assert.equal(capture.restore, true);
  capture.blocked = false;
  capture.failure = 'image';
  capture.restore = false;
  assert.match((await request('capture', meta)).error, /Capture failed/);
  assert.equal(capture.restore, true);
  capture.failure = '';
  capture.moved = true;
  assert.match((await request('capture', meta)).error, /view changed/);
  assert.equal((await request('get-run')).value.evidence.length, 0);
  capture.moved = false;
  await request('step', { ...meta, from: 0 });
  const { value: captured } = await request('capture', meta);
  assert.deepEqual(captureMessages.slice(-3).map(message => message.type), ['prepare-capture', 'check-capture', 'restore-capture']);
  const first = captured.evidence[0];
  const keys = { id: first.id, captureKey: first.captureId };
  assert.equal(first.image, undefined);
  assert.equal(first.fullscreen, true);
  assert.equal(first.step, 1);
  assert.equal((await request('get-evidence', keys)).value.image, image);
  assert.match((await request('export-evidence', keys)).error, /Approve/);
  assert.match((await request('export-run')).error, /Review/);
  assert.match((await request('review-evidence', { ...keys, captureKey: 'stale', review: 'approved' })).error, /changed/);
  await request('review-evidence', { ...keys, review: 'approved' });
  assert.equal((await request('export-evidence', keys)).value, image);
  await request('save', { ...meta, status: 'FAIL', actual: 'Observed difference' });
  storage['run:' + meta.runId].evidence[0].url = '/link/secret';
  assert.doesNotMatch(JSON.stringify((await request('export-run')).value), /\/link\/secret|base64/);
  await request('review-evidence', { ...keys, review: 'excluded' });
  assert.match((await request('export-evidence', keys)).error, /Approve/);
  const { value: final } = await request('export-run');
  assert.equal(final.evidence.length, 0);
  assert.equal(final.results[0].evidence.length, 0);
  assert.equal(storage['run:' + meta.runId].evidence.length, 1);
});

test('annotated evidence uses the capture handshake and stays pending on the same case and step', async () => {
  const { request, captureMessages, capture } = worker();
  const meta = await start(request);
  await request('draft', { ...meta, actual: 'Keep my observation' });
  assert.match((await request('capture', { ...meta, annotated: true, from: 1 })).error, /step changed/);
  assert.equal(captureMessages.length, 0);
  capture.failure = 'image';
  assert.match((await request('capture', { ...meta, annotated: true, from: 0 })).error, /Capture failed/);
  assert.equal(captureMessages.at(-1).type, 'restore-capture');
  assert.equal((await request('get-run')).value.evidence.length, 0);
  capture.failure = '';
  captureMessages.length = 0;
  const { value } = await request('capture', { ...meta, annotated: true, from: 0 });
  assert.deepEqual(captureMessages.map(message => [message.type, message.annotated]), [
    ['prepare-capture', true], ['check-capture', true], ['restore-capture', true]
  ]);
  assert.equal(value.index, 0);
  assert.equal(value.step, 0);
  assert.equal(value.draft.actual, 'Keep my observation');
  const [entry] = value.evidence;
  assert.equal(entry.caseId, meta.caseId);
  assert.equal(entry.step, 1);
  assert.equal(entry.annotated, true);
  assert.equal(entry.review, undefined);
  assert.match((await request('export-run')).error, /Review/);
});

test('completed reports reopen by run ID and only export reviewed evidence, with case and step intact', async () => {
  const { request, storage } = worker();
  const meta = await start(request);
  assert.match((await request('get-report', meta)).error, /Complete the run/);
  await request('capture', meta);
  await request('save', { ...meta, status: 'FAIL', actual: '<script>alert(1)</script>' });
  await request('save', { ...meta, caseId: 'QA-003', status: 'NOT TESTED', reason: 'Fixture unavailable' });
  storage['run:' + meta.runId].results[1].status = 'BLOCKED';
  const reopened = worker(storage).request;
  assert.equal((await reopened('get-run')).value, null);
  const { value: report } = await reopened('get-report', meta);
  assert.equal(report.results.length, 2);
  const [original] = report.evidence;
  assert.match((await reopened('export-report', meta)).error, /Review or exclude/);
  assert.match((await reopened('report-review', { ...meta, id: original.id, captureKey: 'stale', review: 'excluded' })).error, /changed/);
  await reopened('report-review', { ...meta, id: original.id, captureKey: original.captureKey, review: 'excluded' });
  assert.match((await reopened('export-report', meta)).error, /QA-001/);
  const image = 'data:image/png;base64,BBB=';
  assert.match((await reopened('report-attach', { ...meta, step: 2, image })).error, /valid case step/);
  const { value: updated } = await reopened('report-attach', { ...meta, step: 1, image });
  const added = updated.evidence.at(-1);
  assert.match((await reopened('export-report', meta)).error, /Review or exclude/);
  await reopened('report-review', { ...meta, id: added.id, captureKey: added.captureKey, review: 'approved' });
  const { value: exported } = await reopened('export-report', meta);
  assert.equal(exported.evidence.length, 1);
  assert.equal(exported.evidence[0].caseId, 'QA-001');
  assert.equal(exported.evidence[0].step, 1);
  const { exportHtml, reportStatus } = await import('../report-format.mjs');
  assert.equal(reportStatus(exported).counts.FAIL, 1);
  assert.equal(exported.results[1].status, 'BLOCKED');
  assert.equal(reportStatus(exported).counts['NOT TESTED'], 1);
  const html = exportHtml(exported, '');
  assert.match(html, /Summary.*Test Results.*Evidence/);
  assert.match(html, /&lt;script&gt;alert\(1\)&lt;\/script&gt;/);
  assert.match(html, /data:image\/png;base64,BBB=/);
  assert.doesNotMatch(html, /data:image\/jpeg/);
  assert.equal(exportHtml((await reopened('export-report', meta)).value, ''), html);
});

test('workbook library reopens imports, keeps same-name versions separate, and deletes only the selected workbook and its runs', async () => {
  const { request, storage, notifications, capture } = worker();
  const cases = [{ id: 'QA-LIB-001', title: 'Review workbook', steps: ['Review settings'], expected: 'Settings are visible' }];
  const first = { id: 'import:' + 'a'.repeat(64), name: 'Library.xlsx', cases };
  const second = { ...first, id: 'import:' + 'b'.repeat(64) };
  await request('save-workbook', { book: first });
  await request('save-workbook', { book: second });
  const reimported = await request('save-workbook', { book: { ...first, name: 'Renamed.xlsx' } });
  assert.equal(reimported.value.name, first.name);
  const reopened = worker(storage);
  assert.equal((await reopened.request('get-workbook', { id: first.id })).value.cases[0].id, cases[0].id);
  const next = await request('start', { workbookId: first.id, workbook: first.name, cases });
  const runId = next.value.id;
  await request('draft', { runId, caseId: cases[0].id, actual: 'QA Runner draft' });
  await request('capture', { runId, caseId: cases[0].id });
  assert.equal(storage['run:' + runId].evidence.length, 1);
  assert.match((await request('delete-workbook', { id: first.id, runIds: [] })).error, /changed/);
  assert.equal((await request('get-run')).value.id, runId);
  capture.failRemoval = true;
  assert.match((await request('delete-workbook', { id: first.id, runIds: [runId] })).error, /Removal interrupted/);
  assert.ok(storage['qa-workbook-deletion']);
  const listed = await request('get-library');
  assert.deepEqual(Array.from(listed.value, book => book.id), [second.id]);
  assert.equal((await request('get-run')).value, null);
  assert.equal(notifications.at(-1).run, null);
  assert.equal(storage['run:' + runId], undefined);
  assert.equal(storage['workbook:' + first.id], undefined);
  assert.equal(storage['qa-workbook-deletion'], undefined);
  assert.match((await request('start', { workbookId: first.id, workbook: first.name, cases })).error, /no longer available/);
});

test('legacy workbook snapshots recover selected cases and partial report data is read-only', async () => {
  const { request } = worker();
  const meta = await start(request);
  const books = (await request('get-library')).value;
  assert.match(books[0].id, /^legacy:/);
  const snapshot = (await request('get-workbook', { id: books[0].id })).value;
  assert.equal(snapshot.recovered, true);
  assert.equal(snapshot.cases.length, 2);
  const preview = (await request('get-report', { ...meta, partial: true })).value;
  assert.equal(preview.partial, true);
  assert.equal(preview.results.length, 0);
  assert.match((await request('export-report', { ...meta, partial: true })).error, /Complete the run/);
});

test('report cards, table and filters use three statuses and retain old result details', async () => {
  const { statuses, filtersFor, resultsMarkup, summaryMarkup } = await import('../report-format.mjs');
  const context = vm.createContext({});
  vm.runInContext(source('i18n.js'), context);
  const t = (label, fields) => context.qaRunnerI18n.translate('vi', label, fields);
  const filters = filtersFor(t);
  const expected = ['Đạt', 'Không đạt', 'Chưa kiểm thử'];
  assert.equal(statuses.length, expected.length);
  assert.deepEqual(Array.from(filters.matchAll(/<option value="([^"]+)">([^<]+)/g), match => [match[1], match[2]]),
    statuses.map((status, index) => [status, expected[index]]));
  const report = { cases: [{ id: 'TC-001', title: 'Output <script>' }, { id: 'TC-002', title: 'Legacy result' }], evidence: [],
    results: [{ caseId: 'TC-001', status: 'FAIL', actual: '<script>' },
      { caseId: 'TC-002', status: 'SKIPPED_ACTIVE_BUG', reason: 'Known issue', bugId: '1234' }] };
  const table = resultsMarkup(report, t);
  assert.equal((summaryMarkup(report, true, t).match(/data-filter-status=/g) ?? []).length, 3);
  assert.match(table, /data-result-status="FAIL"/);
  assert.match(table, /data-result-status="NOT TESTED".*Known issue.*1234/);
  assert.match(table, /Không đạt/);
  assert.doesNotMatch(table, /<script>/);
});

test('standalone shortcut capture requires its own review and cannot inherit prior approval', async () => {
  const { request, shortcut, image } = worker();
  assert.equal(await shortcut('capture-evidence'), 'EV');
  const { value: first } = await request('get-capture-check');
  const key = { standalone: true, captureKey: first.captureId };
  assert.match((await request('export-evidence', key)).error, /Approve/);
  await request('review-evidence', { ...key, review: 'approved' });
  assert.equal((await request('export-evidence', key)).value, image);
  assert.equal(await shortcut('capture-evidence'), 'EV');
  assert.match((await request('export-evidence', key)).error, /changed/);
  const { value: second } = await request('get-capture-check');
  assert.match((await request('export-evidence', { ...key, captureKey: second.captureId })).error, /Approve/);
});

test('an active run pauses explicitly, protects its draft, and can resume from popup history', async () => {
  const { request, capture } = worker();
  const first = await start(request);
  await request('step', { ...first, from: 0 });
  await request('draft', { ...first, actual: 'Observation to preserve' });
  const next = { workbook: 'next.xlsx', cases: [{ id: 'QA-002', steps: ['Check template'], expected: 'Template is listed' }], expectedRunId: first.runId };
  assert.match((await request('start', next)).error, /Pause/);
  capture.flushError = 'Draft could not be saved';
  assert.match((await request('start', { ...next, pause: true })).error, /Draft/);
  assert.equal((await request('get-run')).value.id, first.runId);
  capture.flushError = '';
  const { value: second } = await request('start', { ...next, pause: true });
  assert.equal(second.cases[0].id, 'QA-002');
  assert.deepEqual(Array.from((await request('get-previous-runs')).value, run => run.id), [first.runId]);
  assert.match((await request('resume-run', { id: first.runId, expectedRunId: 'stale', pause: true })).error, /changed/);
  const { value: resumed } = await request('resume-run', { id: first.runId, expectedRunId: second.id, pause: true });
  assert.equal(resumed.step, 1);
  assert.equal(resumed.draft.actual, 'Observation to preserve');
  assert.deepEqual(Array.from((await request('get-previous-runs')).value, run => run.id), [second.id]);
});

test('profile recovery transfers ownership and preserves a saved step, draft, and reviewed image across browser sessions', async () => {
  const { request, storage, image, notifications, capture } = worker();
  const meta = await start(request);
  await request('step', { ...meta, from: 0 });
  await request('draft', { ...meta, actual: 'Preserve this observation', ...environment });
  const { value: captured } = await request('capture', meta);
  const { id, captureId } = captured.evidence[0];
  await request('review-evidence', { id, captureKey: captureId, review: 'approved' });
  assert.equal((await request('get-run', { tabId: 8 })).value, null);
  assert.equal((await request('get-previous-runs', { tabId: 8 })).value[0].activeCaseId, meta.caseId);
  capture.flushError = 'Draft could not be saved';
  assert.match((await request('resume-run', { tabId: 8, id: meta.runId })).error, /Draft/);
  assert.equal((await request('get-run')).value.id, meta.runId);
  capture.flushError = '';
  const transfers = await Promise.all([8, 9].map(tabId => request('resume-run', { tabId, id: meta.runId })));
  assert.equal(transfers.filter(result => result.value).length, 1);
  assert.equal((await request('get-run')).value, null);
  assert.ok(notifications.some(message => message.run === null));
  assert.match((await request('save', { ...meta, status: 'PASS', actual: 'Stale tab' })).error, /no longer active/);

  const reopened = worker(storage).request;
  assert.equal((await reopened('get-run')).value, null);
  const { value: saved } = await reopened('resume-run', { id: meta.runId });
  assert.equal(saved.cases[saved.index].id, meta.caseId);
  assert.equal(saved.step, 1);
  assert.equal(saved.cases[saved.index].guidance[0].target.value, 'New Device');
  assert.equal(saved.draft.actual, 'Preserve this observation');
  assert.equal(saved.draft.environment, environment.environment);
  assert.equal(saved.draft.build, environment.build);
  assert.equal((await reopened('export-evidence', { id, captureKey: captureId })).value, image);
});

test('legacy results keep their project while new results snapshot environment and build', async () => {
  const priorResult = { caseId: 'QA-000', status: 'PASS', project: 'Old QA project', build: '5.0.0.1199', evidence: [] };
  const legacy = { id: 'legacy', workbook: 'old.xlsx', index: 1, step: 0, draft: { project: priorResult.project }, evidence: [], results: [priorResult],
    cases: [{ id: 'QA-000', steps: ['Original'] }, { id: 'QA-001', steps: ['First'] }, { id: 'QA-002', steps: ['Second'] }] };
  const { request } = worker({ 'run:legacy': legacy, 'run-for-tab:4': 'legacy' });
  assert.equal((await request('get-previous-runs')).value[0].id, legacy.id);
  const { value: resumed } = await request('resume-run', { id: legacy.id });
  assert.equal(resumed.id, legacy.id);
  assert.equal(resumed.draft.environment, undefined);
  assert.equal(resumed.draft.build, priorResult.build);
  const save = { runId: legacy.id, caseId: 'QA-001', status: 'PASS', actual: 'Observed' };
  assert.match((await request('save', { ...save, environment: 'PROD' })).error, /Choose an environment/);
  assert.match((await request('save', { ...save, build: '' })).error, /build shown in About/);
  const { value: first } = await request('save', save);
  assert.equal(first.draft.environment, environment.environment);
  assert.equal(first.draft.build, environment.build);
  const secondEnvironment = { environment: 'QA2', build: '5.0.0.1201' };
  await request('save', { ...save, caseId: 'QA-002', ...secondEnvironment });
  const { value: exported } = await request('export-run');
  assert.equal(exported.results[0].project, priorResult.project);
  assert.equal(exported.results[0].environment, undefined);
  assert.deepEqual(Array.from(exported.results.slice(1), result => ({ environment: result.environment, build: result.build })), [environment, secondEnvironment]);
  assert.equal(exported.results[2].url, 'https://qaweb360plus.360awareqa.com/aware/rules');
});

test('an existing early-ended run reopens at case 3 of 94 without replacing saved results', async () => {
  const { request, storage, capture } = worker();
  const cases = Array.from({ length: 94 }, (_, index) => ({
    id: 'QA-' + String(index + 1).padStart(3, '0'), steps: ['First', 'Second'], expected: 'Observed'
  }));
  const { value: started } = await request('start', { workbook: 'resume.xlsx', cases });
  const runId = started.id;
  await request('save', { runId, caseId: cases[0].id, status: 'PASS', actual: 'Observed' });
  const { value: saved } = await request('save', { runId, caseId: cases[1].id, status: 'NOT TESTED', reason: 'Run ended early' });
  const active = { runId, caseId: cases[2].id };
  await request('step', { ...active, from: 0 });
  await request('step', { ...active, from: 1 });
  await request('draft', { ...active, status: 'NOT TESTED', reason: 'Known issue', actual: 'Draft', ...environment });
  const { value: captured } = await request('capture', active);
  const { id, captureId } = captured.evidence[0];
  const { value: review } = await request('review-evidence', { id, captureKey: captureId, review: 'approved' });
  const finish = async client => {
    const { value: run } = await client('get-run');
    return client('finish-early', { runId, index: run.index, step: run.step, saved: run.results.length, updatedAt: run.updatedAt });
  };
  assert.equal((await finish(request)).value.endedEarly.saved, 2);
  const key = 'run:' + runId;
  const ended = structuredClone(storage[key]);
  assert.equal(ended.results.filter(result => result.endedEarly).length, 92);
  capture.failure = 'storage';
  assert.match((await request('resume-run', { id: runId, expectedRunId: runId })).error, /Storage quota/);
  assert.deepEqual(storage[key], ended);
  capture.failure = '';

  const restarted = worker(storage).request;
  delete storage[key].results[3].endedEarly;
  assert.match((await restarted('resume-run', { id: runId })).error, /could not be verified/);
  assert.equal((await restarted('get-run')).value, null);
  storage[key] = ended;
  const resumes = await Promise.all([restarted('resume-run', { id: runId }), restarted('resume-run', { id: runId })]);
  for (const { value: resumed } of resumes) {
    assert.equal(resumed.id, runId);
    assert.equal(resumed.index, 2);
    assert.equal(resumed.step, 2);
    assert.deepEqual(resumed.cases, ended.cases);
    assert.deepEqual(resumed.results, structuredClone(saved.results));
    assert.deepEqual(resumed.draft, ended.draft);
    assert.deepEqual(resumed.evidence[0].review, structuredClone(review));
    assert.equal(resumed.endedEarly, undefined);
  }
  const { value: partial } = await restarted('get-report', { runId, partial: true });
  assert.equal(partial.partial, true);
  assert.equal(partial.results.length, 2);
  const { resultsMarkup } = await import('../report-format.mjs');
  assert.equal((resultsMarkup(partial).match(/>Pending</g) ?? []).length, 92);
  assert.match((await restarted('export-report', { runId })).error, /Complete the run/);

  await restarted('save', { ...active, status: 'PASS', actual: 'Completed after resume' });
  const next = { runId, caseId: cases[3].id };
  await restarted('capture', next);
  await restarted('save', { ...next, status: 'FAIL', actual: 'Failure after resume' });
  const { value: endedAgain } = await finish(restarted);
  assert.equal(endedAgain.endedEarly.saved, 4);

  const content = source('content.js');
  function createElement() {
    return {
      children: [], lastElementChild: {}, append(...children) { this.children.push(...children); },
      replaceChildren(...children) { this.children = children; }
    };
  }
  const elements = new Map();
  const find = selector => {
    if (!elements.has(selector)) elements.set(selector, createElement());
    return elements.get(selector);
  };
  const context = { run: ended, find, language: 'en', t: text => text, executed: ['PASS', 'FAIL'],
    DocumentFragment: createElement, document: { createElement } };
  const renderEarlyResults = vm.runInNewContext('let earlyResultsKey;\n' +
    content.slice(content.indexOf('  function renderEarlyResults('), content.indexOf('  function render()')) +
    '\nrenderEarlyResults', context);
  const rows = () => find('[data-early-rows]').children[0].children;
  renderEarlyResults();
  assert.equal(rows()[2].children[1].textContent, 'NOT TESTED');
  assert.equal(rows()[3].children[1].textContent, 'NOT TESTED');
  context.run = endedAgain;
  renderEarlyResults();
  assert.equal(rows()[2].children[1].textContent, 'PASS');
  assert.equal(rows()[2].children[2].children[0].textContent, 'Completed after resume');
  assert.equal(rows()[3].children[1].textContent, 'FAIL');
  assert.equal(rows()[3].children[2].children[0].textContent, 'Failure after resume');
  assert.equal(rows()[4].children[1].textContent, 'NOT TESTED');
  assert.equal(find('[data-early-untested]').lastElementChild.textContent, 90);

  delete storage[key].step;
  delete storage[key].results[4].stoppedAtStep;
  const { value: again } = await restarted('resume-run', { id: runId, expectedRunId: runId });
  assert.equal(again.index, 4);
  assert.equal(again.step, 0);
  assert.equal(again.results.length, 4);
});

test('valid environment and build edits become profile defaults before a result is saved', async () => {
  const first = worker();
  const meta = await start(first.request);
  for (const environment of ['QA', 'QA2', 'DEV', 'DEMO', 'IO']) {
    assert.equal((await first.request('draft', { ...meta, environment })).value.draft.environment, environment);
  }
  assert.equal((await first.request('draft', { ...meta, build: ' 5.1.0.1284 ' })).value.draft.build, ' 5.1.0.1284 ');
  assert.match((await first.request('draft', { ...meta, environment: 'PROD' })).error, /Choose an environment/);
  await first.request('draft', { ...meta, build: '' });
  const reopened = worker(first.storage);
  const next = await start(reopened.request);
  const { value } = await reopened.request('get-run');
  assert.equal(value.id, next.runId);
  assert.equal(value.draft.environment, 'IO');
  assert.equal(value.draft.build, '5.1.0.1284');
  assert.equal(value.results.length, 0);
});

test('the popup combines priority and text filters without losing selected cases outside the view', async () => {
  const elements = new Map();
  function element() {
    return {
      value: '', children: [], events: {}, dataset: {}, parentElement: { focus() {} },
      classList: { toggle() {} },
      addEventListener(type, handler) { this.events[type] = handler; },
      append(...children) { this.children.push(...children); },
      replaceChildren(...children) { this.children = children; },
      click() { this.clicks = (this.clicks ?? 0) + 1; },
      setAttribute() {},
      focus() {}
    };
  }
  function get(id) {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  }
  const fixture = [
    { id: 'QA-001', sheet: 'Rules', title: 'Note Submitted', priority: 'Critical', row: 2 },
    { id: 'QA-002', sheet: 'Rules', title: 'Verify template', priority: ' High ', row: 3 },
    { id: 'QA-003', sheet: 'Rules', title: 'Save template', priority: 'MEDIUM', row: 4, steps: ['Save template'] },
    { id: 'QA-004', sheet: 'Rules', title: 'Remove template', priority: 'Low', row: 5 },
    { id: 'QA-005', sheet: 'Rules', title: 'Reload template', row: 6 }
  ];
  let started;
  let resumed;
  let continued;
  let pageRunnerHidden = false;
  let reportRequest;
  let closed = false;
  const preferences = {};
  const active = { id: 'old', workbook: 'old.xlsx', index: 0, cases: [fixture[0]], evidence: [], results: [] };
  let currentRun = active;
  let history = [];
  const chrome = {
    tabs: {
      query: async () => [{ id: 3 }],
      sendMessage: async (tabId, message, options) => {
        assert.equal(tabId, 3);
        assert.equal(options.frameId, 0);
        if (message.type === 'runner-visibility') {
          pageRunnerHidden = message.hidden ?? pageRunnerHidden;
          return { hidden: pageRunnerHidden };
        }
        continued = message;
        return { ok: true };
      }
    },
    commands: { getAll: async () => [] },
    storage: {
      onChanged: { addListener() {} },
      local: { get: async () => preferences, set: async values => Object.assign(preferences, values) }
    },
    runtime: { sendMessage: async message => {
      if (message.type === 'get-run') return { value: currentRun };
      if (message.type === 'open-report') {
        reportRequest = message;
        return { value: true };
      }
      if (message.type === 'get-previous-runs') return { value: history };
      if (message.type === 'get-library') return { value: [] };
      if (message.type === 'save-workbook') return { value: message.book };
      if (message.type === 'resume-run') {
        resumed = message;
        return { value: active };
      }
      if (message.type === 'start') {
        started = message;
        return { value: { ...active, id: 'new', cases: message.cases } };
      }
      return { value: null };
    } }
  };
  const code = source('popup.mjs').replace(/^import .*\n/gm, '');
  const format = await import('../report-format.mjs');
  const openPopup = () => vm.runInNewContext(`${source('i18n.js')}\n${source('guided-steps.js')}\n(async () => {${code}\n})()`, {
    chrome,
    document: { getElementById: get, createElement: element, querySelectorAll: () => [], addEventListener() {}, documentElement: {} },
    window: { close() { closed = true; } },
    ...format,
    wireFilters: () => () => {},
    crypto,
    readWorkbook: async () => ({ cases: fixture, malformed: [], guidanceRows: [
      { row: 2, entry: { caseId: 'qa-003', step: 1, instruction: 'Save template', path: '/aware/projects/project/:id/rules',
        target: { kind: 'testId', value: 'embedded-save' } } }
    ] })
  });
  await openPopup();
  const toggle = get('toggle-runner');
  assert.equal(toggle.hidden, false);
  assert.equal(toggle.disabled, false);
  assert.equal(toggle.textContent, 'Hide');
  await toggle.events.click();
  assert.equal(pageRunnerHidden, true);
  assert.equal(toggle.textContent, 'Show');
  await openPopup();
  assert.equal(toggle.textContent, 'Show');
  await toggle.events.click();
  assert.equal(pageRunnerHidden, false);
  assert.equal(toggle.textContent, 'Hide');
  assert.equal(get('start').disabled, true);
  assert.equal(get('home-detail').textContent, 'QA-001');
  assert.equal(reportRequest, undefined);
  assert.equal(get('continue').hidden, false);
  assert.equal(get('import').hidden, true);
  await get('continue').events.click();
  assert.deepEqual({ ...continued }, { type: 'continue-current-case', runId: 'old', caseId: 'QA-001' });
  assert.equal(closed, true);
  assert.equal(started, undefined);
  get('open-import').events.click();
  assert.equal(get('workbook').clicks, 1);
  assert.equal(get('import').hidden, true);
  await get('workbook').events.change({ target: { files: [] } });
  assert.equal(get('import').hidden, true);
  assert.equal(get('continue').hidden, false);
  await get('workbook').events.change({ target: { files: [{ name: 'new.xlsx', arrayBuffer: async () => new ArrayBuffer(0) }] } });
  assert.equal(get('import').hidden, false);
  assert.equal(get('active-notice').hidden, false);
  assert.equal(get('cases').children.length, 5);
  assert.match(get('guidance-status').textContent, /Guided Steps sheet · 1 guidance step/);
  assert.equal(get('guidance-coverage').textContent, '1 of 1 workbook steps have click guidance');
  assert.equal(get('guidance-coverage').hidden, false);
  assert.equal(get('cases').children[2].children[1].children[2].textContent, 'Guided Steps: 1');
  const guidanceFile = get('guidance-file');
  guidanceFile.files = [{ name: 'guidance.json', size: 240, text: async () => JSON.stringify({ version: 1, steps: [
    { caseId: 'QA-003', step: 1, instruction: 'Save template', path: '/aware/manage/rules', target: { kind: 'buttonLabel', value: 'Save' } },
    { caseId: 'QA-099', step: 1, instruction: 'Save template', path: '/aware/manage/rules', target: { kind: 'buttonLabel', value: 'Save' } }
  ] }) }];
  await guidanceFile.events.change({ target: guidanceFile });
  assert.match(get('guidance-status').textContent, /1 guidance step/);
  assert.equal(get('guidance-issues').children.length, 1);
  function check(id, checked) {
    const input = get(id);
    input.checked = checked;
    input.events.change({ target: input });
  }
  check('priority-critical', true);
  check('priority-high', true);
  assert.equal(get('priority-caption').textContent, 'Priority · 2');
  assert.equal(get('cases').children.length, 2);
  check('select-visible', true);
  get('filter').value = 'template';
  get('filter').events.input();
  assert.equal(get('cases').children.length, 1);
  assert.equal(get('selection-count').textContent, '2 selected · 1 outside filters');
  check('select-visible', false);
  check('priority-high', false);
  check('priority-medium', true);
  check('priority-low', true);
  assert.equal(get('cases').children.length, 2);
  const [medium] = get('cases').children[0].children;
  medium.checked = true;
  medium.events.change();
  assert.equal(get('select-visible').indeterminate, true);
  get('clear-priority').events.click();
  assert.equal(get('cases').children.length, 4);
  assert.equal(get('priority-low').checked, false);
  assert.equal(get('start').disabled, false);
  assert.equal(get('selection-count').textContent, '2 selected · 1 outside filters');
  assert.equal(get('start').textContent, 'Pause current & start 2 cases');
  get('language').value = 'vi';
  await get('language').events.change();
  assert.equal(preferences['runner-language'], 'vi');
  assert.equal(get('start').textContent, 'Tạm dừng phiên hiện tại và chạy 2 ca');
  await get('start').events.click();
  assert.equal(started.expectedRunId, 'old');
  assert.equal(started.pause, true);
  assert.deepEqual(Array.from(started.cases, item => item.id), ['QA-001', 'QA-003']);
  assert.equal(started.cases[0].guidance, undefined);
  assert.equal(started.cases[1].guidance[0].target.value, 'Save');

  elements.clear();
  currentRun = null;
  history = [{ id: active.id, workbook: active.workbook, activeCaseId: fixture[0].id, activeCaseTitle: fixture[0].title, total: 1, saved: 0 }];
  closed = false;
  await openPopup();
  assert.equal(get('continue').hidden, false);
  assert.equal(get('home-title').textContent, fixture[0].title);
  await get('continue').events.click();
  assert.equal(resumed.id, active.id);
  assert.equal(resumed.expectedRunId, null);
  assert.equal(continued.runId, active.id);
  assert.equal(closed, true);
  assert.equal(reportRequest, undefined);

  elements.clear();
  closed = false;
  currentRun = { ...active, id: 'completed-on-this-tab', index: 1, workbook: 'Finished.xlsx',
    results: [{ caseId: fixture[0].id, status: 'PASS' }] };
  await openPopup();
  assert.equal(reportRequest, undefined);
  assert.equal(closed, false);
  assert.equal(get('run-results').hidden, false);
  assert.equal(get('home').hidden, true);
  assert.equal(get('continue').hidden, true);
  assert.equal(get('inline-download').disabled, false);
  assert.equal(get('run-results-workbook').textContent, 'Finished.xlsx');
  assert.match(get('run-results-body').innerHTML, /QA-001/);

  await get('show-library').events.click();
  assert.equal(get('run-results').hidden, true);
  assert.equal(get('library').hidden, false);
  get('library-import').events.click();
  assert.equal(get('workbook').clicks, 1);
  get('show-home').events.click();
  assert.equal(get('home').hidden, false);
  get('show-results').events.click();
  assert.equal(get('run-results').hidden, false);
  assert.equal(reportRequest, undefined);

});

test('header bounds use the observed clock position and fall back safely', () => {
  const content = source('content.js');
  const start = content.indexOf('  function stripBounds(');
  const end = content.indexOf('  function layout()', start);
  const bounds = (left, right, top, bottom) => ({ left, right, top, bottom, height: bottom - top, width: right - left });
  const element = (rect, textContent = '', kind = 'div') => ({ getBoundingClientRect: () => rect, textContent, childElementCount: 0, matches: selector => selector.split(', ').includes(kind) });
  const search = bounds(594, 1432, 9, 51);
  const logo = element(bounds(24, 144, 18, 42));
  const fullscreen = element(bounds(1869, 1909, 10, 50), '', 'button');
  const player = element(bounds(1490, 1510, 410, 440), '', 'button');
  const clock = element(bounds(1799, 1861, 17, 43), '20:40:00');
  let obstacles = [fullscreen, clock];
  const header = { contains: () => true, getBoundingClientRect: () => bounds(0, 2133, 0, 90), querySelectorAll: () => obstacles };
  const anchor = { contains: () => false, parentElement: header };
  const document = { querySelectorAll: selector => selector.startsWith('img') ? [logo] : [player, fullscreen] };
  const stripBounds = vm.runInNewContext(`${content.slice(start, end)}\nstripBounds`, { document, getComputedStyle: () => ({ visibility: 'visible' }) });
  assert.deepEqual({ ...stripBounds(anchor, search) }, { left: 156, width: 1631 });
  obstacles = [fullscreen, element(bounds(1200, 1240, 15, 45), '', 'button')];
  assert.equal(stripBounds(anchor, search), null);
  obstacles = [fullscreen];
  assert.equal(stripBounds(anchor, search).width, 1701);
});

test('expected checks keep source meaning, render ordered triggers, and show the badge separately', () => {
  const content = source('content.js');
  const start = content.indexOf('  function expectedPoints(');
  const end = content.indexOf('  function nativeButton()', start);
  const node = () => ({ children: [], textContent: '', append(...children) { this.children.push(...children); } });
  const list = { replaceChildren(...children) { this.rows = children; } };
  const api = vm.runInNewContext(`${content.slice(start, end)}\n({ expectedPoints, renderExpected })`, {
    document: { createElement: node }, find: () => list
  });
  assert.deepEqual(Array.from(api.expectedPoints('1. Label "Note Templates"\n2. Placeholder "Select Note Templates"\n3. Not required\n4. Lists available templates')), [
    'Label "Note Templates"', 'Placeholder "Select Note Templates"', 'Not required', 'Lists available templates'
  ]);
  assert.deepEqual(Array.from(api.expectedPoints('• Stored value remains\nafter reload\n• Two templates selected')), ['Stored value remains\nafter reload', 'Two templates selected']);
  api.renderExpected('1. Order: Check-in, Collect, Note Submitted, Geofence, Proximity, Route, SOS, Device Specific, FEMA IPAWS / 2. Note Submitted shows the "New" status');
  assert.equal(list.rows.length, 2);
  const sequence = list.rows[0].children[1];
  assert.equal(sequence.children.filter(child => typeof child !== 'string').length, 9);
  const target = sequence.children.find(child => child.className === 'target');
  assert.equal(target.textContent, 'Note Submitted');
  assert.equal(list.rows[1].children[1].textContent, 'New');
  api.renderExpected('1. Both templates are selected after reopening');
  assert.equal(list.rows[0].textContent, 'Both templates are selected after reopening');
});

test('the result shelf opens on entry and completion while respecting an explicit close within a run', () => {
  const content = source('content.js');
  const getSection = (first, last) => content.slice(content.indexOf(first), content.indexOf(last));
  const elements = new Map();
  const form = { hidden: true };
  const context = {
    form, caseId: undefined, runId: undefined, draftTimer: undefined, draftFields: {}, earlyResultsKey: undefined,
    finishAction: {}, finishDialog: { open: false }, renderEarlyResults() {},
    dirty: {}, sending: {}, saveState: '', lastError: '',
    frame: { classList: { toggle() {} } },
    find(selector) {
      if (!elements.has(selector)) elements.set(selector, {
        classList: { toggle() {} }, setAttribute(name, value) { this[name] = value; }
      });
      return elements.get(selector);
    },
    t: text => text, layout() {}, setOverflowOpen() {}, clearTimeout() {}, renderExpected() {}, renderDraft() {}
  };
  function showRun(id, index) {
    const cases = [
      { id: 'QA-001', title: 'First case', steps: ['First step'] },
      { id: 'QA-002', title: 'Second case', steps: ['Second step'] }
    ];
    context.run = {
      id, workbook: 'fixture.xlsx', cases, index, step: 0, draft: {}, evidence: [],
      results: cases.slice(0, index).map(item => ({ caseId: item.id, status: 'NOT TESTED' }))
    };
  }
  const { render, setResultOpen } = vm.runInNewContext([
    getSection('  const current =', '  const hasRunnerContext'),
    getSection('  function render() {', '  function errorMessage('),
    getSection('  function setResultOpen(', '  function setOverflowOpen('),
    '({ render, setResultOpen })'
  ].join('\n'), context);
  showRun('first', 0);
  render();
  assert.equal(form.hidden, false);
  assert.equal(context.find('[data-result]')['aria-expanded'], 'true');
  setResultOpen(false);
  render();
  assert.equal(form.hidden, true);
  showRun('first', 1);
  render();
  assert.equal(form.hidden, true);
  showRun('another', 0);
  render();
  assert.equal(form.hidden, false);
  showRun('another', 1);
  render();
  assert.equal(form.hidden, false);
  setResultOpen(false);
  showRun('another', 2);
  render();
  assert.equal(form.hidden, false);
  assert.equal(context.find('[data-completion-count]').textContent, '2/2');
  assert.equal(context.find('[data-completion-workbook]').textContent, 'fixture.xlsx');
  setResultOpen(false);
  render();
  assert.equal(form.hidden, true);
  assert.equal(context.find('[data-result]').textContent, 'View results');
  showRun('first', 2);
  render();
  assert.equal(form.hidden, false);
});

test('continuing from the popup dismisses Smart Search and restores the current result shelf', async () => {
  const content = source('content.js');
  const getSection = (first, last) => content.slice(content.indexOf(first), content.indexOf(last));
  const host = { style: { display: 'none' } };
  const form = { hidden: false };
  const focused = [];
  let listener;
  let searchVisible = true;
  let dismissals = 0;
  let fullscreen = false;
  let savedHidden = true;
  const context = {
    chrome: { runtime: {
      id: 'runner',
      onMessage: { addListener: handler => { listener = handler; } },
      async sendMessage(message) {
        assert.equal(message.type, 'runner-visibility-preference');
        if (typeof message.hidden === 'boolean') savedHidden = message.hidden;
        return { value: savedHidden };
      }
    } },
    run: { id: 'run-1' }, current: () => ({ id: 'QA-001' }), nativeSearch: true, runnerHidden: true,
    visibilityReady: Promise.resolve(), host, form,
    inFullscreen: () => fullscreen,
    nativeButton: () => ({ click() {
      dismissals++;
      queueMicrotask(() => { searchVisible = false; });
    } }),
    requestAnimationFrame: callback => queueMicrotask(callback),
    layout() { host.style.display = searchVisible || context.nativeSearch || context.runnerHidden ? 'none' : 'block'; },
    render() { context.layout(); },
    setCaptureMenu(open) { assert.equal(open, false); },
    focusResult() { focused.push('result'); },
    find: () => ({ focus() { focused.push('next'); } })
  };
  vm.runInNewContext([
    getSection('  function setSearch(', '  function focusResult('),
    getSection('  chrome.runtime.onMessage.addListener(', '  const observer =')
  ].join('\n'), context);

  function continueCase(caseId = 'QA-001') {
    return new Promise(resolve => {
      const keepOpen = listener({ type: 'continue-current-case', runId: 'run-1', caseId }, { id: 'runner' }, resolve);
      assert.equal(keepOpen, true);
    });
  }

  assert.match((await continueCase('QA-002')).error, /current run changed/);
  fullscreen = true;
  assert.match((await continueCase()).error, /Exit fullscreen/);
  fullscreen = false;
  assert.equal(dismissals, 0);
  assert.equal((await continueCase()).ok, true);
  assert.equal(dismissals, 1);
  assert.equal(host.style.display, 'block');
  assert.equal(form.hidden, false);
  assert.deepEqual(focused, ['result']);

  form.hidden = true;
  assert.equal((await continueCase()).ok, true);
  assert.equal(dismissals, 1);
  assert.equal(form.hidden, true);
  assert.deepEqual(focused, ['result', 'next']);

  const setVisibility = hidden => new Promise(resolve => {
    listener({ type: 'runner-visibility', hidden }, { id: 'runner' }, resolve);
  });
  assert.equal((await setVisibility(true)).hidden, true);
  assert.equal(savedHidden, true);
  assert.equal(host.style.display, 'none');
  assert.equal((await setVisibility()).hidden, true);
  assert.equal((await setVisibility(false)).hidden, false);
  assert.equal(savedHidden, false);
  assert.equal(host.style.display, 'block');
});

test('the result shelf falls back to an in-flow workspace slot while the strip keeps its header coordinates', () => {
  const content = source('content.js');
  const start = content.indexOf('  function workspaceSlot(');
  const end = content.indexOf('  function hideRunner()', start);
  let mounts = 0;
  let finished = false;
  let workspacePosition = 'relative';
  const body = {};
  const shell = { parentElement: body, clientWidth: 1440 };
  const root = { append(element) {
    element.parentElement = root;
    element.nextElementSibling = null;
    toolbar.nextElementSibling = workspace;
  } };
  const host = { parentElement: root, style: {} };
  const workspace = { parentElement: shell, matches: selector => selector === 'mat-sidenav-container', before(element) {
    mounts++;
    element.parentElement = shell;
    element.nextElementSibling = workspace;
    toolbar.nextElementSibling = element;
  } };
  const toolbar = { parentElement: shell, nextElementSibling: workspace };
  const classes = new Map();
  const properties = new Map();
  const frame = { style: { setProperty: (key, value) => properties.set(key, value), removeProperty: key => properties.delete(key) },
    classList: { toggle: (key, value) => classes.set(key, value) } };
  const rect = { top: 8, left: 290, width: 500, height: 44 };
  const anchor = { parentElement: toolbar, closest: () => toolbar, getBoundingClientRect: () => rect };
  const form = { hidden: false };
  const layout = vm.runInNewContext(`${content.slice(start, end)}\nlayout`, {
    run: {}, catalog: null, nativeSearch: false, runnerHidden: false, capture: null, annotation: null, ruleDialog: undefined,
    inFullscreen: () => false, hasRunnerContext: () => true, current: () => undefined,
    guidedSteps: { isPilot: () => false, forStep: () => undefined }, frame, form, host,
    t: label => label, getComputedStyle: node => node === workspace ? { position: workspacePosition } : { display: 'flex', flexDirection: 'column' },
    find: () => ({}), searchAnchor: () => anchor, innerWidth: 1440, document: { documentElement: root, body },
    completed: () => finished, stripBounds: () => ({ left: 180, width: 900 }), updateGuide() {},
    applyResultHeight() {}, updateResizeValue() {}
  });
  for (const complete of [false, true]) {
    finished = complete;
    layout();
    assert.equal(host.parentElement, shell);
    assert.equal(host.nextElementSibling, workspace);
    assert.equal(classes.get('docked'), true);
    assert.equal(properties.get('--strip-top'), complete ? '8px' : '1px');
  }
  assert.equal(mounts, 1);
  form.hidden = true;
  layout();
  assert.equal(host.parentElement, root);
  assert.equal(classes.get('docked'), false);
  workspacePosition = 'fixed';
  rect.width = 500;
  form.hidden = false;
  layout();
  assert.equal(host.parentElement, root);
  assert.equal(classes.get('docked'), false);
});

test('result height follows the drag handle and stays within viewport limits', () => {
  const content = source('content.js');
  const start = content.indexOf('  let resultHeight;');
  const end = content.indexOf('  function setOverflowOpen(', start);
  const properties = new Map();
  const attributes = new Map();
  const events = new Map();
  const form = { style: { setProperty: (key, value) => properties.set(key, value) },
    getBoundingClientRect: () => ({ height: parseFloat(properties.get('--result-height')) }) };
  const context = { innerHeight: 800, form, resultResize: {
    setAttribute: (key, value) => attributes.set(key, value),
    addEventListener: (type, action) => events.set(type, action),
    setPointerCapture: pointerId => assert.equal(pointerId, 1), focus() {}
  } };
  const eventsStart = content.indexOf("  resultResize.addEventListener('pointerdown'");
  const eventsEnd = content.indexOf("  find('[data-open-report]')", eventsStart);
  const resize = vm.runInNewContext(`${content.slice(start, end)}\n${content.slice(eventsStart, eventsEnd)}
    function layout() { applyResultHeight(); updateResizeValue(); }\n({ resizeResult, layout })`, context);
  resize.resizeResult(360);
  assert.equal(properties.get('--result-height'), '360px');
  assert.equal(attributes.get('aria-valuenow'), 360);
  context.innerHeight = 500;
  resize.layout();
  assert.equal(properties.get('--result-height'), '280px');
  context.innerHeight = 800;
  resize.layout();
  assert.equal(properties.get('--result-height'), '360px');
  resize.resizeResult(0);
  assert.equal(properties.get('--result-height'), '80px');
  events.get('pointerdown')({ button: 0, pointerId: 1, clientY: 160 });
  events.get('pointermove')({ pointerId: 1, clientY: 260 });
  assert.equal(properties.get('--result-height'), '180px');
  events.get('lostpointercapture')();
  events.get('pointermove')({ pointerId: 1, clientY: 310 });
  assert.equal(properties.get('--result-height'), '180px');
});
