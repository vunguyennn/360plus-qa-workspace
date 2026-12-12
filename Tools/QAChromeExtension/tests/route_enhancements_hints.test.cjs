const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function page(present, visible = true) {
  const target = {
    getAttribute: name => name === 'data-testid' ? 'sidebar-item-link-_aware_manage_map-elements' : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 80, top: 20, right: 120, bottom: 50 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
  return { querySelectorAll: selector => present && selector === '[data-testid="sidebar-item-link-_aware_manage_map-elements"]' ? [target] : [], elementFromPoint: () => target, getElementById: () => null };
}
test('Map Elements link resolves when visible and hides when absent or already at destination', () => {
  for (const id of ['001', '002', '003', '005']) {
    const step = forStep({ id: `ROUTE-ENH-AUTO-${id}`, steps: ['Open Manage > Map Elements'] }, 0);
    assert.ok(step);
    assert.equal(resolve(page(true), step, null, '/aware/home', 500, 500)?.left, 80);
    for (const [doc, path] of [[page(false), '/aware/home'], [page(true, false), '/aware/home'], [page(true), '/aware/manage/map-elements'], [page(true), '/aware/manage/map-elements/'], [page(true), '/login']])
      assert.equal(resolve(doc, step, null, path, 500, 500), undefined);
  }
});
test('unreachable and manual route steps do not acquire new hints', () => {
  for (const [id, text] of [
    ['003', 'Click start and destination on the map'], ['009', 'Reopen the route'], ['001', 'New Route'],
    ['002', 'Search start address, then destination'], ['004', 'Reorder, edit and delete a destination'],
    ['006', 'Drag the generated path'], ['009', 'Save'], ['010', 'Open and edit an old route']
  ]) assert.equal(forStep({ id: `ROUTE-ENH-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
