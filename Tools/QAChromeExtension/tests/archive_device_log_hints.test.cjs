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

test('archive device log controls resolve only in their observed scopes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['011', 'Open Filter', control(null, '1 filter applied', 120), '/aware/devices/device/42/log', '/aware/devices/device/42/overview'],
    ['039', 'Open the device Log', control('device-overview-tab-link', 'Log', 120), '/aware/devices/device/42/overview', '/aware/devices/device/42/log'],
    ['038', 'Open Record Management', control('sidebar-item-link-_aware_reports-and-analytics_record-management', 'Record Management', 120), '/aware/home', '/aware/reports-and-analytics/record-management']
  ];
  for (const [id, text, target, route, other] of cases) {
    const step = forStep({ id: 'ARCHIVE-DEVICE-LOG-AUTO-' + id, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page([target]), step, null, route, 500, 500)?.left, 120, text);
    assert.equal(resolve(page([]), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page([target]), step, null, other, 500, 500), undefined, text);
    assert.equal(resolve(page([target]), step, null, '/login', 500, 500), undefined, text);
  }
  const filter = forStep({ id: 'ARCHIVE-DEVICE-LOG-AUTO-011', steps: ['Open Filter'] }, 0);
  assert.equal(resolve(page([control(null, 'Filter', 120)]), filter, null, '/aware/devices/device/42/log', 500, 500), undefined);
  const log = forStep({ id: 'ARCHIVE-DEVICE-LOG-AUTO-039', steps: ['Open the device Log'] }, 0);
  assert.equal(resolve(page([control('device-overview-tab-link', 'Overview', 120)]), log, null, '/aware/devices/device/42/overview', 500, 500), undefined);
});

test('unreachable, compound, mutating and judging archive steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['001', 'Open Settings > Security Policies > Security Roles'],
    ['001', 'Open the custom role AI_QA_TEST_ROLE_Archive'],
    ['002', 'Open each predefined role'],
    ['005', 'Reopen'],
    ['009', 'Open Manage > Devices > Smartphone Test > Log'],
    ['018', 'Open its Quick Actions > Archive'],
    ['020', 'Open Quick Actions on each'],
    ['036', 'Open Reports > Logs for Smartphone Test'],
    ['037', 'Open Reports > Audit Logs > Record Management'],
    ['040', 'Open the device log on mobile'],
    ['012', 'Select Active, then Archived'],
    ['017', 'Hover the checkboxes'],
    ['025', 'Archive selected records']
  ]) assert.equal(forStep({ id: 'ARCHIVE-DEVICE-LOG-AUTO-' + id, steps: [text] }, 0), undefined, text);
});
