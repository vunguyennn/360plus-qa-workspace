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
    innerText: '', getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 20, top: 20, right: 60, bottom: 50 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}

test('Home controls resolve only when visible and on Home', () => {
  for (const [id, text, selector] of [
    ['TC-HP-003', 'Click top-right "Customize" button.', 'button[aria-label="Customize Dashboard"]'],
    ['TC-HP-020', 'Click top-right "..." icon on "Snapshot" widget.', 'button[aria-label="Show/Hide Options"]']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step);
    assert.equal(resolve(page(selector), step, null, '/aware/home', 500, 500)?.left, 20);
    assert.equal(resolve(page(null), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page(selector, false), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, '/aware/map', 500, 500), undefined);
  }
});

test('Home rail navigation stops at destination', () => {
  const selector = '[data-testid="sidebar-item-link-_aware_home"]';
  for (const [id, text] of [
    ['TC-HP-181', 'Click "Home" icon/tab on Left Navigation Rail.'],
    ['TC-HP-182', 'Click "Home" in Left Navigation Rail.'],
    ...[183, 184, 185, 186, 187, 188, 189].map(n => [`TC-HP-${n}`, 'Click "Home" to return.'])
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step);
    assert.equal(resolve(page(selector), step, null, '/aware/map', 500, 500)?.left, 20);
    assert.equal(resolve(page(null), step, null, '/aware/map', 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, '/login', 500, 500), undefined);
  }
});

test('compound, unmeasured, state-changing and judging steps remain manual', () => {
  for (const [id, text] of [
    ['TC-HP-005', 'Click "Customize" -> click "Add Widgets".'],
    ['TC-HP-027', 'Re-open "..." -> check "Users" and "Devices".'],
    ['TC-HP-037', 'Click "New Project" button inside Empty State.'],
    ['TC-HP-080', 'Click Filter icon -> under "Timeframe" select "Today".'],
    ['TC-HP-138', 'Open "Add Widgets" -> confirm all 10 tiles have highlighted border.'],
    ['TC-HP-155', 'Click "X" on top-right of Chat Panel.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
