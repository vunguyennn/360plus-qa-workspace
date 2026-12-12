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

test('device name hints resolve only the named device on the list route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const text of ['Click the device "Vu CP02 S25" in the Devices list.', 'Click the device "Vu CP02 S25".']) {
    const step = forStep({ id: 'TC-DLA-010', steps: [text] }, 0);
    assert.ok(step);
    const target = control('aware-device-list-cell-device-name', 'Vu CP02 S25', 120);
    const other = control('aware-device-list-cell-device-name', 'Another device', 180);
    assert.equal(resolve(page([other, target]), step, null, '/aware/manage/devices', 500, 500)?.left, 120);
    assert.equal(resolve(page([other]), step, null, '/aware/manage/devices', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/devices/device/123/overview', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([target, control('aware-device-list-cell-device-name', 'Vu CP02 S25', 200)]), step, null, '/aware/manage/devices', 500, 500), undefined);
  }
});

test('unreachable and compound device steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Click the device "Vu CP00 iPhone 16 Pro".',
    'Click the row action button (more_vert) on the first row.',
    'Click the filter button, then click the "Archived" chip in the Status group.',
    'Click the calendar icon of the Date Range field, then click the day 2026/11/04 as start date and click it again as end date.',
    'Open both files and find the first data row.'
  ]) assert.equal(forStep({ id: 'TC-DLA-010', steps: [text] }, 0), undefined, text);
});
