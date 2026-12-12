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

test('recipient list hints resolve only for present controls on their scoped routes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['Click "Settings" in the application navigation.', 'sidebar-item-dropdown-_aware_workspace-settings', '/aware/home', '/login'],
    ['Click the "Recipient Lists" card.', 'workspace-settings-customize-customize-recipient-lists-link', '/aware/workspace-settings/customize', '/aware/workspace-settings/customize-recipient-lists'],
    ['Click "+" (New Recipient List) at the top right of the list.', 'recipient-list-new-button', '/aware/workspace-settings/customize-recipient-lists', '/aware/home'],
    ['Click the "Description" field.', 'workspace-settings-export-templates-dialog-description-textarea', '/aware/workspace-settings/customize-recipient-lists', '/aware/home']
  ];
  for (const [instruction, id, route, other] of cases) {
    const hint = forStep({ id: 'TC-RECIP-001', steps: [instruction] }, 0);
    assert.ok(hint, instruction);
    const target = control(id, '', 120);
    assert.equal(resolve(page([target]), hint, null, route, 500, 500)?.left, 120, instruction);
    assert.equal(resolve(page([]), hint, null, route, 500, 500), undefined, instruction);
    assert.equal(resolve(page([target]), hint, null, other, 500, 500), undefined, instruction);
    assert.equal(resolve(page([control(id, '', 120, { visible: false })]), hint, null, route, 500, 500), undefined, instruction);
  }
  const hint = forStep({ id: 'TC-RECIP-007', steps: ['Click the "Items per page" selector at the bottom of the grid.'] }, 0);
  const target = control('', '', 120);
  const paginator = { ...page([target]), querySelectorAll: selector => selector === 'mat-paginator mat-select' ? [target] : [] };
  assert.equal(resolve(paginator, hint, null, '/aware/workspace-settings/customize-recipient-lists', 500, 500)?.left, 120);
  assert.equal(resolve(page([]), hint, null, '/aware/workspace-settings/customize-recipient-lists', 500, 500), undefined);
  assert.equal(resolve(paginator, hint, null, '/aware/home', 500, 500), undefined);
});

test('unprobed, compound, typing, state-dependent and judging recipient list steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const instruction of [
    'Click the "Quick Actions" (...) button of the row "Vu List".',
    'Click "Smartphone" and select "A50 Plus (FB)".',
    'Click "Cancel" in the dialog.',
    'Click "Alert Center" in the application navigation.',
    'Type "vu list" into "Search by name".',
    'Click the "Description" field so the Name field loses focus.',
    'Click the "More Actions" menu button and click "Favorite".'
  ]) assert.equal(forStep({ id: 'TC-RECIP-001', steps: [instruction] }, 0), undefined, instruction);
  assert.equal(forStep({ id: 'OTHER-001', steps: ['Click the "Recipient Lists" card.'] }, 0), undefined);
});
