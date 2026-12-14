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

test('populated team controls resolve only on the Devices route when present', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['TEAM-DETAILS-AUTO-583', 'Open the Unshare dialog.', 'aware-device-list-un-share-device-or-map-button'],
    ['TEAM-DETAILS-AUTO-586', 'Open Unshare.', 'aware-device-list-un-share-device-or-map-button'],
    ['TEAM-DETAILS-AUTO-601', 'Open the Delivery Method dropdown.', 'delivery-method-select'],
    ['TEAM-DETAILS-AUTO-634', 'Open Maintain Connection.', 'forward-maintain-connection-select'],
    ['TEAM-DETAILS-AUTO-636', 'Open Encryption.', 'forward-encryption-select']
  ];
  for (const [id, text, testId] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    const target = control(testId, '', 120);
    assert.equal(resolve(page([target]), step, null, '/aware/teams/team/98765/devices', 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, '/aware/teams/team/98765/devices', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/teams/team/98765/projects', 500, 500), undefined);
    assert.equal(resolve(page([control(testId, '', 120, { visible: false })]), step, null, '/aware/teams/team/98765/devices', 500, 500), undefined);
  }
});

test('ambiguous, unprobed, compound and manual steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of ['Open the Team named Team Test.', 'Open row Quick Actions.', 'Navigate to Spaces and open Team Test.', 'Click Cameras and then Trackers.', 'Open the dialog.', 'Open Quick Actions for the relevant device.', 'Observe the Delivery Method field.']) {
    assert.equal(forStep({ id: 'TEAM-DETAILS-AUTO-601', steps: [text] }, 0), undefined, text);
  }
});
