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


const cases = [
  [
    "Click \"Settings\" in the application navigation.",
    "[data-testid=\"sidebar-item-dropdown-_aware_workspace-settings\"]",
    "/aware/manage/projects"
  ],
  [
    "Click \"General\" in the Settings menu.",
    "[data-testid=\"sidebar-item-link-_aware_workspace-settings_general\"]",
    "/aware/manage/projects"
  ],
  [
    "Click the \"Encryption Key\" panel header (\"Manage encryption key for Device Forward\") to expand it.",
    "[data-testid=\"workspace-settings-general-encryption-key-panel\"]",
    "/aware/workspace-settings/general"
  ],
  [
    "Click the \"Media Player\" panel header.",
    "[data-testid=\"workspace-settings-general-media-player-panel\"]",
    "/aware/workspace-settings/general"
  ],
  [
    "Click the \"Encryption Key\" panel header.",
    "[data-testid=\"workspace-settings-general-encryption-key-panel\"]",
    "/aware/workspace-settings/general"
  ],
  [
    "Click \"Customize\" in the Settings menu.",
    "[data-testid=\"sidebar-item-link-_aware_workspace-settings_customize\"]",
    "/aware/manage/projects"
  ],
  [
    "Click \"Templates\" in the Settings menu.",
    "[data-testid=\"sidebar-item-link-_aware_workspace-settings_templates\"]",
    "/aware/manage/projects"
  ],
  [
    "Click \"Device Forward\" (\"Manage templates for device forward\").",
    "[data-testid=\"workspace-settings-templates-device-forward-link\"]",
    "/aware/workspace-settings/templates"
  ],
  [
    "Click the \"+\" (New Device Forward Template) button.",
    "button[aria-label=\"New Config Template\"]",
    "/aware/workspace-settings/templates/device-forwarding"
  ],
  [
    "Click \"Manage\" in the application navigation.",
    "[data-testid=\"sidebar-item-dropdown-manage\"]",
    "/aware/manage/projects"
  ],
  [
    "Click \"Cancel\" in the template dialog.",
    "[data-testid=\"workspace-settings-device-forwarding-dialog-details-cancel-button\"]",
    "/aware/workspace-settings/templates/device-forwarding"
  ]
];

test('Encryption Key probed controls resolve when present and hide when absent or outside scope', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [text, selector, route] of cases) {
    const step = forStep({ id: 'TC-ENCKEY-045', steps: [text] }, 0);
    assert.ok(step, text);
    const id = selector.match(/data-testid="([^"]+)"/)?.[1] ?? null;
    const target = control(id, '', 120, { aria: selector.includes('New Config Template') ? 'New Config Template' : null });
    assert.equal(resolve(page([target]), step, null, route, 500, 500)?.left, 120, text);
    assert.equal(resolve(page([]), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page([target]), step, null, '/login', 500, 500), undefined, text);
    const destinations = { 'Click "General" in the Settings menu.': '/aware/workspace-settings/general', 'Click "Customize" in the Settings menu.': '/aware/workspace-settings/customize', 'Click "Templates" in the Settings menu.': '/aware/workspace-settings/templates', 'Click "Device Forward" ("Manage templates for device forward").': '/aware/workspace-settings/templates/device-forwarding' };
    if (destinations[text]) assert.equal(resolve(page([target]), step, null, destinations[text], 500, 500), undefined, text);
  }
});
test('unreachable and manual Encryption Key actions stay without hints', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of ['Open the keyless test workspace in the browser.', 'Select all text in "AES256 Encryption Key *" and delete it.', 'Select "Remote Server" in "Delivery Method".', 'Click the "+" (New Device) button and click "Tracker / LBS".', 'Click the "Encryption" column header three times, looking at the list after each click.', 'Select "AES256 Custom" and look at the fields.'])
    assert.equal(forStep({ id: 'TC-ENCKEY-001', steps: [text] }, 0), undefined, text);
});


test('Encryption Key header geometry remains distinct from the expanded panel wrapper', () => {
  const { resolve, stepAfterClick } = loadGuidedSteps();
  const path = '/aware/workspace-settings/general';
  const panelId = 'workspace-settings-general-encryption-key-panel';
  const wrapperSelector = `[data-testid="${panelId}"]`;
  const headerSelector = wrapperSelector + ' > mat-expansion-panel-header';
  const headerBounds = { left: 344, top: 414, right: 1674, bottom: 483 };
  const expandedBounds = { ...headerBounds, bottom: 607 };
  const expandInstruction = 'Click the "Encryption Key" panel header ("Manage encryption key for Device Forward") to expand it.';
  const clickInstruction = 'Click the "Encryption Key" panel header.';
  const item = { id: 'TC-ENCKEY-045', steps: [clickInstruction, 'Verify the panel.'] };
  const expandItem = { ...item, steps: [expandInstruction, 'Verify the panel.'] };
  let expanded = false;

  const header = {
    ...control(null),
    getAttribute: name => name === 'aria-expanded' ? String(expanded) : null,
    getBoundingClientRect: () => headerBounds
  };
  const panelBody = {};
  const panel = {
    ...control(panelId),
    matches: selector => selector === 'mat-expansion-panel',
    querySelector: selector => selector === 'mat-expansion-panel-header' ? header : null,
    getBoundingClientRect: () => expanded ? expandedBounds : headerBounds,
    contains: hit => hit === header || hit === panelBody
  };
  const doc = {
    querySelectorAll(selector) {
      if (selector === wrapperSelector) return [panel];
      if (selector === headerSelector) return [header];
      if (selector === headerSelector + '[aria-expanded="false"]' && !expanded) return [header];
      return [];
    },
    elementFromPoint: (_x, y) => y < headerBounds.bottom ? header : panelBody
  };
  const viewport = [null, path, 1707, 748];
  const directHeader = { path, visibleOnly: true, targets: [{ selector: headerSelector }] };
  const collapsedHeader = {
    ...directHeader, targets: [{ selector: headerSelector + '[aria-expanded="false"]' }]
  };

  for (const isExpanded of [false, true]) {
    expanded = isExpanded;
    assert.deepEqual({ ...resolve(doc, directHeader, ...viewport) }, { ...headerBounds, popover: null });
    assert.equal(resolve(doc, directHeader, ...viewport, true), header);
    assert.equal(stepAfterClick(doc, item, 0, [header, panel], ...viewport), 1);
    assert.equal(stepAfterClick(doc, item, 0, [panelBody, panel], ...viewport), undefined);
    assert.equal(Boolean(resolve(doc, collapsedHeader, ...viewport)), !expanded);
  }

  expanded = false;
  assert.equal(stepAfterClick(doc, expandItem, 0, [header, panel], ...viewport), 1);
  assert.equal(resolve(doc, directHeader, null, '/aware/manage/devices', 1707, 748), undefined);
});
