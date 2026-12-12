const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep } = context.qaRunnerGuidedSteps;
const hint = text => forStep({ id: 'TC-HP-900', steps: [text] }, 0);

// Home pass 3 review: these steps are compound, state-dependent, record-specific, toggles, outside-click or not probed,
// so they must stay without a hint.
const manual = [
  'Click top-left "-" icon on "What’s New?" card.',
  'Click "Customize" -> click "Add Widgets".',
  'Click "Customize" -> "Add Widgets".',
  'Re-open "..." -> check "Users" and "Devices".',
  'Click item "AD Alina Test 3 (Users > User > Security)".',
  'Open AD Alina Test 3 > Profile, then Preferences, then Security.',
  'Click "New Project" button inside Empty State.',
  'Open Project P_old (currently not #1) -> return to Home.',
  'Click Filter icon -> under "Timeframe" select "Today".',
  'Click Filter icon -> under "Timeframe" select "This Week".',
  'Click Filter icon -> under "Timeframe" select "This Month".',
  'Click Create/New Dashboard CTA.',
  'Click "Add Widgets" -> click the already-highlighted "Snapshot" tile.',
  'Click empty area outside "Add Widgets" popover.',
  'Click "New Features Video", "User Manual", and "Release Notes" in sequence.',
  'Click "Info Alerts" chip again to deselect it.',
  'Open Filter -> select "My Tasks" AND "Unassigned" under Task Status.',
  'Click the archived device chat row in "Recent Chats".',
  'Click the archived/shared device.',
  'Open Filter -> click "This Week" chip again to deselect it.',
  'Click a Filter icon, click "Customize" > "Done", or click a widget item.',
  'Open "Add Widgets" -> confirm all 10 tiles have highlighted border.',
  'Click "..." -> click outside menu to dismiss.',
  'Re-open Quick Actions -> click "Go to [Project/Subsite Name]".',
  'Open "Snapshot > ..." (Show menu) and Snapshot rows.'
];

test('compound, state-dependent and unprobed Home steps stay without a hint', () => {
  for (const text of manual) assert.equal(hint(text), undefined, text);
});

test('existing single-control Home hints keep resolving', () => {
  for (const text of ['Click top-right "Customize" button.', 'Click "Done".', 'Click "New Chat" button.',
    'Click "New Device" button.', 'Click "Alert Center" tab in Left Navigation Rail.', 'Close Chat Panel.']) {
    assert.ok(hint(text)?.targets?.length, text);
  }
});

test('Home hints apply only to TC-HP cases', () => {
  assert.equal(forStep({ id: 'TC-OTHER-001', steps: ['Click top-right "Customize" button.'] }, 0), undefined);
});
