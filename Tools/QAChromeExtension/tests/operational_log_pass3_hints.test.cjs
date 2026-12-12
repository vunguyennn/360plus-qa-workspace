const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(id) {
  const node = {
    getAttribute: name => name === 'data-testid' ? id : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 100, top: 100, right: 140, bottom: 130 }),
    contains: hit => hit === node
  };
  return {
    querySelectorAll: selector => id && selector.includes(`data-testid="${id}"`) ? [node] : [],
    elementFromPoint: () => node, getElementById: () => null
  };
}

test('operational log controls resolve only when present on a project Notes route', () => {
  for (const [instruction, id] of [
    ['Open New Note', 'project-detail-note-button-add'],
    ['Open Show/Hide Columns', 'menu-columns-open-button'],
    ['Open the Log tab', 'project-operational-log-log-tab'],
    ['Open the device filter', 'custom-select-input-trigger'],
    ['Open Revisions', 'project-operational-log-entry-revisions']
  ]) {
    const hint = forStep({ id: 'OPERATIONAL-LOG-AUTO-014', steps: [instruction] }, 0);
    assert.ok(hint, instruction);
    for (const route of ['/aware/projects/project/1/notes', '/aware/projects/project/98765/notes/']) {
      assert.equal(resolve(page(id), hint, null, route, 500, 500)?.left, 100);
      assert.equal(resolve(page(null), hint, null, route, 500, 500), undefined);
    }
    assert.equal(resolve(page(id), hint, null, '/aware/projects/project/1/dashboard', 500, 500), undefined);
    assert.equal(resolve(page(id), hint, null, '/aware/home', 500, 500), undefined);
  }
});

test('unreachable, compound, ambiguous and mutating steps stay manual', () => {
  for (const instruction of [
    'Open AI_QA_TEST_OL_Base (Operational Log with three entries, one with two collects)',
    'Click New Note > Operational Log', 'Reopen',
    'Open an entry and Revisions', 'Open Filter > Creator in Dark Mode',
    'Open Filter > Creator', 'Save', 'Enter a note', 'Edit and save'
  ]) assert.equal(forStep({ id: 'OPERATIONAL-LOG-AUTO-023', steps: [instruction] }, 0), undefined, instruction);
});

