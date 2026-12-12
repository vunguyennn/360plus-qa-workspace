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

test('Open Manage > Users / Map Elements guide the link, else the Manage menu, and hide on the destination route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const manage = control('sidebar-item-dropdown-manage', 'Manage', 20);
  for (const [id, text, linkId, route] of [
    ['SHELL-UI-AUTO-028', 'Open Manage > Users', 'sidebar-item-link-_aware_manage_users', '/aware/manage/users'],
    ['SHELL-UI-AUTO-044', 'Open Manage > Map Elements', 'sidebar-item-link-_aware_manage_map-elements', '/aware/manage/map-elements']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    const link = control(linkId, 'x', 90);
    assert.equal(resolve(page([manage, link]), step, null, '/aware/home', 500, 500)?.left, 90);
    assert.equal(resolve(page([manage]), step, null, '/aware/home', 500, 500)?.left, 20);
    assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([manage, link]), step, null, route, 500, 500), undefined);
    assert.equal(resolve(page([manage, link]), step, null, route + '/', 500, 500), undefined);
    assert.equal(resolve(page([manage, link]), step, null, '/login', 500, 500), undefined);
  }
});

test('Open quick actions in SHELL-UI-AUTO-028 guides the first visible Users row only on /aware/manage/users', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'SHELL-UI-AUTO-028', steps: ['Open quick actions'] }, 0);
  assert.ok(step);
  const id = 'manage-user-list-actions-menu-menu-button';
  const above = control(id, '', 420, { top: -40 });
  const hidden = control(id, '', 420, { top: 50, visible: false });
  const first = control(id, '', 420, { top: 120 });
  const second = control(id, '', 420, { top: 180 });
  assert.equal(resolve(page([above, hidden, first, second]), step, null, '/aware/manage/users', 500, 500)?.top, 120);
  assert.equal(resolve(page([above, hidden]), step, null, '/aware/manage/users', 500, 500), undefined);
  assert.equal(resolve(page([]), step, null, '/aware/manage/users', 500, 500), undefined);
  assert.equal(resolve(page([first]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([first]), step, null, '/aware/manage/map-elements', 500, 500), undefined);
  // Same wording in another case is not guided.
  assert.equal(forStep({ id: 'SHELL-UI-AUTO-037', steps: ['Open quick actions'] }, 0), undefined);
});

test('NOT REACHABLE, compound, typing, destructive and judging shell pass 3 steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['SHELL-UI-AUTO-001', 'Open Workspace Settings > Documents > Resources'],
    ['SHELL-UI-AUTO-007', 'Open the Help menu > Resources'],
    ['SHELL-UI-AUTO-010', 'Open Help > Resources'],
    ['SHELL-UI-AUTO-008', 'Open it in a private window (signed out)'],
    ['SHELL-UI-AUTO-016', 'Open Main Menu > Favorites'],
    ['SHELL-UI-AUTO-021', 'Open again and click outside'],
    ['SHELL-UI-AUTO-036', 'Open the dashboard'],
    ['SHELL-UI-AUTO-038', 'Open the widget as each role'],
    ['SHELL-UI-AUTO-042', 'Open large lists and reports'],
    ['SHELL-UI-AUTO-046', 'Open an alert address'],
    ['SHELL-UI-AUTO-047', 'Open a live link and the live map'],
    ['SHELL-UI-AUTO-028', 'Select the user'],
    ['SHELL-UI-AUTO-044', 'Save'],
    ['SHELL-UI-AUTO-029', 'Tester types New and Confirm passwords (different, then matching)']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text}`);
});
