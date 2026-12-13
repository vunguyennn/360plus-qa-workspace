const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => selector === '[data-testid^="interactive-dashboard-saved-view-option-"]' && node.getAttribute('data-testid').startsWith('interactive-dashboard-saved-view-option-')),
    elementFromPoint: () => nodes[0],
    getElementById: () => null
  };
}
function option(id, name = 'Default') {
  return {
    innerText: name,
    getAttribute: key => key === 'data-testid' ? `interactive-dashboard-saved-view-option-${id}` : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 120, bottom: 60 }),
    contains(hit) { return hit === this; }
  };
}

test('project saved view guides the probed Default option on any project dashboard', () => {
  const step = forStep({ id: 'INTERACTIVE-DASHBOARDS-AUTO-097', steps: ['Open a Saved View'] }, 0);
  assert.ok(step);
  const route = '/aware/projects/project/42/dashboards/dashboard/73/interactive-dashboard';
  assert.equal(resolve(page([option(99)]), step, null, route, 500, 500)?.left, 20);
  assert.equal(resolve(page([]), step, null, route, 500, 500), undefined);
  assert.equal(resolve(page([option(99, 'Another view')]), step, null, route, 500, 500), undefined);
  assert.equal(resolve(page([option(99)]), step, null, '/aware/projects/project/42/dashboards', 500, 500), undefined);
  assert.equal(resolve(page([option(99)]), step, null, '/aware/dashboards/dashboard/73/interactive-dashboard', 500, 500), undefined);
});

test('unreachable, record-specific, and manual steps remain without hints', () => {
  for (const text of ['Go to Layout', 'Open Favorites', 'Open Add Widget', 'Open the picker', 'Open the widget overflow menu', 'Open Widget Settings', 'Open AI_QA_TEST_ID_Empty', 'Open a collect', 'Open it in both projects', 'Open the legacy dashboard', 'Open it', 'Reopen', 'Open the dashboard', 'Open the dashboard from the project', 'Open the dashboard inside the Project', 'Open the Saved View', 'Open it later', 'Save', 'Change selections', 'Move, resize and rename widgets']) {
    assert.equal(forStep({ id: 'INTERACTIVE-DASHBOARDS-AUTO-097', steps: [text] }, 0), undefined, text);
  }
});
