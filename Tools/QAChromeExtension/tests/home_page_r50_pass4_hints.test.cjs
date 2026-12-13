const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

test('pass 4 candidates excluded by the brief remain manual', () => {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
  const cases = [
  [
    "TC-HP-001",
    "Navigate to Manage > Devices -> press keyboard hotkey \"H\"."
  ],
  [
    "TC-HP-001",
    "Navigate to Alert Center -> press Ctrl+K -> click \"Go Home\"."
  ],
  [
    "TC-HP-004",
    "Click top-left \"-\" icon on \"What’s New?\" card."
  ],
  [
    "TC-HP-005",
    "Click \"Customize\" -> click \"Add Widgets\"."
  ],
  [
    "TC-HP-009",
    "Click \"Customize\" -> \"Add Widgets\"."
  ],
  [
    "TC-HP-013",
    "Open Home at desktop width >= 1280px (gtLg) -> count visible items in Recently Visited, Recent Projects, Recent Devices, Recent Dashboards."
  ],
  [
    "TC-HP-037",
    "Click \"New Project\" button inside Empty State."
  ],
  [
    "TC-HP-043",
    "Open Project P_old (currently not #1) -> return to Home."
  ],
  [
    "TC-HP-079",
    "Open Home > \"Recent Collects\" with all filters unchecked."
  ],
  [
    "TC-HP-080",
    "Click Filter icon -> under \"Timeframe\" select \"Today\"."
  ],
  [
    "TC-HP-081",
    "Click Filter icon -> under \"Timeframe\" select \"This Week\"."
  ],
  [
    "TC-HP-082",
    "Click Filter icon -> under \"Timeframe\" select \"This Month\"."
  ],
  [
    "TC-HP-106",
    "Click \"Add Widgets\" -> click the already-highlighted \"Snapshot\" tile."
  ],
  [
    "TC-HP-109",
    "Click empty area outside \"Add Widgets\" popover."
  ],
  [
    "TC-HP-119",
    "Click \"Info Alerts\" chip again to deselect it."
  ],
  [
    "TC-HP-128",
    "Open Filter -> click \"This Week\" chip again to deselect it."
  ],
  [
    "TC-HP-134",
    "Click a Filter icon, click \"Customize\" > \"Done\", or click a widget item."
  ],
  [
    "TC-HP-141",
    "Click \"...\" -> click outside menu to dismiss."
  ]
];
  for (const [id, text] of cases) {
    assert.equal(context.qaRunnerGuidedSteps.forStep({ id, steps: [text] }, 0), undefined, id + ': ' + text);
  }
});
