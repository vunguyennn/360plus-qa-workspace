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

test('Manage Devices Config resolves only on Device Overview', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'MANAGE-DEVICES-AUTO-016', steps: ['Open device Config'] }, 0);
  assert.ok(step);
  const target = control('device-overview-tab-link', 'Config', 120);
  const overview = '/aware/devices/device/781/overview';
  assert.equal(resolve(page([target]), step, null, overview, 500, 500)?.left, 120);
  assert.equal(resolve(page([]), step, null, overview, 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/devices/device/781/config', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined);
});

test('Manage Devices leaves selection manual for cases that require an eligible device', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, instruction] of [
    ['MANAGE-DEVICES-AUTO-019', 'Open the device > Overview'],
    ['MANAGE-DEVICES-AUTO-029', 'Open the tracker']
  ]) {
    const steps = ['Sign in as Workspace Admin Test', 'Open Manage > Devices', instruction];
    assert.equal(forStep({ id, steps }, 2), undefined, id);
  }
});

test('unverified, compound and modifying steps remain without new hints', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['MANAGE-DEVICES-AUTO-007', 'Open the AI_QA_TEST smartphone (app 4.7 or later)'],
    ['MANAGE-DEVICES-AUTO-009', 'Open Device Label'],
    ['MANAGE-DEVICES-AUTO-024', 'Open the AI_QA_TEST tracker'],
    ['MANAGE-DEVICES-AUTO-032', 'Open Config > Schedule'],
    ['MANAGE-DEVICES-AUTO-035', 'Open Credentials'],
    ['MANAGE-DEVICES-AUTO-042', 'Open the device from B > Overview > Access card > More > Move Share'],
    ['MANAGE-DEVICES-AUTO-025', 'Send a supported command'],
    ['MANAGE-DEVICES-AUTO-015', 'Save'],
    ['MANAGE-DEVICES-AUTO-002', 'Hover Address, Accuracy, Battery, Project Number, App Name, Model/Type headers']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
