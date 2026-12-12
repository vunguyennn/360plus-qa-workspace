const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const ctx = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), ctx);
const { forStep, resolve } = ctx.qaRunnerGuidedSteps;
function node(selector, text = '') { return { selector, innerText: text, getAttribute: () => null, closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => true, getBoundingClientRect: () => ({left: 20, top: 20, right: 60, bottom: 50}), contains(hit) { return hit === this; } }; }
function page(nodes) { return {querySelectorAll: s => nodes.filter(n => n.selector === s), elementFromPoint: () => nodes[0], getElementById: () => null}; }
const entries = [
 ['Click "Manage" in the application navigation.', '[data-testid="sidebar-item-dropdown-manage"]', '', '/aware/home', '/login'],
 ['Click "Reports" in the application navigation.', '[data-testid="sidebar-item-dropdown-reportsAnalytics"]', '', '/aware/home', '/login'],
 ['Click the filter button above the grid ("1 filter applied" or "Filter") to open the Filters panel.', 'button', '1 filter applied'],
 ['Click the filter button to open the Filters panel.', 'button', '1 filter applied'],
 ['Click the "Archived" chip in the Status group.', '[data-testid="device-logs-status-chip-archived"]'],
 ['Click the "Active" chip in the Status group.', '[data-testid="device-logs-status-chip-active"]'],
 ['Click the "Incoming" chip in the Direction group.', 'button[role="option"]', 'Incoming'],
 ['Click the "Outgoing" chip in the Direction group.', 'button[role="option"]', 'Outgoing'],
 ['Click the "Items per page" selector.', 'mat-select'],
 ['Click the "Items per page" selector again.', 'mat-select']
];
test('probed controls resolve when present in scope', () => {
 for (const [text, selector, label = '', route = '/aware/devices/device/42/log', wrong = '/aware/devices/device/42/overview'] of entries) {
  const step = forStep({id:'TC-DLA-001', steps:[text]}, 0); assert.ok(step, text);
  const target = node(selector, label);
  assert.equal(resolve(page([target]), step, null, route, 500, 500)?.left, 20, text);
  assert.equal(resolve(page([]), step, null, route, 500, 500), undefined, text);
  assert.equal(resolve(page([target]), step, null, wrong, 500, 500), undefined, text);
 }
});
test('unreachable, compound and manual steps remain without hints', () => {
 for (const text of ['Click the device "Vu CP02 S25" in the Devices list.', 'Click the row action button (more_vert) on the first row.', 'Click "Settings" in the application navigation.', 'Click "Reports" in the application navigation, then click "Logs".', 'Click the calendar icon of the Date Range field, then click the day 2026/11/04 as start date and click it again as end date.', 'Tick the checkbox of the first row.', 'Hover over the checkbox of the first row.']) assert.equal(forStep({id:'TC-DLA-001', steps:[text]},0), undefined, text);
});
