const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

test('Workplace hides stale activity on connection loss and restores the same snapshot', async () => {
  const html = readFileSync(join(__dirname, '../workplace/agent-workplace.html'), 'utf8');
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1];
  const noop = () => {};
  const canvas = { fillRect: noop, clearRect: noop, save: noop, restore: noop };
  const element = () => ({
    children: [],
    dataset: {},
    events: {},
    value: '0',
    style: { setProperty: noop },
    append(...children) { this.children.push(...children); },
    add: noop,
    setAttribute: noop,
    addEventListener(event, callback) { this.events[event] = callback; },
    getContext: () => canvas
  });
  const elements = new Map();
  const getElement = id => {
    if (!elements.has(id)) elements.set(id, element());
    return elements.get(id);
  };
  const data = {
    file: 'QA_RUNNER_CHECKPOINT_2026-12-15_Y.md',
    agents: {
      'Codex 1': { status: 'running', detail: 'Review: Checking the feed' },
      'Codex 2': { status: 'queued' },
      'Codex 3': { status: 'done' },
      'Antigravity Neon': { status: 'done' },
      'Antigravity Hydrogen': { status: 'blocked' }
    }
  };
  const pendingFrames = new Set();
  let online = true;
  let nextPoll;
  vm.runInNewContext(script, {
    document: { querySelector: getElement, getElementById: getElement, createElement: element },
    location: { protocol: 'http:' },
    localStorage: { getItem: () => null },
    Option: function Option() {},
    matchMedia: () => ({ matches: false }),
    requestAnimationFrame(callback) { pendingFrames.add(callback); return callback; },
    cancelAnimationFrame(frame) { pendingFrames.delete(frame); },
    async fetch() {
      if (!online) throw new Error('Connection lost');
      return { ok: true, json: async () => data };
    },
    AbortSignal,
    setTimeout(callback) { nextPoll = callback; }
  });

  await new Promise(setImmediate);
  const [worker, button, queuedWorker, queuedButton, doneWorker, doneButton] = getElement('#office').children;
  assert.equal(worker.hidden, false);
  assert.equal(button.hidden, false);
  assert.equal(pendingFrames.size, 1);
  button.events.click();
  assert.equal(getElement('state').textContent, 'Đang làm');

  online = false;
  await nextPoll();
  assert.equal(getElement('#connection').dataset.online, 'false');
  assert.equal(worker.hidden, true);
  assert.equal(button.hidden, true);
  assert.equal(pendingFrames.size, 0);
  assert.equal(getElement('agent').textContent, 'Chưa rõ');
  assert.equal(getElement('state').textContent, '');
  assert.equal(getElement('detail').textContent, '');

  online = true;
  await nextPoll();
  assert.equal(getElement('#connection').dataset.online, 'true');
  assert.equal(worker.hidden, false);
  assert.equal(button.hidden, false);
  assert.equal(pendingFrames.size, 1);
  assert.equal(getElement('agent').textContent, '1 đang làm');
  for (const inactiveElement of [queuedWorker, queuedButton, doneWorker, doneButton]) {
    assert.equal(inactiveElement.hidden, true);
  }
});
