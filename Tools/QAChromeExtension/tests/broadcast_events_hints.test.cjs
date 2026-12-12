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

test('broadcast list controls resolve only when present on the probed route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [text, id] of [
    ['Click New Broadcast Event (+)', 'broadcast-list-new-button'],
    ['Open Filter', 'alerts-center-toolbar-filter-button'],
    ['Open the Activity panel using the bell', 'primary-toolbar-activity-button']
  ]) {
    const step = forStep({ id: 'BROADCAST-EVENTS-AUTO-005', steps: [text] }, 0);
    const target = control(id, '', 120, { top: 80 });
    assert.ok(step, text);
    assert.equal(resolve(page([target]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/alerts-center/broadcast-events/2686/history', 500, 500), undefined);
    assert.equal(resolve(page([control(id, '', 120, { visible: false })]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500), undefined);
  }
});

test('unreachable, compound and state-dependent broadcast steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of ['Open Review', 'Open Alert Center > Broadcast Events', 'Open the row Quick Actions and click History', 'Open Quick Actions', 'Open History', 'Go to page 2', 'Open Date Range', 'Open the email of the event']) {
    assert.equal(forStep({ id: 'BROADCAST-EVENTS-AUTO-005', steps: [text] }, 0), undefined, text);
  }
});
