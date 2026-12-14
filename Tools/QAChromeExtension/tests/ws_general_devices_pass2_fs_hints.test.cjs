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

test('Devices panel and New Device controls resolve only on probed routes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['Click "Devices" to expand the panel.', 'workspace-settings-general-devices-panel', ['/aware/workspace-settings/general'], '/aware/workspace-settings/customize'],
    ['Open the "New Device" menu.', 'aware-device-list-create-device-menu-button', ['/aware/manage/devices', '/aware/sites/site/42/devices', '/aware/teams/team/43/devices', '/aware/subsites/subsite/44/devices', '/aware/projects/project/45/devices'], '/aware/devices/device/42/overview']
  ];
  for (const [text, id, paths, destination] of cases) {
    const step = forStep({ id: 'TC-DEVSET-002', steps: [text] }, 0);
    assert.ok(step);
    const target = control(id, '', 120);
    for (const path of paths) {
      assert.equal(resolve(page([target]), step, null, path, 500, 500)?.left, 120);
      assert.equal(resolve(page([]), step, null, path, 500, 500), undefined);
      assert.equal(resolve(page([control(id, '', 120, { visible: false })]), step, null, path, 500, 500), undefined);
    }
    assert.equal(resolve(page([target]), step, null, destination, 500, 500), undefined);
    assert.equal(forStep({ id: 'UNRELATED', steps: [text] }, 0), undefined);
  }
});

test('unprobed, compound, state-dependent and mutating steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Click "Settings" in the application navigation.',
    'Click "Manage" in the application navigation.',
    'Click "Settings", click "General", and expand "Devices".',
    'Click "Next" to open "Access".',
    'Select "Aventech" in "Model".',
    'Open the "..." menu in the "Access" card.',
    'Click "Overview" and expand "Device Details".',
    'Click "Allow device move without archiving" to switch it Off.'
  ]) assert.equal(forStep({ id: 'TC-DEVSET-002', steps: [text] }, 0), undefined, text);
});
