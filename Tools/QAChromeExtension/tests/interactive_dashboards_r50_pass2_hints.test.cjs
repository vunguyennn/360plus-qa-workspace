const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(selector, name) {
  const node = {
    innerText: name,
    getAttribute: () => null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 120, top: 80, right: 160, bottom: 110 }),
    contains(hit) { return hit === this; }
  };
  return {
    querySelectorAll: query => query === selector ? [node] : [],
    elementFromPoint: () => node,
    getElementById: () => null
  };
}

test('observed single options resolve only on their dashboard route', () => {
  for (const [id, text, selector, name, route, other] of [
    ['015', 'Select Layout > Interactive Dashboard.', 'button', 'Interactive Dashboard', '/aware/dashboards-list', '/aware/home'],
    ['311', 'Select Default in View.', '[data-testid^="interactive-dashboard-saved-view-option-"]', 'Default', '/aware/dashboards/dashboard/42/interactive-dashboard', '/aware/dashboards-list']
  ]) {
    const step = forStep({ id: `TC-INTERACTIVE-DASHBOARD-${id}`, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(selector, name), step, null, route, 500, 500)?.left, 120);
    assert.equal(resolve(page('', name), step, null, route, 500, 500), undefined);
    assert.equal(resolve(page(selector, name), step, null, other, 500, 500), undefined);
    assert.equal(resolve(page(selector, 'Other'), step, null, route, 500, 500), undefined);
  }
});

test('compound, uncertain and state-dependent steps remain manual', () => {
  for (const [id, text] of [
    ['014', 'Open Filter > Layout and select Interactive Dashboard.'],
    ['134', 'Open Full Screen.'],
    ['174', 'Click Time > Last 30 Minutes.'],
    ['184', 'Open Time > Custom.'],
    ['206', 'Open Collect Type > All collects.'],
    ['013', 'Open Filter > Created.'],
    ['022', 'Click Next and record displayed IDs/range.']
  ]) assert.equal(forStep({ id: `TC-INTERACTIVE-DASHBOARD-${id}`, steps: [text] }, 0), undefined, text);
});
