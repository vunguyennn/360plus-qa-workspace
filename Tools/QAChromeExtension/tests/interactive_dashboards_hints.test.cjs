const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function node(id, aria) {
  return { getAttribute: name => name === 'data-testid' ? id : name === 'aria-label' ? aria : null,
    closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 30, right: 60, bottom: 60 }), contains: () => true };
}
function page(nodes) { return { querySelectorAll(selector) { return nodes.filter(n => {
  const id = n.getAttribute('data-testid') || ''; const aria = n.getAttribute('aria-label');
  return [...selector.matchAll(/data-testid(\^|\$)?="([^"]+)"/g)].every(([,op,v]) => op === '^' ? id.startsWith(v) : op === '$' ? id.endsWith(v) : id === v) &&
    (!selector.includes('aria-label=') || selector.includes('aria-label="' + aria + '"'));
}); }, elementFromPoint: () => nodes[0], getElementById: () => null }; }
const id = 'INTERACTIVE-DASHBOARDS-AUTO-001';
test('probed single controls resolve only on their source routes', () => {
  const cases = [
    ['Click New Dashboard (+)', null, 'New Dashboard', '/aware/dashboards-list', '/aware/dashboards/dashboard/999/interactive-dashboard'],
    ['Open Home', 'breadcrumbs-home-link', null, '/aware/dashboards/dashboard/999/interactive-dashboard', '/aware/home'],
    ['Open Scope', 'scope-selector-trigger-button', null, '/aware/dashboards/dashboard/999/interactive-dashboard', '/aware/home'],
    ['Open Time', 'time-context-filter-trigger-button', null, '/aware/projects/project/42/dashboards/dashboard/999/interactive-dashboard', '/aware/home'],
    ['Open Locations', 'locations-filter-trigger-button', null, '/aware/projects/project/42/dashboards/dashboard/999/interactive-dashboard', '/aware/home'],
    ['Open View', 'interactive-dashboard-saved-view-trigger-button', null, '/aware/dashboards/dashboard/999/interactive-dashboard', '/aware/home'],
    ["Open the project's Dashboards", 'sidebar-item-link-_aware_projects_project_42_dashboards', null, '/aware/projects/project/42/dashboard', '/aware/projects/project/42/dashboards'],
    ['Open Dashboards list', 'sidebar-item-link-_aware_dashboards-list', null, '/aware/home', '/aware/dashboards-list'],
    ['Open Dashboards', 'sidebar-item-link-_aware_dashboards-list', null, '/aware/home', '/aware/dashboards-list']
  ];
  for (const [text, testId, aria, source, destination] of cases) {
    const step = forStep({ id, steps: [text] }, 0); assert.ok(step, text);
    assert.equal(resolve(page([node(testId, aria)]), step, null, source, 500, 500)?.left, 20, text);
    assert.equal(resolve(page([]), step, null, source, 500, 500), undefined, text);
    assert.equal(resolve(page([node(testId, aria)]), step, null, destination, 500, 500), undefined, text);
  }
});
test('unreachable, ambiguous, mutating, compound and judging steps remain manual', () => {
  for (const text of ['Go to Layout', 'Open Add Widget', 'Open Edit', 'Open the dashboard', 'Open the dashboard and View', 'Open it later', 'Open a Saved View', 'Save', 'Compare the two section backgrounds']) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
  }
});
