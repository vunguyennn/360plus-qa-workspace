const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
  return context.qaRunnerGuidedSteps;
}

function control(testId, left = 100, options = {}) {
  const { visible = true, top = 80, disabled = false } = options;
  return {
    innerText: '',
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-disabled' && disabled ? 'true' : null,
    closest: selector => disabled && selector.includes('aria-disabled') ? {} : null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible
      ? { left, top, right: left + 40, bottom: top + 30 }
      : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}

function matchesSelectorPart(node, rawPart) {
  const part = rawPart.trim();
  const constraints = [...part.matchAll(/data-testid(\^|\$)?="([^"]+)"/g)];
  if (!constraints.length) return false;
  const value = node.getAttribute('data-testid') ?? '';
  return constraints.every(([, op, expected]) =>
    op === '^' ? value.startsWith(expected) : op === '$' ? value.endsWith(expected) : value === expected
  );
}

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node =>
      selector.split(',').some(part => matchesSelectorPart(node, part))
    ),
    elementFromPoint(x, y) {
      return nodes.find(node => {
        const b = node.getBoundingClientRect();
        return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

test('all-dashboard-fs list paginator hint resolves only on /aware/dashboards-list when present and visible', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'TC-ALL-DASHBOARD-053', steps: ['Open "Items per page".'] }, 0);
  assert.ok(step);
  assert.equal(forStep({ id: 'OTHER-001', steps: ['Open "Items per page".'] }, 0), undefined);

  const target = control('paginator-page-size-trigger', 140);
  assert.equal(resolve(page([target]), step, null, '/aware/dashboards-list', 1536, 730)?.left, 140);
  assert.equal(resolve(page([target]), step, null, '/aware/dashboards-list/', 1536, 730)?.left, 140);
  assert.equal(resolve(page([]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
  assert.equal(resolve(page([control('paginator-page-size-trigger', 140, { visible: false })]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
  assert.equal(resolve(page([control('paginator-page-size-trigger', 140, { disabled: true })]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
  assert.equal(resolve(page([control('paginator-page-size-trigger', 140, { top: 900 })]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/dashboards/dashboard/5943/interactive-dashboard', 1536, 730), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/home', 1536, 730), undefined);
});

test('all-dashboard-fs interactive dashboard hints resolve on any numeric dashboard id only when unique and visible', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['TC-ALL-DASHBOARD-108', 'Open "New Row Layout" in the dashboard layout controls.', 'new-row-layout-select'],
    ['TC-ALL-DASHBOARD-134', 'Open "Customize Toolbar".', 'interactive-dashboard-more-actions-customize-toolbar-button'],
    ['TC-ALL-DASHBOARD-165', 'Open the authoring three-dot menu on "Collects".', 'interactive-dashboard-latestCollects-more-actions-button']
  ];

  for (const [id, text, testId] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text}`);
    assert.equal(forStep({ id: 'OTHER-001', steps: [text] }, 0), undefined, `gated to TC-ALL-DASHBOARD-: ${text}`);

    const target = control(testId, 160);
    for (const route of [
      '/aware/dashboards/dashboard/5943/interactive-dashboard',
      '/aware/dashboards/dashboard/42/interactive-dashboard',
      '/aware/dashboards/dashboard/42/interactive-dashboard/'
    ]) {
      assert.equal(resolve(page([target]), step, null, route, 1536, 730)?.left, 160, `${text} on ${route}`);
    }

    assert.equal(resolve(page([]), step, null, '/aware/dashboards/dashboard/42/interactive-dashboard', 1536, 730), undefined, `absent: ${text}`);
    assert.equal(resolve(page([control(testId, 160, { visible: false })]), step, null, '/aware/dashboards/dashboard/42/interactive-dashboard', 1536, 730), undefined, `hidden: ${text}`);
    assert.equal(resolve(page([control(testId, 160, { disabled: true })]), step, null, '/aware/dashboards/dashboard/42/interactive-dashboard', 1536, 730), undefined, `disabled: ${text}`);
    assert.equal(resolve(page([control(testId, 160, { top: 900 })]), step, null, '/aware/dashboards/dashboard/42/interactive-dashboard', 1536, 730), undefined, `offscreen: ${text}`);
    assert.equal(resolve(page([control(testId, 160), control(testId, 360)]), step, null, '/aware/dashboards/dashboard/42/interactive-dashboard', 1536, 730), undefined, `ambiguous: ${text}`);
    assert.equal(resolve(page([target]), step, null, '/aware/dashboards-list', 1536, 730), undefined, `off-route list: ${text}`);
    assert.equal(resolve(page([target]), step, null, '/aware/dashboards/dashboard/42/split-view', 1536, 730), undefined, `off-route split-view: ${text}`);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 1536, 730), undefined, `off-route home: ${text}`);
  }
});

test('all-dashboard-fs NOT REACHABLE, unprobed, mutating, state-dependent, and manual steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['TC-ALL-DASHBOARD-201', 'Open "Locations".'],
    ['TC-ALL-DASHBOARD-408', 'Open "Attributes & Controls".'],
    ['TC-ALL-DASHBOARD-119', 'Open the authoring three-dot menu on "Alerts".'],
    ['TC-ALL-DASHBOARD-160', 'Click "Add" beside "Collects".'],
    ['TC-ALL-DASHBOARD-109', 'Click "Add" beside "Alerts".'],
    ['TC-ALL-DASHBOARD-165', 'Click "Add" beside "Collects" in a compatible available position.'],
    ['TC-ALL-DASHBOARD-571', 'Open "Show/Hide Columns".'],
    ['TC-ALL-DASHBOARD-063', 'Click "Tags" in the selection toolbar.'],
    ['TC-ALL-DASHBOARD-041', 'Click the "Name" column heading until the ascending indicator is shown.'],
    ['TC-ALL-DASHBOARD-041', 'Click the "Name" column heading once more.'],
    ['TC-ALL-DASHBOARD-059', 'Open its row action menu.'],
    ['TC-ALL-DASHBOARD-068', 'Click "Next" if it remains available.'],
    ['TC-ALL-DASHBOARD-002', 'Click "Dashboards" inside the currently open Project "QA-AD-R002-Project-Context".'],
    ['TC-ALL-DASHBOARD-312', 'Press "Esc".']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text}`);
  }
});
