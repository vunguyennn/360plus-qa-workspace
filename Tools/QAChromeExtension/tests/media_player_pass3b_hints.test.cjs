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

test('probed existing Media navigation hints resolve only with their target in scope', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [text, id, start, destination] of [
    ['Click "Settings" in the application navigation.', 'sidebar-item-dropdown-_aware_workspace-settings', '/aware/reports-and-analytics/all-events', '/login'],
    ['Click "Record Management" under "Audit Logs".', 'sidebar-item-link-_aware_reports-and-analytics_record-management', '/aware/reports-and-analytics/all-events', '/aware/reports-and-analytics/record-management']
  ]) {
    const hint = forStep({ id: 'TC-MEDIA-015', steps: [text] }, 0);
    assert.ok(hint);
    const target = control(id, '', 120);
    assert.equal(resolve(page([target]), hint, null, start, 500, 500)?.left, 120);
    assert.equal(resolve(page([]), hint, null, start, 500, 500), undefined);
    assert.equal(resolve(page([target]), hint, null, destination, 500, 500), undefined);
  }
});

test('unreachable controls, workspace URLs and manual actions have no new hint', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Click the "Media Player" panel header.',
    'Click the "Media Player" panel header again.',
    'Click the "Media Player" panel header (if shown).',
    'Click the "Ultra Low Latency" switch once.',
    'Click the "Ultra Low Latency" switch again.',
    'Click the "Ultra Low Latency" switch so it shows On.',
    'Click the "Ultra Low Latency" switch so it shows Off.',
    'Click the switch again (back to the saved value).',
    'Open the prepared workspace in the browser.',
    'Open the shared QA workspace "qaweb360plus" in the browser.',
    'Look at the Media Player panel.',
    'Reload the browser tab (F5).'
  ]) assert.equal(forStep({ id: 'TC-MEDIA-021', steps: [text] }, 0), undefined, text);
});
