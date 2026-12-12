const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function control(selector, text = '') {
  return { selector, innerText: text, textContent: text, getAttribute: () => null, closest: () => null,
    matches: () => false, querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({left: 20, top: 20, right: 60, bottom: 50}), contains(hit) { return hit === this; } };
}
function page(nodes) { return { querySelectorAll: s => nodes.filter(n => n.selector === s), elementFromPoint: () => nodes[0], getElementById: () => null }; }
const cases = [
  ['039', 'Open New Broadcast Event', '[data-testid="broadcast-list-new-button"]', '/aware/alerts-center/broadcast-events/list', '/aware/home'],
  ['040', 'Open Alert Center > Broadcast Events', '[data-testid="sidebar-item-link-_aware_alerts-center_broadcast-events_list"]', '/aware/home', '/aware/alerts-center/broadcast-events/list'],
  ['040', 'Open the Broadcast Template dropdown', '[data-testid="settings-broadcast-event-dialog-details-broadcast-template-select"]', '/aware/alerts-center/broadcast-events/list', '/aware/home'],
  ['156', 'Open the Broadcast Template field', '[data-testid="settings-broadcast-event-dialog-details-broadcast-template-select"]', '/aware/alerts-center/broadcast-events/list', '/aware/home'],
  ['160', 'Select No Template Selected', '[role="option"]', '/aware/alerts-center/broadcast-events/list', '/aware/home', 'No Template Selected'],
  ['164', 'Open Reports > Audit Logs > Record Management', '[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', '/aware/home', '/aware/reports-and-analytics/record-management'],
  ['168', 'Open Entity Types', '[data-testid="controls-entity-types-filter-selection-select"]', '/aware/reports-and-analytics/record-management', '/aware/home']
];
test('probed controls resolve only on their routes when present', () => {
  for (const [id, text, selector, path, other, name] of cases) {
    const step = forStep({id: `BROADCAST-SETTINGS-AUTO-${id}`, steps: [text]}, 0);
    assert.ok(step, text);
    assert.equal(resolve(page([control(selector, name)]), step, null, path, 500, 500)?.left, 20, text);
    assert.equal(resolve(page([]), step, null, path, 500, 500), undefined, text);
    assert.equal(resolve(page([control(selector, name)]), step, null, other, 500, 500), undefined, text);
    if (name) assert.equal(resolve(page([control(selector, 'Other')]), step, null, path, 500, 500), undefined);
  }
});
test('unreachable and compound actions remain manual', () => {
  for (const [id, text] of [['010','Open New Broadcast Event in Workspace B and open the template dropdown'], ['040','Select AI_QA_TEST_BT_Base'], ['160','Select a template'], ['168','Inspect the results'], ['001','Open Settings > Templates']])
    assert.equal(forStep({id: `BROADCAST-SETTINGS-AUTO-${id}`, steps: [text]}, 0), undefined, text);
});
