const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
const entries = [
 ['006', 'Open Settings > Templates > Broadcasts and wait for the grid to load', 'workspace-settings-templates-broadcasts-link', '/aware/workspace-settings/templates', '/aware/workspace-settings/templates/broadcasts'],
 ['169', 'Open Settings > Customize > Recipient Lists and wait for the grid to load', 'workspace-settings-customize-customize-recipient-lists-link', '/aware/workspace-settings/customize', '/aware/workspace-settings/customize-recipient-lists'],
 ['091', 'Open Response Mode', 'settings-broadcast-event-dialog-details-response-mode-select', '/aware/workspace-settings/templates/broadcasts', '/aware/home'],
 ['131', 'Open Recipient List', 'settings-broadcast-event-template-recipients-search-input', '/aware/workspace-settings/templates/broadcasts', '/aware/home'],
 ['189', 'Open New', 'recipient-list-new-button', '/aware/workspace-settings/customize-recipient-lists', '/aware/home']
];
function node(visible = true) { return { innerText: '', getAttribute: () => null, closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => visible, getBoundingClientRect: () => visible ? { left: 20, top: 20, right: 60, bottom: 50 } : { left: 0, top: 0, right: 0, bottom: 0 }, contains(x) { return x === this; } }; }
function page(selector, nodes) { return { querySelectorAll: s => s === selector ? nodes : [], elementFromPoint: () => nodes[0], getElementById: () => null }; }
test('pass 2 controls resolve only when visible on their probed source route', () => {
 for (const [id, text, testid, route, other] of entries) {
  const step = forStep({ id: `BROADCAST-SETTINGS-AUTO-${id}`, steps: [text] }, 0);
  assert.ok(step, text);
  const selector = `[data-testid="${testid}"]`;
  assert.equal(step.targets[0].selector, selector, text);
  assert.equal(resolve(page(selector, [node()]), step, null, route, 1536, 730)?.left, 20, text);
  assert.equal(resolve(page(selector, []), step, null, route, 1536, 730), undefined, text);
  assert.equal(resolve(page(selector, [node(false)]), step, null, route, 1536, 730), undefined, text);
  assert.equal(resolve(page(selector, [node()]), step, null, other, 1536, 730), undefined, text);
  assert.equal(forStep({ id: 'OTHER-001', steps: [text] }, 0), undefined, text);
 }
});
