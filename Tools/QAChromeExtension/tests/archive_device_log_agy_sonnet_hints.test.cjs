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

test('archive navigation hints resolve only at the probed control and route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['ARCHIVE-DEVICE-LOG-AUTO-039', 'Open the device Log', 'device-overview-tab-link', '/aware/devices/device/987/overview', '/aware/devices/device/987/log'],
    ['ARCHIVE-DEVICE-LOG-AUTO-038', 'Open Record Management', 'sidebar-item-link-_aware_reports-and-analytics_record-management', '/aware/home', '/aware/reports-and-analytics/record-management']
  ];
  for (const [id, text, testId, from, destination] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    const target = control(testId, text === 'Open the device Log' ? 'Log' : '', 120);
    assert.equal(resolve(page([target]), step, null, from, 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, from, 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, destination, 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/login', 500, 500), undefined);
  }
});

test('unreachable and multi-control steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['ARCHIVE-DEVICE-LOG-AUTO-001', 'Open Settings > Security Policies > Security Roles'],
    ['ARCHIVE-DEVICE-LOG-AUTO-037', 'Open Reports > Audit Logs > Record Management'],
    ['ARCHIVE-DEVICE-LOG-AUTO-001', 'Open the custom role AI_QA_TEST_ROLE_Archive'],
    ['ARCHIVE-DEVICE-LOG-AUTO-002', 'Open each predefined role'],
    ['ARCHIVE-DEVICE-LOG-AUTO-005', 'Reopen'],
    ['ARCHIVE-DEVICE-LOG-AUTO-020', 'Open Quick Actions on each'],
    ['ARCHIVE-DEVICE-LOG-AUTO-040', 'Open the device log on mobile'],
    ['ARCHIVE-DEVICE-LOG-AUTO-005', 'Save'],
    ['ARCHIVE-DEVICE-LOG-AUTO-017', 'Hover the checkboxes'],
    ['ARCHIVE-DEVICE-LOG-AUTO-012', 'Select Active, then Archived']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
