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

test('dashboard column chooser resolves only on the list when present', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const id of ['TC-ALL-DASHBOARD-048', 'TC-ALL-DASHBOARD-049', 'TC-ALL-DASHBOARD-050']) {
    const step = forStep({ id, steps: ['Open the column chooser.'] }, 0);
    assert.ok(step);
    const target = control('menu-columns-open-button', '', 120, { top: 80 });
    assert.equal(resolve(page([target]), step, null, '/aware/dashboards-list', 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, '/aware/dashboards-list', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/dashboards/dashboard/99/split-view', 500, 500), undefined);
  }
});

test('unprobed, state-dependent and trigger steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Open the row action menu for "QA-AD-R014-Permission-Team-Admin".',
    'Click the "Name" column heading until the ascending indicator is shown.',
    'Click "Start Audio" on Phone-C-015-QA.',
    'Click "Dashboards" inside the currently open Project "QA-AD-R002-Project-Context".'
  ]) assert.equal(forStep({ id: 'TC-ALL-DASHBOARD-048', steps: [text] }, 0), undefined, text);
});
