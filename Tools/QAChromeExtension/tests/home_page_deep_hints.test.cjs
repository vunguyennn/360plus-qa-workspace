const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function makeNode(name) {
  return { getAttribute: () => null, closest: () => null, matches: () => false, querySelector: () => null, innerText: name,
    checkVisibility: () => true, getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }), contains(hit) { return hit === this; } };
}
function page(selector, name, count = 1) {
  const nodes = Array.from({ length: count }, () => makeNode(name));
  return { querySelectorAll: query => query === selector ? nodes : [], elementFromPoint: () => nodes[0], getElementById: () => null };
}
const cases = [
  ['016', 'Click "New Features Video" button.', 'button', 'New Features Video'],
  ['017', 'Click "User Manual" button.', 'button', 'User Manual'],
  ['018', 'Click "Release Notes" button.', 'button', 'Release Notes'],
  ['063', 'Click "New Chat" button.', 'button[aria-label="New Chat"]', 'New Chat'],
  ['070', 'Click "New Device" button.', 'button[aria-label="New Device"]', 'New Device'],
  ['193', 'Click Activity Bell icon in top-right Primary Toolbar.', '[data-testid="primary-toolbar-activity-button"]', ''],
  ['194', 'Click Chat icon in top-right Primary Toolbar.', '[data-testid="primary-toolbar-chat-button"]', ''],
  ['195', 'Click Account Avatar icon at far top-right of Primary Toolbar.', '[data-testid="toolbar-avatar-button"]', '']
];
test('deep Home controls resolve on Home only when present and unique', () => {
  for (const [id, text, selector, name] of cases) {
    const step = forStep({ id: `TC-HP-${id}`, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(step.path, '/aware/home', text);
    assert.equal(step.targets[0].selector, selector, text);
    assert.equal(resolve(page(selector, name), step, null, '/aware/home', 500, 500)?.left, 20, text);
    assert.equal(resolve(page(null, name), step, null, '/aware/home', 500, 500), undefined, text);
    assert.equal(resolve(page(selector, name), step, null, '/aware/map', 500, 500), undefined, text);
    assert.equal(resolve(page(selector, name, 2), step, null, '/aware/home', 500, 500), undefined, text);
  }
});
test('exact-name buttons ignore a different label', () => {
  for (const [id, text, selector] of cases.slice(0, 3)) {
    const step = forStep({ id: `TC-HP-${id}`, steps: [text] }, 0);
    assert.equal(resolve(page(selector, 'Something else'), step, null, '/aware/home', 500, 500), undefined, text);
  }
});
test('deep hints do not leak to other workbooks', () => {
  assert.notEqual(forStep({ id: 'TC-HP-063', steps: ['Click "New Chat" button.'] }, 0)?.targets[0].selector, undefined);
  assert.equal(forStep({ id: 'TC-HP-063', steps: ['Click "New Chat" button.'] }, 0).path, '/aware/home');
  assert.notEqual(forStep({ id: 'TC-XX-063', steps: ['Click "New Chat" button.'] }, 0)?.path, '/aware/home');
});
test('compound, state-dependent and unprobed steps stay manual', () => {
  for (const [id, text] of [
    ['004', 'Click top-left "-" icon on "What’s New?" card.'],
    ['005', 'Click "Customize" -> click "Add Widgets".'],
    ['009', 'Click "Customize" -> "Add Widgets".'],
    ['037', 'Click "New Project" button inside Empty State.'],
    ['080', 'Click Filter icon -> under "Timeframe" select "Today".'],
    ['089', 'Click Create/New Dashboard CTA.'],
    ['106', 'Click "Add Widgets" -> click the already-highlighted "Snapshot" tile.'],
    ['114', 'Click "New Features Video", "User Manual", and "Release Notes" in sequence.'],
    ['119', 'Click "Info Alerts" chip again to deselect it.'],
    ['122', 'Open Filter -> select "My Tasks" AND "Unassigned" under Task Status.'],
    ['125', 'Click the archived device chat row in "Recent Chats".'],
    ['157', 'Re-open Quick Actions -> click "Go to [Project/Subsite Name]".']
  ]) assert.equal(forStep({ id: `TC-HP-${id}`, steps: [text] }, 0), undefined, text);
});
