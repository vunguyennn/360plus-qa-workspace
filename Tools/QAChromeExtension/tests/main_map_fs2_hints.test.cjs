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

test('Main Map observed controls resolve in scope', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [id, text, testId] of [
    ['TC-MAP-599', 'Open the map Control Panel', 'map-control-panel-toggle-button'],
    ['TC-MAP-298', 'Reopen List View', 'map-list-view-toggle-button']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    const target = control(testId, '', 120);
    assert.ok(step, text);
    assert.equal(resolve(page([target]), step, null, '/aware/map', 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, '/aware/map', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([control(testId, '', 120, { visible: false })]), step, null, '/aware/map', 500, 500), undefined);
  }
});

test('Map navigation hides on destination and outside workspace', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'TC-MAP-530', steps: ['Open the map'] }, 0);
  const target = control('sidebar-item-link-_aware_map', '', 120);
  assert.ok(step);
  assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500)?.left, 120);
  assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/map', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/login', 500, 500), undefined);
});

test('unprobed, compound, state-dependent and judging steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Open the first phone detail',
    'Open Main Map and expand Filter scope nodes.',
    'Click the + control on the map in single increments until the scale reaches 1000 km',
    'Open the device action and hover the tracking icon.',
    'Open Main Map with Device A and POI B in the QA scope and document the initial bookmark state',
    'Inspect the map canvas, map tools, and Control Panel.'
  ]) assert.equal(forStep({ id: 'TC-MAP-003', steps: [text] }, 0), undefined, text);
});
