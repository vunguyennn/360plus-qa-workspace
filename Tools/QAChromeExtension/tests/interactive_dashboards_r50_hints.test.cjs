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
const id = 'TC-INTERACTIVE-DASHBOARD-019';
test('workbook-worded single controls resolve only on their source routes', () => {
  const cases = [
    ['Click New Dashboard (+).', null, 'New Dashboard', '/aware/dashboards-list', '/aware/dashboards/dashboard/999/interactive-dashboard'],
    ['Open Scope.', 'scope-selector-trigger-button', null, '/aware/dashboards/dashboard/999/interactive-dashboard', '/aware/home'],
    ['Open Scope.', 'scope-selector-trigger-button', null, '/aware/projects/project/42/dashboards/dashboard/7/interactive-dashboard', '/aware/dashboards-list']
  ];
  for (const [text, testId, aria, source, other] of cases) {
    const step = forStep({ id, steps: [text] }, 0); assert.ok(step, text);
    assert.equal(resolve(page([node(testId, aria)]), step, null, source, 500, 500)?.left, 20, text);
    assert.equal(resolve(page([]), step, null, source, 500, 500), undefined, text);
    assert.equal(resolve(page([node(testId, aria)]), step, null, other, 500, 500), undefined, text);
  }
});
test('other case ids, compound, hover, typing, save and judging steps stay without a hint', () => {
  assert.equal(forStep({ id: 'SOMETHING-ELSE-1', steps: ['Open Scope.'] }, 0), undefined);
  for (const text of ['Open Scope; expand the path containing Inactive A and Active B.', 'Open Locations and select 3.', 'Open Time > Custom.',
    'Click Scope, expand the permitted Team/Project path, check the fixture devices in Test Data, and click Apply.', 'Click Next to open Layout.',
    'Open the dashboard Edit action and locate the Widgets sidebar and canvas.', 'Click Save and record the dashboard ID/name.',
    'Enter a unique name AI_QA_TEST_Dashboard_<case ID> and the fixture description in Details.', 'Open main list.', 'Compare each value with Test Data.']) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
  }
});
