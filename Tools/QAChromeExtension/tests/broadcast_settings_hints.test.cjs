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


test('broadcast settings probed controls resolve only on their measured route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['004', 'Open Settings', 'sidebar-item-dropdown-_aware_workspace-settings', '/aware/workspace-settings/security-policies'],
    ['195', 'Open Alert Center', 'sidebar-item-dropdown-alertCenter', '/aware/alerts-center/action-alerts'],
    ['008', 'Click New Broadcast Template (+)', 'broadcast-list-new-button', '/aware/workspace-settings/templates/broadcasts'],
    ['051', 'Open New Broadcast Template', 'broadcast-list-new-button', '/aware/workspace-settings/templates/broadcasts'],
    ['020', 'Open Filter', 'main-layout-filter-button', '/aware/workspace-settings/templates/broadcasts'],
    ['032', 'Open Show/Hide Columns', 'menu-columns-open-button', '/aware/workspace-settings/templates/broadcasts'],
    ['027', 'Click the row (not the checkbox)', 'broadcast-list-row', '/aware/workspace-settings/templates/broadcasts'],
    ['031', 'Open the row Quick Actions menu', 'broadcast-list-quick-actions-button', '/aware/workspace-settings/templates/broadcasts'],
    ['038', 'Open the row Quick Actions', 'broadcast-list-quick-actions-button', '/aware/workspace-settings/templates/broadcasts'],
    ['040', 'Click New Broadcast Event (+)', 'broadcast-list-new-button', '/aware/alerts-center/broadcast-events/list']
  ];
  for (const [id, text, testId, route] of cases) {
    const step = forStep({ id: `BROADCAST-SETTINGS-AUTO-${id}`, steps: [text] }, 0);
    assert.ok(step, text);
    const target = control(testId, '', 120, { top: 80 });
    assert.equal(resolve(page([target]), step, null, route, 500, 500)?.left, 120, text);
    assert.equal(resolve(page([]), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined, text);
    assert.equal(resolve(page([control(testId, '', 120, { visible: false })]), step, null, route, 500, 500), undefined, text);
  }
});

test('compound, state-dependent, unprobed and mutating steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['001', 'Open Settings > Templates'],
    ['005', 'Open Settings > Templates > Broadcasts'],
    ['052', 'Open Review'],
    ['172', 'Open Filter'],
    ['027', 'Click the Name header twice'],
    ['039', 'Open New Broadcast Event'],
    ['038', 'Delete'],
    ['008', 'Walk through every step without saving']
  ]) assert.equal(forStep({ id: `BROADCAST-SETTINGS-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
