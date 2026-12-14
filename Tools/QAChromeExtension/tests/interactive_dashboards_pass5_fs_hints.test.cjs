const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

const SELECTOR = 'a[data-testid="sidebar-item-link-_aware_dashboards-list"]';
function page(nodes) {
  return { querySelectorAll: q => q === SELECTOR ? nodes : [], elementFromPoint: () => nodes[0], getElementById: () => null };
}
function link(visible = true) {
  return {
    innerText: '', getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 10, top: 353, right: 88, bottom: 417 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}
const TEXT = 'Open Dashboards from the main menu and wait for the list to load';

test('main menu Dashboards hint resolves on any /aware page except the list itself', () => {
  for (const id of ['INTERACTIVE-DASHBOARDS-AUTO-002', 'INTERACTIVE-DASHBOARDS-AUTO-147']) {
    const step = forStep({ id, steps: [TEXT] }, 0);
    assert.ok(step, id);
    for (const route of ['/aware/home', '/aware/dashboards/dashboard/5/interactive-dashboard', '/aware/projects/project/9/dashboards'])
      assert.equal(resolve(page([link()]), step, null, route, 1536, 730)?.left, 10, route);
    assert.equal(resolve(page([]), step, null, '/aware/home', 1536, 730), undefined, 'absent');
    assert.equal(resolve(page([link(false)]), step, null, '/aware/home', 1536, 730), undefined, 'hidden');
    assert.equal(resolve(page([link()]), step, null, '/aware/dashboards-list', 1536, 730), undefined, 'destination route');
  }
  assert.equal(forStep({ id: 'OTHER-001', steps: [TEXT] }, 0), undefined, 'gated to workbook prefix');
});

test('unreachable, record-specific, ambiguous and state-dependent steps stay manual', () => {
  const id = 'INTERACTIVE-DASHBOARDS-AUTO-011';
  for (const text of ['Open AI_QA_TEST_ID_Base in view mode and wait for every widget to finish loading', 'Open AI_QA_TEST_ID_Empty', 'Go to Layout', 'Next to Layout', 'Open Add Widget', 'Open the picker', 'Open the widget overflow menu', 'Open Widget Settings', 'Open Favorites', 'Open Columns in List and Split', 'Open a collect', 'Open the legacy dashboard', 'Open it', 'Open it later', 'Reopen', 'Open the dashboard', 'Open the dashboard from the project', 'Open the dashboard inside the Project', 'Open the dashboard with that camera in Scope', 'Open the dashboard and View', 'Open the list and the dashboard', 'Open it in both projects', 'Open it in each context and in an unassigned project'])
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
