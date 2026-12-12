const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = name => readFileSync(join(__dirname, '..', name), 'utf8');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  return context.qaRunnerGuidedSteps;
}

function control(testId, text = '', left = 10, options = {}) {
  const { aria = null, visible = true, top = 10, disabled = false } = options;
  return {
    innerText: text,
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-label' ? aria : name === 'aria-disabled' && disabled ? 'true' : null,
    closest: selector => disabled && selector.includes('aria-disabled') ? {} : null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible
      ? { left, top, right: left + 40, bottom: top + 30 }
      : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}

function matchesSelectorPart(node, rawPart) {
  const part = rawPart.trim();
  const constraints = [...part.matchAll(/data-testid(\^|\$)?="([^"]+)"/g)];
  if (!constraints.length) return /button|input/.test(part) && !node.getAttribute('data-testid');
  const value = node.getAttribute('data-testid') ?? '';
  return constraints.every(([, op, expected]) =>
    op === '^' ? value.startsWith(expected) : op === '$' ? value.endsWith(expected) : value === expected
  );
}

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node =>
      selector.split(',').some(part => matchesSelectorPart(node, part))
    ),
    elementFromPoint(x, y) {
      return nodes.find(node => {
        const b = node.getBoundingClientRect();
        return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

test('workspace settings probed controls resolve only in scope', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
  [
    "Open Settings > General",
    "sidebar-item-link-_aware_workspace-settings_general",
    "/aware/home",
    "/aware/workspace-settings/general"
  ],
  [
    "Open Date Format",
    "workspace-settings-general-date-format-select",
    "/aware/workspace-settings/general",
    "/aware/home"
  ],
  [
    "Open Report Subscriptions start time",
    "report-subscription-start-time-select",
    "/aware/reports-and-analytics/report-subscriptions",
    "/aware/home"
  ],
  [
    "Open Settings > Security Policies > Security Roles",
    "workspace-settings-security-policies-security-roles-link",
    "/aware/workspace-settings/security-policies",
    "/aware/workspace-settings/security-roles"
  ],
  [
    "Open Settings > Access Control",
    "workspace-settings-security-policies-access-control-link",
    "/aware/workspace-settings/security-policies",
    "/aware/workspace-settings/project-management"
  ],
  [
    "Open Settings > Data Retention > Files",
    "workspace-settings-security-policies-data-retention-link",
    "/aware/workspace-settings/security-policies",
    "/aware/workspace-settings/data-retention"
  ],
  [
    "Open History report",
    "sidebar-item-link-_aware_reports-and-analytics_history-in-report",
    "/aware/home",
    "/aware/reports-and-analytics/history-in-report"
  ],
  [
    "Open Settings > 3rd Party Integrations",
    "sidebar-item-link-_aware_workspace-settings_3rd-party-integrations",
    "/aware/home",
    "/aware/workspace-settings/3rd-party-integrations"
  ],
  [
    "Open Settings > Templates",
    "sidebar-item-link-_aware_workspace-settings_templates",
    "/aware/home",
    "/aware/workspace-settings/templates"
  ],
  [
    "Open Device Forwards tab",
    "workspace-settings-templates-device-forward-link",
    "/aware/workspace-settings/templates",
    "/aware/workspace-settings/templates/device-forwarding"
  ],
  [
    "Open Home Screen",
    "workspace-settings-templates-home-screen-link",
    "/aware/workspace-settings/templates",
    "/aware/workspace-settings/templates/home-screen"
  ]
];
  for (const [text, id, path, destination] of cases) {
    const step = forStep({ id: 'WORKSPACE-SETTINGS-AUTO-002', steps: [text] }, 0);
    assert.ok(step, text);
    const target = control(id, '', 120);
    assert.equal(resolve(page([target]), step, null, path, 500, 500)?.left, 120, text);
    assert.equal(resolve(page([]), step, null, path, 500, 500), undefined, text);
    assert.equal(resolve(page([target]), step, null, destination, 500, 500), undefined, text);
    assert.equal(resolve(page([control(id, '', 120, { visible: false })]), step, null, path, 500, 500), undefined, text);
  }
});

test('other workbook steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  const cases = [
  [
    "WORKSPACE-SETTINGS-AUTO-001",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-001",
    "Expand Date & Time"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-002",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-003",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-003",
    "Select 24-hour and YYYY-MM-DD"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-003",
    "Change the time zone"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-004",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-004",
    "Set DD-MM-YYYY"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-004",
    "Open Collects map popup and detail, Project Action Alerts, Controller, Project Files Recent, Map Elements thumbnails, Projects list and Create Project, Audit Logs, Manage lists, date pickers"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-005",
    "Open Alerts, Common Stops, Events, History, LBS, Live Links, Logs, Stops, RF Survey reports"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-005",
    "Export CSV/Excel"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-005",
    "Repeat from a Project"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-006",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-006",
    "Set 24-hour"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-006",
    "Open Alert details Recent Stops, FEMA IPAWS, Broadcast Events sent date and schedule step, KML Network Link expiry, Warrant dates, Interactive Dashboard custom range"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-007",
    "Open History, Stops, Common Stops, LBS, Alerts, Events, Logs filters"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-008",
    "Type 13 or 00 into a 12-hour time field"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-009",
    "Export History CSV/Excel/KML and Stops KML"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-010",
    "Trigger a rule to the approved email"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-011",
    "Open Account > Preferences > Date & Time"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-011",
    "Check toolbar clock, Info/Action Alert lists and details, Project alerts"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-012",
    "Open a rule > Step 3 > Advanced"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-012",
    "Use the [ ] picker in Title, Subtitle, Message, Additional Info"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-012",
    "Trigger the rule"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-013",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-013",
    "Create or edit AI_QA_TEST_ROLE custom role"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-014",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-014",
    "Create or edit AI_QA_TEST_ROLE custom role"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-014",
    "Select Custom"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-015",
    "Sign in as the test user"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-015",
    "Try menus, direct URLs, breadcrumbs, Ctrl + A, Favorites"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-016",
    "Sign in as the test user"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-017",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-017",
    "Create or edit AI_QA_TEST_ROLE custom role"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-017",
    "Set Devices > Command = SOS Cancellation Only"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-017",
    "Resolve an SOS alert as that user"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-018",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-018",
    "Create or edit AI_QA_TEST_ROLE custom role"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-018",
    "Check Member Edit, Create, Delete separately"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-018",
    "Sign in as the test user"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-019",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-019",
    "Create or edit AI_QA_TEST_ROLE custom role"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-019",
    "Check Create Subsites (or Create Projects) only"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-019",
    "Save and reload"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-020",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-020",
    "Create or edit AI_QA_TEST_ROLE custom role"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-020",
    "Set Devices/Actions Custom with Move"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-020",
    "Sign in as the test user"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-020",
    "Move a device"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-021",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-021",
    "Create or edit AI_QA_TEST_ROLE custom role"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-021",
    "Check Users/Create"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-021",
    "Sign in as the test user"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-023",
    "Open Access Control > Customize Bookmarks"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-023",
    "Rename and save"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-024",
    "Choose Custom Timeframe"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-025",
    "Open Manage > Devices > [Device] > Files and Project > Files"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-026",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-026",
    "Open API Requests"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-029",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-030",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-030",
    "New Device Forward Template"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-030",
    "Fill Info and Detail"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-030",
    "Save"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-030",
    "Copy it"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-030",
    "Edit the copy"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-031",
    "Open Manage > Devices > select device > Device Forward"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-032",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-032",
    "New Home Screen Template"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-033",
    "Toggle Stretch to Fill"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-033",
    "Add SOS widget"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-034",
    "Add a Single Centered section"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-034",
    "Try to add another section"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-035",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-035",
    "Delete the template"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-036",
    "Sign in as Workspace Admin Test"
  ],
  [
    "WORKSPACE-SETTINGS-AUTO-036",
    "Device Configs > New > Emitter (then Receiver)"
  ]
];
  for (const [id, text] of cases) assert.equal(forStep({ id, steps: [text] }, 0), undefined, id + ': ' + text);
});
