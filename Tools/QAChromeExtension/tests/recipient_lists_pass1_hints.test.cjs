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


test('recipient list column menu hint resolves only for the probed route and visible target', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const text = 'Click the "Show/Hide Columns" button at the right end of the grid header.';
  for (const id of ['TC-RECIP-006', 'TC-RECIP-125']) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step);
    const target = control('menu-columns-open-button', '', 120, { top: 80 });
    assert.equal(resolve(page([target]), step, null, '/aware/workspace-settings/customize-recipient-lists', 500, 500)?.left, 120);
    assert.equal(resolve(page([target]), step, null, '/aware/workspace-settings/customize-recipient-lists/', 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, '/aware/workspace-settings/customize-recipient-lists', 500, 500), undefined);
    assert.equal(resolve(page([control('menu-columns-open-button', '', 120, { visible: false })]), step, null, '/aware/workspace-settings/customize-recipient-lists', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/workspace-settings/customize', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined);
  }
  assert.equal(forStep({ id: 'SITE-AUTO-006', steps: [text] }, 0), undefined);
});

test('recipient list unreachable, compound, data-changing and judging steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Click the "Quick Actions" (...) button of the row "Vu List".',
    'Click the Name cell of the row "Vu List".',
    'Click the "Show/Hide Columns" button and untick "Description".',
    'Click "Next" to open the "Recipients" step.',
    'Click "Smartphone" and select "A50 Plus (FB)".',
    'Click the "Description" column header and note the arrow.',
    'Open the downloaded Recipient_List.xlsx in a spreadsheet application.'
  ]) assert.equal(forStep({ id: 'TC-RECIP-006', steps: [text] }, 0), undefined, text);
});
