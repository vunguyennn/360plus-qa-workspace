const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
const path = '/aware/workspace-settings/customize-recipient-lists';
function cell(name) {
  return { innerText: name, getAttribute: key => key === 'data-testid' ? 'recipient-list-dynamic-column-cell' : null,
    closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({left: 20, top: 20, right: 100, bottom: 50}), contains(hit) { return hit === this; } };
}
function page(nodes) { return { querySelectorAll: selector => selector === '[data-testid="recipient-list-dynamic-column-cell"]' ? nodes : [],
  elementFromPoint: () => nodes[0], getElementById: () => null }; }
test('probed name cells resolve only for the named visible target on the list route', () => {
  for (const [id, text, name] of [
    ['TC-RECIP-027', 'Click the Name cell of the row "Vu List".', 'Vu List'],
    ['TC-RECIP-066', 'Click the Name cell of "AI_QA_TEST_RL_EDT-001".', 'AI_QA_TEST_RL_EDT-001'],
    ['TC-RECIP-066', 'Click the Name cell of "AI_QA_TEST_RL_EDT-001b".', 'AI_QA_TEST_RL_EDT-001b'],
    ['TC-RECIP-067', 'Click the Name cell of "AI_QA_TEST_RL_EDT-002".', 'AI_QA_TEST_RL_EDT-002'],
    ['TC-RECIP-068', 'Click the Name cell of "AI_QA_TEST_RL_EDT-003".', 'AI_QA_TEST_RL_EDT-003']
  ]) {
    const step = forStep({id, steps: [text]}, 0); assert.ok(step);
    assert.equal(resolve(page([cell(name)]), step, null, path, 500, 500)?.left, 20);
    assert.equal(resolve(page([]), step, null, path, 500, 500), undefined);
    assert.equal(resolve(page([cell('other')]), step, null, path, 500, 500), undefined);
    assert.equal(resolve(page([cell(name)]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(forStep({id: 'OTHER', steps: [text]}, 0), undefined);
  }
});
test('compound, unprobed, state-dependent, and mutating steps remain manual', () => {
  for (const text of [
    'Click the Name cell of "AI_QA_TEST_RL_CRT-002" and click "Next".',
    'Click "Smartphone" and select "A50 Plus (FB)".',
    'Click the "Quick Actions" (...) button of the row "Vu List".',
    'Click "Cancel" in the dialog.',
    'Click the "Name" column header once and note the first three Names.',
    'Click the "More Actions" menu button and click "Favorite".'
  ]) assert.equal(forStep({id: 'TC-RECIP-128', steps: [text]}, 0), undefined, text);
});
