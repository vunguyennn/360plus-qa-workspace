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

const WORKBOOK_ID = n => `AUDIT-VIEW-PAGE-AUTO-${String(n).padStart(3, '0')}`;

test('Audit Logs View Page pass 3: navigation steps keep their hint on every case that uses them', () => {
  const { forStep } = loadGuidedSteps();
  for (const [n, text] of [
    [2, 'Open Reports > Audit Logs > All Events'],
    [3, 'Open Reports > Audit Logs > All Events'],
    [17, 'Open All Events']
  ]) {
    const step = forStep({ id: WORKBOOK_ID(n), steps: [text] }, 0);
    assert.ok(step, `${WORKBOOK_ID(n)}: ${text}`);
    assert.ok(step.targets.some(t => /all-events/.test(t.selector)), 'targets the All Events link');
  }
});

test('Audit Logs View Page pass 3: compound, not-reachable and filter-drawer steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  // The filter dropdown step names two controls and needs the drawer open first;
  // the Event Name test id differs between All Events and Record Management.
  for (const [n, text] of [
    [9, 'Open All Events and Record Management'],
    [9, 'Open Event Name and Entity Types filters'],
    [1, 'Open Workspaces > QA workspace > Configuration'],
    [15, 'Open each'],
    [16, 'Open the Live Link URL'],
    [2, 'Filter Event Name View Page and search the user'],
    [2, 'Set None and save'],
    [17, 'Refresh the browser']
  ]) {
    assert.equal(forStep({ id: WORKBOOK_ID(n), steps: [text] }, 0), undefined, `${WORKBOOK_ID(n)}: ${text}`);
  }
  assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: ['Open Event Name and Entity Types filters'] }, 0), undefined);
});
