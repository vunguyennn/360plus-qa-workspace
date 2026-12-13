const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(present) {
  const node = {
    getAttribute: name => name === 'data-testid' ? 'project-operational-log-log-tab' : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 100, top: 100, right: 140, bottom: 130 }),
    contains: hit => hit === node
  };
  return {
    querySelectorAll: selector => present && selector === '[data-testid="project-operational-log-log-tab"]' ? [node] : [],
    elementFromPoint: () => node, getElementById: () => null
  };
}

test('existing probed Log tab hint resolves only when present on a project Notes route', () => {
  const hint = forStep({ id: 'OPERATIONAL-LOG-AUTO-014', steps: ['Open the Log tab'] }, 0);
  assert.ok(hint);
  assert.equal(resolve(page(true), hint, null, '/aware/projects/project/42/notes', 500, 500)?.left, 100);
  assert.equal(resolve(page(false), hint, null, '/aware/projects/project/42/notes', 500, 500), undefined);
  assert.equal(resolve(page(true), hint, null, '/aware/projects/project/42/dashboard', 500, 500), undefined);
});

test('unreachable, compound and state-dependent candidates remain manual', () => {
  for (const instruction of [
    'Open AI_QA_TEST_OL_Base (Operational Log with three entries, one with two collects)',
    'Click New Note > Operational Log',
    'Reopen',
    'Enter a note',
    'Save'
  ]) {
    assert.equal(forStep({ id: 'OPERATIONAL-LOG-AUTO-011', steps: [instruction] }, 0), undefined, instruction);
  }
});
