const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function page(selector, visible = true) {
  const node = { innerText: '', getAttribute: () => null, closest: () => null, querySelector: () => null, matches: () => false,
    checkVisibility: () => visible, getBoundingClientRect: () => visible ? { left: 20, top: 20, right: 60, bottom: 50 } : { left: 0, top: 0, right: 0, bottom: 0 }, contains(hit) { return hit === this; } };
  return { querySelectorAll: s => s === selector ? [node] : [], evaluate: s => ({ snapshotLength: s === selector ? 1 : 0, snapshotItem: () => node }), elementFromPoint: () => node, getElementById: () => null };
}
test('all dashboard hints resolve observed controls only in their source routes', () => {
  const cases = [
    ['Click "Dashboards" in the application navigation.', 'a[data-testid="sidebar-item-link-_aware_dashboards-list"]', '/aware/home', '/aware/dashboards-list'],
    ['Click "Dashboards" in the main navigation.', 'a[data-testid="sidebar-item-link-_aware_dashboards-list"]', '/aware/home', '/aware/dashboards-list'],
    ['Open "Scope".', 'button[data-testid="scope-selector-trigger-button"]', '/aware/dashboards/dashboard/42/interactive-dashboard', '/aware/dashboards-list'],
    ['Click "Scope" in the dashboard title area.', 'button[data-testid="scope-selector-trigger-button"]', '/aware/dashboards/dashboard/42/interactive-dashboard', '/aware/dashboards-list'],
    ['Open "View".', 'button[data-testid="interactive-dashboard-saved-view-trigger-button"]', '/aware/dashboards/dashboard/42/interactive-dashboard', '/aware/dashboards-list'],
    ['Open "Time".', 'button[data-testid="time-context-filter-trigger-button"]', '/aware/dashboards/dashboard/42/interactive-dashboard', '/aware/dashboards-list'],
    ...['Full Screen Map', 'Split Screen Map', 'Custom Grid'].map(name => [`Click "${name}" in Layout.`, `//button[normalize-space()="${name}"]`, '/aware/dashboards-list', '/aware/home']),
    ['Click "Layers" on the map.', 'button[data-testid="map-toolbar-layers-button"]', '/aware/dashboards/dashboard/42/split-view', '/aware/dashboards-list'],
    ['Click the "Dashboards" breadcrumb.', 'a[data-testid="breadcrumbs-link-/aware/dashboards-list"]', '/aware/dashboards/dashboard/42/split-view', '/aware/dashboards-list']
  ];
  for (const [text, selector, source, destination] of cases) {
    const step = forStep({ id: 'TC-ALL-DASHBOARD-001', steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(selector), step, null, source, 500, 500)?.left, 20, text);
    assert.equal(resolve(page('missing'), step, null, source, 500, 500), undefined, text);
    assert.equal(resolve(page(selector, false), step, null, source, 500, 500), undefined, text);
    assert.equal(resolve(page(selector), step, null, destination, 500, 500), undefined, text);
  }
});
test('unreachable, ambiguous and manual instructions remain without a new hint', () => {
  for (const text of ['Open its row action menu.', 'Press Escape.', 'Save the dashboard.', 'Enter a name.', 'Verify the result.']) {
    assert.equal(forStep({ id: 'TC-ALL-DASHBOARD-001', steps: [text] }, 0), undefined, text);
  }
});
