const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(selector, visible = true) {
  const node = {
    innerText: '', getAttribute: () => null, closest: () => null,
    matches: () => false, querySelector: () => null, checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 20, top: 20, right: 60, bottom: 50 } :
      { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
  return { querySelectorAll: query => query === selector ? [node] : [],
    elementFromPoint: () => node, getElementById: () => null };
}

test('map and playback settings hints resolve only in their scoped routes', () => {
  const cases = [
    ['MAP-AUTO-002', 'Open Map', '[data-testid="sidebar-item-link-_aware_map"]', '/aware/home', '/aware/map'],
    ['MAP-AUTO-037', 'Open settings', 'button[aria-label="Playback Settings"]', '/aware/playback-mode', '/aware/map']
  ];
  for (const [id, text, selector, start, other] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step);
    assert.equal(resolve(page(selector), step, null, start, 500, 500)?.left, 20);
    assert.equal(resolve(page('absent'), step, null, start, 500, 500), undefined);
    assert.equal(resolve(page(selector, false), step, null, start, 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, other, 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, '/login', 500, 500), undefined);
  }
});

test('unreachable and compound steps remain without new hints', () => {
  for (const text of ['Open Map > Playback', 'Open the note', 'Open Marker Icon list',
    'Open Spaces > Projects > AI_QA_TEST project > Controller', 'Save new bookmark',
    'Right-click on the map', 'Turn Accuracy on']) {
    assert.equal(forStep({ id: 'MAP-AUTO-037', steps: [text] }, 0), undefined, text);
  }
});
