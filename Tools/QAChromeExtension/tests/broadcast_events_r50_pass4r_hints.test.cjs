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

test('probed event template selector resolves only on the event list when present', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const text of ['Open "Broadcast Template".', 'Open the "Broadcast Template" selector.', 'Open "Broadcast Template" again.']) {
    const step = forStep({ id: 'TC-BTPL-184', steps: [text] }, 0);
    assert.ok(step, text);
    const target = control('settings-broadcast-event-dialog-details-broadcast-template-select', '', 120);
    assert.equal(resolve(page([target]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/workspace-settings/templates/broadcasts', 500, 500), undefined);
  }
});

test('unprobed template-list and questionnaire controls remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['TC-BTPL-216', 'Open "Show/Hide Columns".'],
    ['TC-BTPL-373', 'Click the Show/Hide Columns icon'],
    ['TC-BTPL-189', 'Click "Cancel" to leave the Event wizard.'],
    ['TC-BTPL-027', 'Click "Cancel" in the confirmation dialog.'],
    ['TC-BTPL-006', 'Click the selection checkbox for "AI_QA_TEST_TPL_20261112_Selected".']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
