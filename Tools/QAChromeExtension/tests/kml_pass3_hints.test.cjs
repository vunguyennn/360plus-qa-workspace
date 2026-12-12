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

test('KML pass 3: existing KML hints stay scoped to the KML list route', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of ['Click 1 filter applied to collapse Filters; click it again.', 'Click the eye in Password twice.']) {
    const step = forStep({ id: 'TC-KML-999', steps: [text] }, 0);
    assert.equal(step?.path, '/aware/manage/kml-network-links', text);
    assert.equal(step.visibleOnly, true);
  }
});

test('KML pass 3: compound or non-guidable steps stay without a route hint', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Click toolbar +. Cancel the untouched form.',
    'Open Manage > MAP & SHARING > KML Network Links. Inspect breadcrumb, toolbar, center and footer.',
    'Enter 0.24 in Hours of Data. Attempt Save. Search for the proposed name.',
    'Sign in as the non-admin. Open the list and inspect toolbar + and empty-state create entry in an empty workspace.'
  ]) {
    assert.equal(forStep({ id: 'TC-KML-999', steps: [text] }, 0), undefined, text);
  }
});
