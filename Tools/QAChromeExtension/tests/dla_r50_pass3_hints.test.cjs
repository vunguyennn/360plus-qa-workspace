const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep } = context.qaRunnerGuidedSteps;
const hint = text => forStep({ id: 'TC-DLA-001', steps: [text] }, 0);

// Steps analysed in the pass 3 deep review: compound, record-specific, NOT REACHABLE or settings steps must stay manual.
const manual = [
  'Click the device "00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset" in the Devices list.',
  'Click the device "Vu CP00 iPhone 16 Pro".',
  'Click "Settings" in the application navigation.',
  'Click the "+" (Add) button.',
  'Click the Undo control on the toast before it closes.',
  'Click the row action button (more_vert) on the first row.',
  'Click the header "Created".',
  'Click the header "Description".',
  'Click the filter button, then click the "Archived" chip in the Status group.',
  'Click "Reports" in the application navigation, then click "Logs".',
  'Click "Manage", then "Devices", then the device "Vu CP02 S25", then the "Log" tab.',
  'Click the calendar icon of the Date Range field, then click the day 2026/11/16 as start date and click it again as end date.',
  'Select 2026/11/16 as both start and end date.',
  'Open both files and find the first data row.'
];

test('compound, record-specific and unreachable DLA steps stay without a hint', () => {
  for (const text of manual) assert.equal(hint(text), undefined, text);
});

test('single-control DLA steps keep resolving to a route-scoped hint', () => {
  for (const text of ['Click "Manage" in the application navigation.', 'Click "Devices".', 'Click the "Log" tab.',
    'Click the "Archived" chip in the Status group.', 'Click the Date Range calendar icon.']) {
    const step = hint(text);
    assert.ok(step?.targets?.length, text);
  }
});
