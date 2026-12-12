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

test('Push-to-Talk Chat hint resolves the probed control on the Projects list', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const id of ['PTT-AUTO-019', 'PTT-AUTO-020']) {
    const step = forStep({ id, steps: ['Open Chat'] }, 0);
    assert.ok(step);
    const target = control('primary-toolbar-chat-button', '', 120);
    assert.equal(resolve(page([target]), step, null, '/aware/manage/projects', 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, '/aware/manage/projects', 500, 500), undefined);
    assert.equal(resolve(page([control('primary-toolbar-chat-button', '', 120, { visible: false })]), step, null, '/aware/manage/projects', 500, 500), undefined);
    // Chat opens a panel on the same route, not a destination route.
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined);
  }
});

test('compound, unreachable and manual Push-to-Talk instructions have no hint', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['PTT-AUTO-002', 'Open Workspace Settings > 3rd Party Integrations > Push-to-Talk'],
    ['PTT-AUTO-005', 'Open Workspace Settings > 3rd Party Integrations > Push-to-Talk > Channels'],
    ['PTT-AUTO-007', 'Open Channels'],
    ['PTT-AUTO-008', 'Open quick actions on each'],
    ['PTT-AUTO-010', 'Open Reports > Audit Logs'],
    ['PTT-AUTO-011', 'Open Workspace Settings > 3rd Party Integrations > Push-to-Talk > Users'],
    ['PTT-AUTO-021', 'Open the channel'],
    ['PTT-AUTO-022', 'Open Channel Details'],
    ['PTT-AUTO-003', 'Choose Zello'],
    ['PTT-AUTO-003', 'Test and Save'],
    ['PTT-AUTO-020', 'Hover time'],
    ['PTT-AUTO-020', 'Mute, Mark read/unread, Pin, Hide']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
