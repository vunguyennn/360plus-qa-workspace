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

const PANEL = 'workspace-settings-general-media-player-panel';
const GENERAL = '/aware/workspace-settings/general';
const HINTED = [
  'Click the "Media Player" panel header ("Optimize streaming during live sessions") to expand it.',
  'Click the "Media Player" panel header.',
  'Click the "Media Player" panel header again.',
  'Click the "Media Player" panel header (if shown).'
];

test('Media Player header steps resolve on the General page only', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const text of HINTED) {
    for (const id of ['TC-MEDIA-002', 'TC-MEDIA-020']) {
      const hint = forStep({ id, steps: [text] }, 0);
      assert.ok(hint, text);
      assert.equal(resolve(page([control(PANEL, '', 120)]), hint, null, GENERAL, 500, 500)?.left, 120, text);
      assert.equal(resolve(page([]), hint, null, GENERAL, 500, 500), undefined, text);
      assert.equal(resolve(page([control(PANEL, '', 10, { visible: false })]), hint, null, GENERAL, 500, 500), undefined, text);
      assert.equal(resolve(page([control(PANEL)]), hint, null, '/aware/reports-and-analytics/all-events', 500, 500), undefined, text);
    }
    assert.equal(forStep({ id: 'UNRELATED', steps: [text] }, 0), undefined, text);
  }
});

test('manual and unreachable Media Player steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Click the "Media Player" panel header, then click the "Naming Convention" panel header.',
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
