const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const source = name => readFileSync(join(__dirname, '..', name), 'utf8');
const environment = { environment: 'QA', build: '5.0.0.1200' };
function worker(storage = {}, fetchWorkbook) {
  const listeners = {};
  const session = {};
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
      session: { get: async key => ({ [key]: structuredClone(session[key]) }), set: async values => Object.assign(session, structuredClone(values)) },
      local: {
      get: async keys => keys === null ? structuredClone(storage) : Object.fromEntries((Array.isArray(keys) ? keys : [keys]).map(key => [key, structuredClone(storage[key])])),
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

const valid = { id: 'valid-1', title: 'Valid', file: 'valid.xlsx', paths: ['/aware/home'] };
const setup = workbooks => worker({}, async url => {
  if (url.endsWith('/index.json')) return new Response(JSON.stringify({ workbooks }));
  return new Response(Uint8Array.from([1, 2, 3]));
});
const plain = value => JSON.parse(JSON.stringify(value));

test('catalog drops IDs containing uppercase or consecutive dots', async () => {
  const { value } = await setup([valid, { ...valid, id: 'Upper' }, { ...valid, id: 'a..b' }]).request('get-catalog');
  assert.deepEqual(plain(value), [valid]);
});

test('catalog drops filenames with separators or without the xlsx suffix', async () => {
  const files = ['dir/file.xlsx', 'dir\\file.xlsx', 'file.xls', 'file.xlsx.bak'];
  const { value } = await setup([valid, ...files.map((file, i) => ({ ...valid, id: `bad-${i}`, file }))]).request('get-catalog');
  assert.deepEqual(plain(value), [valid]);
});

test('catalog drops paths outside the prefix and non-array paths', async () => {
  const { value } = await setup([valid, { ...valid, id: 'outside', paths: ['/other'] },
    { ...valid, id: 'mixed', paths: ['/aware/home', '/other'] }, { ...valid, id: 'string', paths: '/aware/home' }]).request('get-catalog');
  assert.deepEqual(plain(value), [valid]);
});

test('invalid JSON and HTTP errors return catalog errors', async () => {
  for (const response of [() => new Response('not JSON'), () => new Response('', { status: 404 })]) {
    const result = await worker({}, async () => response()).request('get-catalog');
    assert.equal(typeof result.error, 'string');
    assert.ok(result.error.length);
  }
});

test('invalid catalog indexes report the specified error and an empty index is valid', async () => {
  for (const body of ['not JSON', '{}', '{"workbooks": 5}']) {
    const w = worker({}, async () => new Response(body));
    assert.equal((await w.request('get-catalog')).error, 'The catalog index is invalid.');
  }
  assert.deepEqual(plain((await setup([]).request('get-catalog')).value), []);
});

test('loading an unknown workbook returns Unknown without fetching a workbook', async () => {
  let loads = 0;
  const w = worker({}, async url => {
    if (url.endsWith('/index.json')) return new Response(JSON.stringify({ workbooks: [valid] }));
    loads++;
    return new Response('unexpected');
  });
  assert.match((await w.request('load-catalog-workbook', { workbookId: 'missing' })).error, /Unknown/);
  assert.equal(loads, 0);
});

test('valid entries expose only catalog keys and can be loaded', async () => {
  const w = setup([{ ...valid, extra: 'private' }]);
  assert.deepEqual(plain((await w.request('get-catalog')).value), [valid]);
  assert.deepEqual(plain((await w.request('load-catalog-workbook', { workbookId: valid.id })).value), [1, 2, 3]);
});

test('catalog keeps the first valid entry for a duplicate ID', async () => {
  const duplicate = { ...valid, title: 'Second', file: 'second.xlsx' };
  const { value } = await setup([{ ...valid, file: 'bad' }, valid, duplicate]).request('get-catalog');
  assert.deepEqual(plain(value), [valid]);
});

test('catalog accepts only the aware path segment', async () => {
  const root = { ...valid, paths: ['/aware'] };
  const { value } = await setup([root, { ...valid, id: 'bad', paths: ['/aware-other'] }]).request('get-catalog');
  assert.deepEqual(plain(value), [root]);
});

function catalogUi(load, previous = async () => [], catalogError) {
  const entries = [valid, { id: 'second', title: 'Second', file: 'second.xlsx', paths: ['/aware/second'] }];
  const nodes = {};
  class Node {
    constructor() { this.style = {}; this.hidden = false; this.value = ''; this.options = []; this.listeners = {}; this.textContent = ''; }
    addEventListener(name, fn) { this.listeners[name] = fn; }
    replaceChildren(...children) { this.options = children; this.value = children.find(child => child.selected)?.value ?? children[0]?.value ?? ''; }
    attachShadow() { return { querySelector: selector => nodes[selector] ??= new Node() }; }
    fire(name) { this.listeners[name]?.(); }
  }
  class Option { constructor(text, value, defaultSelected, selected) { this.text = text; this.value = value; this.selected = selected; } }
  const location = { pathname: '/aware/home' };
  const sent = [];
  const host = new Node();
  const state = { hidden: false, hasRunnerContext: false };
  const context = { document: { createElement: () => host, documentElement: { append() {} } }, Option, location,
    chrome: { runtime: { sendMessage: async ({ type }) => type === 'get-catalog' && catalogError ? { error: catalogError } : ({ value: type === 'get-catalog' ? entries : await previous() }) } },
    qaRunnerI18n: { translateMarkup() {}, errorText: (_, message) => message }, testLoad: load };
  context.globalThis = context;
  const code = source('catalog.js').replace(/  async function loadCases\(workbookId\) \{[\s\S]*?\n  \}\n\n  function create/, '  async function loadCases(workbookId) { return testLoad(workbookId); }\n\n  function create');
  vm.runInNewContext(code, context);
  const ui = context.qaRunnerCatalog.create({
    translate: text => text, language: () => 'en', send: async (...args) => sent.push(args),
    runnerHidden: () => state.hidden, hasRunnerContext: () => state.hasRunnerContext,
    toggleRunner() { state.hidden = !state.hidden; ui.render(undefined, false); }
  });
  return { ui, nodes, location, sent, host, state };
}
const tick = () => new Promise(resolve => setImmediate(resolve));
const item = id => ({ id, title: id });

test('catalog index errors appear in the visible status', async () => {
  const ui = catalogUi(async () => [], async () => [], 'The catalog index is invalid.');
  await tick();
  assert.equal(ui.nodes.details.open, true);
  assert.equal(ui.nodes['[data-status]'].textContent, 'The catalog index is invalid.');
});

test('the Runner launcher can hide and restore the catalog and stays out of clean captures', async () => {
  const { ui, nodes, host, location, state } = catalogUi(async () => []);
  await tick();
  const toggle = nodes['[data-toggle-runner]'];
  assert.equal(toggle.textContent, 'Hide QA Runner');
  assert.equal(nodes.details.hidden, false);

  toggle.fire('click');
  assert.equal(host.hidden, false);
  assert.equal(nodes.details.hidden, true);
  assert.equal(toggle.textContent, 'Show QA Runner');
  ui.render(undefined, true);
  assert.equal(host.hidden, true);

  location.pathname = '/aware/no-catalog';
  ui.render(undefined, false);
  assert.equal(host.hidden, false);
  toggle.fire('click');
  assert.equal(host.hidden, true);

  state.hasRunnerContext = true;
  ui.render(undefined, false);
  assert.equal(host.hidden, false);
  assert.equal(nodes.details.hidden, true);
  assert.equal(toggle.textContent, 'Hide QA Runner');
});

test('navigation refreshes an open catalog and cannot start a stale case', async () => {
  const ui = catalogUi(async id => [item(id)]);
  await tick();
  ui.nodes.details.open = true;
  ui.nodes.details.fire('toggle');
  await tick();
  ui.nodes['[data-case]'].value = 'valid-1';
  ui.location.pathname = '/aware/second';
  ui.ui.render(undefined, false);
  assert.equal(ui.nodes['[data-case]'].value, '');
  ui.nodes['[data-start]'].fire('click');
  assert.equal(ui.sent.length, 0);
  await tick();
  assert.equal(ui.nodes['[data-case]'].options[1].value, 'second');
});

test('navigation during an async load drops the old result and loads the new entry', async () => {
  let release;
  const oldLoad = new Promise(resolve => { release = resolve; });
  const ui = catalogUi(id => id === 'valid-1' ? oldLoad : Promise.resolve([item(id)]));
  await tick();
  ui.nodes.details.open = true;
  ui.nodes.details.fire('toggle');
  await tick();
  ui.location.pathname = '/aware/second';
  ui.ui.render(undefined, false);
  release([item('valid-1')]);
  await tick();
  assert.equal(ui.nodes['[data-case]'].options[1].value, 'second');
  assert.equal(ui.nodes['[data-status]'].textContent, '');
});
