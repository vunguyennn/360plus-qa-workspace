const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function control(selector, top = 20, visible = true) {
  return { selector, closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => visible, getBoundingClientRect: () => ({ left: 20, top, right: 60, bottom: top + 30 }),
    contains(hit) { return hit === this; } };
}
function page(nodes) {
  return { querySelectorAll: selector => nodes.filter(node => node.selector === selector),
    elementFromPoint: (x, y) => nodes.find(node => { const r = node.getBoundingClientRect(); return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom; }) };
}
test('probed controls resolve when present on their source routes', () => {
  const list = '/aware/workspace-settings/templates/broadcasts';
  for (const [instruction, selector, route, destination] of [
    ['Open "Show/Hide Columns".', '[data-testid="menu-columns-open-button"]', list, '/aware/home'],
    ['Click the Show/Hide Columns icon', '[data-testid="menu-columns-open-button"]', list, '/aware/home'],
    ['Click the "Broadcasts" tab again.', '[data-testid="workspace-settings-templates-broadcasts-link"]', '/aware/workspace-settings/templates', list],
    ['Click "Quick Actions" on the first row', '[data-testid="broadcast-list-quick-actions-button"]', list, '/aware/home']
  ]) {
    const step = forStep({ id: 'TC-BTPL-999', steps: [instruction] }, 0);
    const target = control(selector);
    assert.ok(step, instruction);
    assert.equal(resolve(page([target]), step, null, route, 500, 500)?.top, 20, instruction);
    assert.equal(resolve(page([]), step, null, route, 500, 500), undefined, instruction);
    assert.equal(resolve(page([target]), step, null, destination, 500, 500), undefined, instruction);
    assert.equal(resolve(page([control(selector, 20, false)]), step, null, route, 500, 500), undefined, instruction);
  }
  const step = forStep({ id: 'TC-BTPL-383', steps: ['Click "Quick Actions" on the first row'] }, 0);
  const selector = '[data-testid="broadcast-list-quick-actions-button"]';
  assert.equal(resolve(page([control(selector, 20, false), control(selector, 80)]), step, null, list, 500, 500), undefined);
});
test('unreachable, compound and page-dependent steps remain manual', () => {
  for (const text of [
    'Click "Next page" three times until the paginator shows "16 - 20"',
    'Click "Back" on "Details" and note the selected step.',
    'Click "Next" on "Info" and "Next" on "Details".',
    'Click "Next" on "Recipients" and zoom in on the Estimated Reach percentage and progress bar.',
    'Click "Add question" on the Questionnaire step.',
    'Click the list-level "Favorite" control in the toolbar.'
  ]) assert.equal(forStep({ id: 'TC-BTPL-999', steps: [text] }, 0), undefined, text);
});
