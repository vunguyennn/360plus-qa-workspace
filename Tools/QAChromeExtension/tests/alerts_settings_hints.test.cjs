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

test('ALSET probed controls resolve only in their route scopes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['Click "Settings" in the application navigation.', 'sidebar-item-dropdown-_aware_workspace-settings', '/aware/home', '/login'],
    ['Click "Alert Center" in the application navigation.', 'sidebar-item-dropdown-alertCenter', '/aware/home', '/login'],
    ['Click "Home" in the application navigation.', 'sidebar-item-link-_aware_home', '/aware/workspace-settings/general', '/aware/home'],
    ['Click the "Alerts" expansion panel.', 'workspace-settings-general-alerts-panel', '/aware/workspace-settings/general', '/aware/home'],
    ['Open the "Alerts" panel.', 'workspace-settings-general-alerts-panel', '/aware/workspace-settings/general', '/aware/home'],
    ['Open the "Alerts" panel again.', 'workspace-settings-general-alerts-panel', '/aware/workspace-settings/general', '/aware/home'],
    ['Click the "Date & Time" expansion panel.', 'workspace-settings-general-date-time-panel', '/aware/workspace-settings/general', '/aware/home']
  ];
  for (const [text, id, route, other] of cases) {
    const hint = forStep({ id: 'TC-ALSET-002', steps: [text] }, 0);
    assert.ok(hint, text);
    const target = control(id, '', 120);
    assert.equal(resolve(page([target]), hint, null, route, 500, 500)?.left, 120, text);
    assert.equal(resolve(page([]), hint, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page([target]), hint, null, other, 500, 500), undefined, text);
    assert.equal(resolve(page([control(id, '', 120, { visible: false })]), hint, null, route, 500, 500), undefined, text);
  }
});

test('ALSET unreachable, compound, state-dependent and editing steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Click "Cancel" to discard the unsaved change.',
    'Open the "Action Alert" dropdown of the role.',
    'Click "Action Alerts" and press the "<" arrow of the Month range once (Nov 2026).',
    'Select the Status Label field and replace its value with exactly three spaces.',
    'Turn On "Add an additional status for action alerts".',
    'Inspect the panel header and subtitle.',
    'Click "Settings" in the application navigation, then "General".',
    "Click the \"Statut de l'examen\" status card."
  ]) assert.equal(forStep({ id: 'TC-ALSET-002', steps: [text] }, 0), undefined, text);
});
