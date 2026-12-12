const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

test('device filter hint resolves only for the observed control and route', () => {
  const step = forStep({ id: 'EXPORT-PROJECT-DATA-AUTO-015', steps: ['Open Device Filters'] }, 0);
  assert.ok(step);
  const node = {
    getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }),
    contains(hit) { return hit === this; }
  };
  const page = present => ({
    querySelectorAll: selector => present && selector === '[data-testid="project-export-data-device-filter-mode-select"]' ? [node] : [],
    elementFromPoint: () => node, getElementById: () => null
  });
  assert.equal(resolve(page(true), step, null, '/aware/manage/projects', 500, 500)?.left, 20);
  assert.equal(resolve(page(false), step, null, '/aware/manage/projects', 500, 500), undefined);
  assert.equal(resolve(page(true), step, null, '/aware/projects/project/987/dashboard', 500, 500), undefined);
  assert.equal(resolve(page(true), step, null, '/login', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-015', steps: ['Open Device Filters'] }, 0), undefined);
});

test('unreachable, compound, state-dependent and changing steps stay manual', () => {
  for (const [id, text] of [
    ['001', 'Open Spaces > Projects > AI_QA_TEST project'],
    ['003', 'Open Settings > Security Policies > Security Roles'],
    ['005', 'Open the project and the Projects list'],
    ['006', 'Open the project and list'],
    ['020', 'Open Preview'],
    ['021', 'Open Preview directly'],
    ['024', 'Open it with the password if protected'],
    ['025', 'Open manifest.json'],
    ['030', 'Open CSV, Excel and JSON'],
    ['044', 'Open Settings > Templates > Export Templates'],
    ['047', 'Reopen'],
    ['015', 'Select Reports'],
    ['013', 'Save as Template with a new name']
  ]) assert.equal(forStep({ id: `EXPORT-PROJECT-DATA-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
