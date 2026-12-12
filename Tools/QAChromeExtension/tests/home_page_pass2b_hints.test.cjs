const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function page(selector) {
  const node = { getAttribute: () => null, closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true, getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }), contains(hit) { return hit === this; } };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}
test('probed home controls resolve when present on Home', () => {
  for (const [id, text, target] of [
    ['182', 'Click "[Project Plural]" tab (e.g., "Project Plural...") in Left Navigation Rail.', 'sidebar-item-link-_aware_manage_projects'],
    ['183', 'Click "Alert Center" tab in Left Navigation Rail.', 'sidebar-item-dropdown-alertCenter'],
    ['184', 'Click "Collects" tab in Left Navigation Rail.', 'sidebar-item-link-_aware_collects'],
    ['185', 'Click "Dashboards" tab in Left Navigation Rail.', 'sidebar-item-link-_aware_dashboards-list'],
    ['186', 'Click "Map" tab in Left Navigation Rail.', 'sidebar-item-link-_aware_map'],
    ['187', 'Click "Reports" tab in Left Navigation Rail.', 'sidebar-item-dropdown-reportsAnalytics'],
    ['188', 'Click "Manage" tab in Left Navigation Rail.', 'sidebar-item-dropdown-manage'],
    ['189', 'Click "Settings" icon/tab at bottom-left of Left Navigation Rail.', 'sidebar-item-dropdown-_aware_workspace-settings'],
    ['155', 'Click "X" on top-right of Chat Panel.', 'chat-panel-close-button'],
    ['194', 'Close Chat Panel.', 'chat-panel-close-button'],
    ['193', 'Close Activity Panel.', 'activity-panel-close-button']
  ]) {
    const step = forStep({ id: `TC-HP-${id}`, steps: [text] }, 0);
    const selector = `[data-testid="${target}"]`;
    assert.ok(step, text);
    assert.equal(resolve(page(selector), step, null, '/aware/home', 500, 500)?.left, 20, text);
    assert.equal(resolve(page(null), step, null, '/aware/home', 500, 500), undefined, text);
    assert.equal(resolve(page(selector), step, null, '/aware/map', 500, 500), undefined, text);
  }
});
test('existing Home navigation hides on destination or when absent', () => {
  for (const text of ['Click "Home" icon/tab on Left Navigation Rail.', 'Click "Home" in Left Navigation Rail.', 'Click "Home" to return.']) {
    const step = forStep({ id: 'TC-HP-186', steps: [text] }, 0), selector = '[data-testid="sidebar-item-link-_aware_home"]';
    assert.equal(resolve(page(selector), step, null, '/aware/map', 500, 500)?.left, 20);
    assert.equal(resolve(page(null), step, null, '/aware/map', 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, '/aware/home', 500, 500), undefined);
  }
});
test('ineligible steps without existing hints remain manual', () => {
  for (const [id, text] of [
    ['004', 'Click top-left "-" icon on "What’s New?" card.'],
    ['005', 'Click "Customize" -> click "Add Widgets".'],
    ['037', 'Click "New Project" button inside Empty State.'],
    ['089', 'Click Create/New Dashboard CTA.'],
    ['106', 'Click "Add Widgets" -> click the already-highlighted "Snapshot" tile.'],
    ['119', 'Click "Info Alerts" chip again to deselect it.'],
    ['138', 'Open "Add Widgets" -> confirm all 10 tiles have highlighted border.'],
    ['125', 'Click the archived device chat row in "Recent Chats".']
  ]) assert.equal(forStep({ id: `TC-HP-${id}`, steps: [text] }, 0), undefined, text);
});
