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
