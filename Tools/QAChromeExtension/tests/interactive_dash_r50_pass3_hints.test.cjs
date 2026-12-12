const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(selector) {
  const node = {
    innerText: '', getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 120, top: 80, right: 160, bottom: 110 }),
    contains(hit) { return hit === this; }
  };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}

const cases = [
  ['008', 'Open main list.', '[data-testid="sidebar-item-link-_aware_dashboards-list"]', '/aware/home', '/aware/dashboards-list'],
  ['019', 'Click Next to open Layout.', '[data-testid="create-dashboard-step1-next-button"]', '/aware/dashboards-list', '/aware/home'],
  ['345', 'Open Scope in constrained Project/Subsite.', 'button[data-testid="scope-selector-trigger-button"]', '/aware/dashboards/dashboard/77/interactive-dashboard', '/aware/dashboards-list']
];

test('pass 3 single controls resolve only on their route when the target exists', () => {
  for (const [id, text, selector, route, other] of cases) {
    const step = forStep({ id: `TC-INTERACTIVE-DASHBOARD-${id}`, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(selector), step, null, route, 500, 500)?.left, 120, text);
    assert.equal(resolve(page(''), step, null, route, 500, 500), undefined, `${text} absent`);
    assert.equal(resolve(page(selector), step, null, other, 500, 500), undefined, `${text} other route`);
  }
});

test('scope and sidebar hints accept other record ids and project routes', () => {
  const scope = forStep({ id: 'TC-INTERACTIVE-DASHBOARD-345', steps: [cases[2][1]] }, 0);
  for (const route of ['/aware/dashboards/dashboard/5/interactive-dashboard', '/aware/projects/project/9/dashboards/dashboard/12/interactive-dashboard'])
    assert.equal(resolve(page(cases[2][2]), scope, null, route, 500, 500)?.left, 120, route);
});

test('compound, typing, judging and state-dependent steps stay manual', () => {
  for (const [id, text] of [
    ['019', 'Select Interactive Dashboard and click Next to open Access.'],
    ['174', 'Click Time > Last 30 Minutes.'],
    ['192', 'Select Last 30 Minutes.'],
    ['184', 'Open Time > Custom.'],
    ['206', 'Open Collect Type > All collects.'],
    ['134', 'Open Full Screen.'],
    ['013', 'Open Filter > Created.'],
    ['018', 'Click Next and record displayed IDs/range.'],
    ['159', 'Open and expand Scope.'],
    ['025', 'Select Personal in Access.'],
    ['348', 'Open dashboard detail.']
  ]) assert.equal(forStep({ id: `TC-INTERACTIVE-DASHBOARD-${id}`, steps: [text] }, 0), undefined, text);
});
