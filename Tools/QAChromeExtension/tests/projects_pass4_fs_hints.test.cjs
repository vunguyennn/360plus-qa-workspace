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

function node(selector, options = {}) {
  const { visible = true, left = 100, top = 100 } = options;
  return {
    innerText: '',
    getAttribute: () => null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible
      ? { left, top, right: left + 40, bottom: top + 30 }
      : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; },
    selector
  };
}

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(n => n.selector === selector),
    elementFromPoint: () => nodes[0],
    getElementById: () => null
  };
}

test('pass 4 fs: workspace settings navigation and panel hints resolve in scope and hide when absent or at destination', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    [
      'PROJECTS-TABS-AUTO-009',
      'Open Workspace Settings > General',
      [
        ['a[data-testid="sidebar-item-link-_aware_workspace-settings_general"]', '/aware/workspace-settings/templates'],
        ['div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', '/aware/home']
      ],
      '/aware/workspace-settings/general'
    ],
    [
      'PROJECTS-TABS-AUTO-010',
      'Open Settings > General > Date & Time',
      [
        ['mat-expansion-panel[data-testid="workspace-settings-general-date-time-panel"] mat-expansion-panel-header', '/aware/workspace-settings/general'],
        ['a[data-testid="sidebar-item-link-_aware_workspace-settings_general"]', '/aware/workspace-settings/templates'],
        ['div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', '/aware/home']
      ],
      null
    ],
    [
      'PROJECTS-TABS-AUTO-023',
      'Open Workspace Settings > Templates > File Templates',
      [
        ['a[data-testid="workspace-settings-templates-file-templates-link"]', '/aware/workspace-settings/templates'],
        ['a[data-testid="sidebar-item-link-_aware_workspace-settings_templates"]', '/aware/workspace-settings/general'],
        ['div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', '/aware/home']
      ],
      '/aware/workspace-settings/templates/file-templates'
    ],
    [
      'PROJECTS-TABS-AUTO-027',
      'Open Settings > Templates',
      [
        ['a[data-testid="sidebar-item-link-_aware_workspace-settings_templates"]', '/aware/workspace-settings/general'],
        ['div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', '/aware/home']
      ],
      '/aware/workspace-settings/templates'
    ],
    [
      'PROJECTS-TABS-AUTO-040',
      'Open Workspace Settings > Tags > File Tags',
      [
        ['a[data-testid="workspace-settings-tags-file-tags-link"]', '/aware/workspace-settings/tags'],
        ['a[data-testid="sidebar-item-link-_aware_workspace-settings_tags"]', '/aware/workspace-settings/general'],
        ['div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', '/aware/home']
      ],
      '/aware/workspace-settings/file-tags'
    ],
    [
      'PROJECTS-TABS-AUTO-060',
      'Open Settings > Access Control > Customize Targets',
      [
        ['mat-expansion-panel[data-testid="workspace-settings-project-management-targets-panel"]', '/aware/workspace-settings/project-management'],
        ['a[data-testid="workspace-settings-security-policies-access-control-link"]', '/aware/workspace-settings/security-policies'],
        ['a[data-testid="sidebar-item-link-_aware_workspace-settings_security-policies"]', '/aware/workspace-settings/general'],
        ['div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', '/aware/home']
      ],
      null
    ],
    [
      'PROJECTS-TABS-AUTO-061',
      'Open Settings > Forms > Target Details',
      [
        ['mat-expansion-panel[data-testid="workspace-settings-customize-forms-target-panel"]', '/aware/workspace-settings/customize-forms'],
        ['a[data-testid="workspace-settings-customize-forms-link"]', '/aware/workspace-settings/customize'],
        ['a[data-testid="sidebar-item-link-_aware_workspace-settings_customize"]', '/aware/workspace-settings/general'],
        ['div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', '/aware/home']
      ],
      null
    ]
  ];

  for (const [id, text, stages, destination] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text}`);
    for (const [selector, route] of stages) {
      const target = node(selector);
      assert.equal(resolve(page([target]), step, null, route, 1536, 730)?.left, 100, `${text} on ${route}`);
      assert.equal(resolve(page([]), step, null, route, 1536, 730), undefined, `${text} absent on ${route}`);
      assert.equal(resolve(page([target]), step, null, '/login', 1536, 730), undefined, `${text} outside /aware`);
    }
    if (destination) {
      const allNodes = stages.map(([selector]) => node(selector));
      assert.equal(resolve(page(allNodes), step, null, destination, 1536, 730), undefined, `${text} at ${destination}`);
    }
    // Gated to PROJECTS-TABS-AUTO- only.
    assert.equal(forStep({ id: 'OTHER-WORKBOOK-001', steps: [text] }, 0), undefined, `${text} ungated`);
  }
});

test('pass 4 fs: unreachable, record-specific, compound and manual steps stay without hints', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['PROJECTS-TABS-AUTO-019', 'Open Manage > Devices > DEV_2 > Device Details'],
    ['PROJECTS-TABS-AUTO-028', 'Open Spaces > Projects > AI_QA_TEST project > Files'],
    ['PROJECTS-TABS-AUTO-036', 'Reopen instance'],
    ['PROJECTS-TABS-AUTO-037', 'Open an instance'],
    ['PROJECTS-TABS-AUTO-052', 'Open Proximity Radius'],
    ['PROJECTS-TABS-AUTO-056', 'Open Replicate Rule'],
    ['PROJECTS-TABS-AUTO-057', 'Open the new rule'],
    ['PROJECTS-TABS-AUTO-063', 'Open each dropdown'],
    ['PROJECTS-TABS-AUTO-068', 'Click a list thumbnail and a dialog thumbnail']
  ]) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text}`);
  }
});
