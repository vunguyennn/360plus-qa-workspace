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
  const { visible = true, top = 100, disabled = false, tag = 'button' } = options;
  return {
    tagName: tag.toUpperCase(),
    innerText: '',
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-disabled' && disabled ? 'true' : null,
    closest: selector => disabled && selector.includes('disabled') ? {} : null,
    matches: selector => disabled && selector.includes(':disabled'),
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible
      ? { left, top, right: left + 60, bottom: top + 36 }
      : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}

function matchesSelectorPart(node, rawPart) {
  const part = rawPart.trim();
  const tagMatch = part.match(/^([a-z]+)\[/i);
  if (tagMatch && node.tagName !== tagMatch[1].toUpperCase()) return false;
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

test('Go to Layout and Next to Layout resolve wizard Step 1 Next on /aware/dashboards-list only', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const nextBtn = control('create-dashboard-step1-next-button', 1100, { top: 573 });
  const disabledBtn = control('create-dashboard-step1-next-button', 1100, { top: 573, disabled: true });
  const hiddenBtn = control('create-dashboard-step1-next-button', 1100, { top: 573, visible: false });

  for (const [id, text] of [
    ['INTERACTIVE-DASHBOARDS-AUTO-001', 'Go to Layout'],
    ['INTERACTIVE-DASHBOARDS-AUTO-004', 'Next to Layout']
  ]) {
    const step = forStep({ id, steps: ['s1', 's2', 's3', text] }, 3);
    assert.ok(step, `${id}: ${text} should have a hint`);
    assert.equal(resolve(page([nextBtn]), step, null, '/aware/dashboards-list', 1536, 730)?.left, 1100);
    assert.equal(resolve(page([nextBtn]), step, null, '/aware/dashboards-list/', 1536, 730)?.left, 1100);
    assert.equal(resolve(page([]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
    assert.equal(resolve(page([disabledBtn]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
    assert.equal(resolve(page([hiddenBtn]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
    assert.equal(resolve(page([nextBtn]), step, null, '/aware/home', 1536, 730), undefined);
    assert.equal(resolve(page([nextBtn]), step, null, '/aware/dashboards/dashboard/42/interactive-dashboard', 1536, 730), undefined);
  }
});

test('Open the widget overflow menu resolves the first visible widget more-actions button on any interactive dashboard', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'INTERACTIVE-DASHBOARDS-AUTO-024', steps: ['s1', 's2', 's3', 'Open the widget overflow menu'] }, 3);
  assert.ok(step);

  const offscreenCamera = control('interactive-dashboard-cameraList-more-actions-button', 885, { top: -1849 });
  const visibleHistory = control('interactive-dashboard-history-more-actions-button', 1451, { top: 384 });
  const visibleAlerts = control('interactive-dashboard-alerts-more-actions-button', 1448, { top: 520 });

  for (const route of [
    '/aware/dashboards/dashboard/42/interactive-dashboard',
    '/aware/projects/project/7/dashboards/dashboard/42/interactive-dashboard'
  ]) {
    const resolved = resolve(page([offscreenCamera, visibleHistory, visibleAlerts]), step, null, route, 1536, 730);
    assert.equal(resolved?.left, 1451, route);
    assert.equal(resolved?.top, 384, route);
  }
  assert.equal(resolve(page([offscreenCamera]), step, null, '/aware/dashboards/dashboard/42/interactive-dashboard', 1536, 730), undefined);
  assert.equal(resolve(page([]), step, null, '/aware/dashboards/dashboard/42/interactive-dashboard', 1536, 730), undefined);
  assert.equal(resolve(page([visibleHistory]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
});

test('Open Widget Settings resolves menu item when open, falls back to History overflow button, and hides when absent or off-route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'INTERACTIVE-DASHBOARDS-AUTO-026', steps: ['s1', 's2', 's3', 'Open Widget Settings'] }, 3);
  assert.ok(step);

  const historyMore = control('interactive-dashboard-history-more-actions-button', 1451, { top: 384 });
  const widgetSettingsItem = control('interactive-dashboard-more-actions-widget-settings-button', 1245, { top: 539 });

  for (const route of [
    '/aware/dashboards/dashboard/55/interactive-dashboard',
    '/aware/projects/project/9/dashboards/dashboard/55/interactive-dashboard'
  ]) {
    assert.equal(resolve(page([historyMore, widgetSettingsItem]), step, null, route, 1536, 730)?.left, 1245);
    assert.equal(resolve(page([historyMore]), step, null, route, 1536, 730)?.left, 1451);
  }
  assert.equal(resolve(page([]), step, null, '/aware/dashboards/dashboard/55/interactive-dashboard', 1536, 730), undefined);
  assert.equal(resolve(page([historyMore, widgetSettingsItem]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
  assert.equal(resolve(page([historyMore, widgetSettingsItem]), step, null, '/aware/home', 1536, 730), undefined);
});

test('Open a collect resolves the first visible latest-collects-row on any interactive dashboard and hides when absent or off-route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'INTERACTIVE-DASHBOARDS-AUTO-144', steps: ['s1', 's2', 's3', 'Open a collect'] }, 3);
  assert.ok(step);

  const offscreenRow = control('latest-collects-row', 825, { top: -200, tag: 'div' });
  const firstVisibleRow = control('latest-collects-row', 825, { top: 299, tag: 'div' });
  const secondVisibleRow = control('latest-collects-row', 1000, { top: 299, tag: 'div' });

  for (const route of [
    '/aware/dashboards/dashboard/88/interactive-dashboard',
    '/aware/projects/project/3/dashboards/dashboard/88/interactive-dashboard'
  ]) {
    const resolved = resolve(page([offscreenRow, firstVisibleRow, secondVisibleRow]), step, null, route, 1536, 730);
    assert.equal(resolved?.left, 825, route);
    assert.equal(resolved?.top, 299, route);
  }
  assert.equal(resolve(page([]), step, null, '/aware/dashboards/dashboard/88/interactive-dashboard', 1536, 730), undefined);
  assert.equal(resolve(page([firstVisibleRow]), step, null, '/aware/dashboards-list', 1536, 730), undefined);
  assert.equal(resolve(page([firstVisibleRow]), step, null, '/aware/home', 1536, 730), undefined);
});

test('assumed, no-toggle, compound, record-specific, unprobed, and manual steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualCases = [
    ['INTERACTIVE-DASHBOARDS-AUTO-010', 4, 'Open Favorites'],
    ['INTERACTIVE-DASHBOARDS-AUTO-011', 3, 'Open Add Widget'],
    ['INTERACTIVE-DASHBOARDS-AUTO-012', 3, 'Open the picker'],
    ['INTERACTIVE-DASHBOARDS-AUTO-032', 4, 'Open the picker'],
    ['INTERACTIVE-DASHBOARDS-AUTO-033', 4, 'Open the picker'],
    ['INTERACTIVE-DASHBOARDS-AUTO-078', 3, 'Open Columns in List and Split'],
    ['INTERACTIVE-DASHBOARDS-AUTO-029', 5, 'Reopen'],
    ['INTERACTIVE-DASHBOARDS-AUTO-086', 5, 'Reopen'],
    ['INTERACTIVE-DASHBOARDS-AUTO-090', 5, 'Reopen'],
    ['INTERACTIVE-DASHBOARDS-AUTO-006', 2, 'Open the legacy dashboard'],
    ['INTERACTIVE-DASHBOARDS-AUTO-007', 2, 'Open it'],
    ['INTERACTIVE-DASHBOARDS-AUTO-009', 2, 'Open AI_QA_TEST_ID_Base in view mode and wait for every widget to finish loading'],
    ['INTERACTIVE-DASHBOARDS-AUTO-035', 0, 'Open AI_QA_TEST_ID_Empty'],
    ['INTERACTIVE-DASHBOARDS-AUTO-050', 1, 'Open the dashboard'],
    ['INTERACTIVE-DASHBOARDS-AUTO-123', 0, 'Open the dashboard from the project'],
    ['INTERACTIVE-DASHBOARDS-AUTO-083', 1, 'Open the dashboard with that camera in Scope'],
    ['INTERACTIVE-DASHBOARDS-AUTO-095', 1, 'Open it later'],
    ['INTERACTIVE-DASHBOARDS-AUTO-097', 0, 'Open the dashboard inside the Project'],
    ['INTERACTIVE-DASHBOARDS-AUTO-130', 1, 'Open the dashboard and View'],
    ['INTERACTIVE-DASHBOARDS-AUTO-104', 1, 'Open the list and the dashboard'],
    ['INTERACTIVE-DASHBOARDS-AUTO-137', 1, 'Open it in each context and in an unassigned project'],
    ['INTERACTIVE-DASHBOARDS-AUTO-139', 1, 'Open it in both projects'],
    ['INTERACTIVE-DASHBOARDS-AUTO-063', 3, 'Open Collect Type'],
    ['INTERACTIVE-DASHBOARDS-AUTO-005', 7, 'Save'],
    ['INTERACTIVE-DASHBOARDS-AUTO-004', 4, 'Compare the two section backgrounds']
  ];
  for (const [id, index, text] of manualCases) {
    const steps = Array(index + 1).fill('s');
    steps[index] = text;
    assert.equal(forStep({ id, steps }, index), undefined, `${id}#${index + 1}: ${text} should stay manual`);
  }
});
