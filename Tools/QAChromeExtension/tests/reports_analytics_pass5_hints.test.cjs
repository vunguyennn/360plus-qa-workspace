const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
  return context.qaRunnerGuidedSteps;
}
function control(testId) {
  return {
    innerText: '',
    getAttribute: name => name === 'data-testid' ? testId : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 10, right: 60, bottom: 40 }),
    contains(hit) { return hit === this; }
  };
}
function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(n => selector.split(',').some(part => {
      const m = part.match(/data-testid="([^"]+)"/);
      return m && n.getAttribute('data-testid') === m[1];
    })),
    elementFromPoint: () => nodes[0],
    getElementById: () => null
  };
}

test('pass 5: Open Reports & Analytics > History resolves on the sidebar link and hides on History', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const link = control('sidebar-item-link-_aware_reports-and-analytics_history-in-report');
  for (const id of ['REPORTS-ANALYTICS-AUTO-014', 'REPORTS-ANALYTICS-AUTO-015']) {
    const step = forStep({ id, steps: ['Open Reports & Analytics > History'] }, 0);
    assert.ok(step);
    assert.equal(step.targets.length, 1);
    assert.equal(resolve(page([link]), step, null, '/aware/reports-and-analytics/chat-report', 500, 500)?.left, 20);
    assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([link]), step, null, '/aware/reports-and-analytics/history-in-report', 500, 500), undefined);
  }
});

test('pass 5: record-specific, shared-testid, ambiguous and compound steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['007', 'Open Settings > Security Roles > Chat Report'],
    ['013', 'Open Settings > Security Roles > Report - Device Forwards'],
    ['017', 'Go to next page'],
    ['018', 'Open each report in Reports & Analytics and in Project reports'],
    ['019', 'Open Split View or Map'],
    ['001', 'Open Spaces > Projects > AI_QA_TEST project > Reports > Chat'],
    ['009', 'Open Spaces > Projects > AI_QA_TEST project > Reports'],
    ['030', 'Open Spaces > Projects > AI_QA_TEST project > Reports > History'],
    ['036', 'Open the same pages']
  ]) assert.equal(forStep({ id: `REPORTS-ANALYTICS-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
