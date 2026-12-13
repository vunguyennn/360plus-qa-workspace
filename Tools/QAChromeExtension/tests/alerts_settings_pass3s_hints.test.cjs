const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(id, visible = true) {
  const node = {
    getAttribute: name => name === 'data-testid' ? id : null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 20, top: 20, right: 60, bottom: 50 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains: hit => hit === node
  };
  return {
    querySelectorAll: selector => id && selector === `[data-testid="${id}"]` ? [node] : [],
    elementFromPoint: () => node,
    getElementById: () => null
  };
}

test('ALSET probed controls resolve only on their scoped routes', () => {
  const cases = [
    ['Click "Dashboards" in the application navigation.', 'sidebar-item-link-_aware_dashboards-list', '/aware/projects/project/900/dashboard', '/aware/dashboards-list'],
    ['Click "Reports" in the application navigation.', 'sidebar-item-dropdown-reportsAnalytics', '/aware/dashboards/dashboard/77/split-view', '/login'],
    ['Click the Projects item of the left navigation (labelled "Project Plural..." on the QA workspace).', 'sidebar-item-dropdown-_aware_manage_projects', '/aware/projects/project/900/dashboard', '/login'],
    ['Open the "Filters" panel.', 'alerts-center-toolbar-filter-button', '/aware/alerts-center/action-alerts', '/aware/alerts-center/info-alerts']
  ];
  for (const [text, id, route, excluded] of cases) {
    const step = forStep({ id: 'TC-ALSET-001', steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(id), step, null, route, 500, 500)?.left, 20, text);
    assert.equal(resolve(page(null), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page(id, false), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page(id), step, null, excluded, 500, 500), undefined, text);
    assert.equal(forStep({ id: 'OTHER-001', steps: [text] }, 0), undefined, text);
  }
});

test('unreachable and manual ALSET steps remain without hints', () => {
  for (const text of [
    'Click "Customize" in Settings navigation.',
    'Open a Resolved alert (fixture FX-S).',
    'Click the browser Back button until the Alert Detail address of FX-R is shown again (the alert page must not be reloaded).',
    'Inspect the panel header and subtitle.',
    'Turn On "Add an additional status for action alerts".',
    'Press Tab to move focus out of the Status Label field.'
  ]) assert.equal(forStep({ id: 'TC-ALSET-001', steps: [text] }, 0), undefined, text);
});
