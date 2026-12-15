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

test('team name hint resolves only the requested visible team on the list route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'TEAM-DETAILS-AUTO-001', steps: ['Open the Team named Team Test.'] }, 0);
  assert.ok(step);
  const target = control('teams-list-name-cell', 'Team Test', 120);
  const other = control('teams-list-name-cell', '00 Bi Team', 60);
  assert.equal(resolve(page([other, target]), step, null, '/aware/manage/teams', 500, 500)?.left, 120);
  assert.equal(resolve(page([other]), step, null, '/aware/manage/teams', 500, 500), undefined);
  assert.equal(resolve(page([]), step, null, '/aware/manage/teams', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/teams/team/998/overview', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-001', steps: ['Open the Team named Team Test.'] }, 0), undefined);
});

test('an exact Team Test duplicate suppresses the arrow and click advancement even when hidden', () => {
  const { forStep, resolve, stepAfterClick } = loadGuidedSteps();
  const item = { id: 'TEAM-DETAILS-AUTO-001', steps: ['Open the Team named Team Test.', 'Verify the Overview.'] };
  const step = forStep(item, 0);
  const target = control('teams-list-name-cell', 'Team Test', 120);
  const nodes = [target, control('teams-list-name-cell', 'Team Test 2', 60)];
  const doc = page(nodes);
  const viewport = [null, '/aware/manage/teams', 500, 500];

  assert.equal(resolve(doc, step, ...viewport)?.left, 120);
  assert.equal(stepAfterClick(doc, item, 0, [target], ...viewport), 1);

  for (const [label, visible] of [['visible duplicate', true], ['hidden duplicate', false]]) {
    const duplicate = control('teams-list-name-cell', 'Team Test', 180, { visible });
    nodes.push(duplicate);
    assert.equal(resolve(doc, step, ...viewport), undefined, label);
    assert.equal(stepAfterClick(doc, item, 0, [target], ...viewport), undefined, label);
    if (visible) assert.equal(stepAfterClick(doc, item, 0, [duplicate], ...viewport), undefined, label);
    nodes.pop();
  }

  assert.equal(resolve(doc, step, ...viewport)?.left, 120);
  assert.equal(stepAfterClick(doc, item, 0, [target], ...viewport), 1);
});

test('compound, ambiguous, unreachable and judging steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of ['Navigate to Spaces and open Team Test.', 'Open row Quick Actions.',
    'Open Quick Actions for the data-driven device.', 'Open Smartphone Quick Actions.',
    'Open Projects.', 'Open Credentials.', 'Open the avatar dialog and click Close.',
    'Observe the field state, dialog, grid rows, counts, notification, and network request applicable to the scenario.']) {
    assert.equal(forStep({ id: 'TEAM-DETAILS-AUTO-001', steps: [text] }, 0), undefined, text);
  }
});
