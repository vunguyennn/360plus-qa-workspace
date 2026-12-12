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

test('Main Map instructions resolve only the probed control on its source route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['Open Main Map', 'sidebar-item-link-_aware_map', '/aware/home', '/aware/map'],
    ['Open Main Map.', 'sidebar-item-link-_aware_map', '/aware/projects/project/42/dashboard', '/aware/map'],
    ['Open Main Map from workspace navigation', 'sidebar-item-link-_aware_map', '/aware/home', '/aware/map'],
    ['Open List View', 'map-list-view-toggle-button', '/aware/map', '/aware/home'],
    ['Select Layers', 'map-toolbar-layers-button', '/aware/map', '/aware/home']
  ];
  for (const [instruction, id, sourceRoute, otherRoute] of cases) {
    const step = forStep({ id: 'TC-MAP-001', steps: [instruction] }, 0);
    const target = control(id, '', 120);
    assert.ok(step, instruction);
    assert.equal(resolve(page([target]), step, null, sourceRoute, 500, 500)?.left, 120, instruction);
    assert.equal(resolve(page([]), step, null, sourceRoute, 500, 500), undefined, instruction);
    assert.equal(resolve(page([target]), step, null, otherRoute, 500, 500), undefined, instruction);
    assert.equal(resolve(page([control(id, '', 120, { visible: false })]), step, null, sourceRoute, 500, 500), undefined, instruction);
  }
  assert.equal(forStep({ id: 'OTHER-001', steps: ['Open List View'] }, 0), undefined);
});

test('compound and unreachable Main Map instructions stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const instruction of [
    'Open and dismiss Layers without selecting a value',
    'Open Control Panel > Filter',
    'Open Main Map > Filter > Protect',
    'Expand Bookmarks',
    'Click Start Live Tracking and select an available interval that will stay active through the check'
  ]) assert.equal(forStep({ id: 'TC-MAP-001', steps: [instruction] }, 0), undefined, instruction);
});
