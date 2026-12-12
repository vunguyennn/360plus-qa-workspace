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

test('workspace Map hint resolves only when visible outside the destination', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'PORTAL-AUTO-030', steps: ['Open the workspace Map'] }, 0);
  const target = control('sidebar-item-link-_aware_map', 'Map', 120);
  assert.ok(step);
  assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500)?.left, 120);
  assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([control('sidebar-item-link-_aware_map', 'Map', 120, { visible: false })]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/map', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/login', 500, 500), undefined);
});

test('all other workbook steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  const inventory = readFileSync(join(__dirname, '..', '..', 'inventory.md'), 'utf8');
  const rows = inventory.split(/\r?\n/).filter(line => /^\| PORTAL-AUTO-\d+ \|/.test(line));
  assert.equal(rows.length, 90);
  for (const row of rows) {
    const [id, , instruction] = row.split('|').slice(1, -1).map(value => value.trim());
    if (id === 'PORTAL-AUTO-030' && instruction === 'Open the workspace Map') continue;
    assert.equal(forStep({ id, steps: [instruction] }, 0), undefined, id + ': ' + instruction);
  }
});
