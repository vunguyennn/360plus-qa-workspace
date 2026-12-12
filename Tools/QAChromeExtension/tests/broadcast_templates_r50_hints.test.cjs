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
  const { aria = null, visible = true, top = 10 } = options;
  return {
    innerText: text,
    textContent: text,
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-label' ? aria : null,
    closest: () => null,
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
  if (!constraints.length) return false;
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

const ALERT_TEXT = 'Click "Alert Center" in the application navigation.';
const EVENTS_TEXT = 'Click "Broadcast Events" in the application navigation.';
const alertCenter = () => control('sidebar-item-dropdown-alertCenter', 'Alert Center', 20);
const eventsLink = () => control('sidebar-item-link-_aware_alerts-center_broadcast-events_list', 'Broadcast Events', 90);

test('Alert Center navigation step points at the Alert Center item on any /aware route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const id of ['TC-BTPL-307', 'TC-BTPL-392']) {
    const step = forStep({ id, steps: [ALERT_TEXT] }, 0);
    assert.ok(step, `${id} should have a hint`);
    assert.equal(resolve(page([alertCenter(), eventsLink()]), step, null, '/aware/home', 500, 500)?.left, 20);
    assert.equal(resolve(page([eventsLink()]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([alertCenter()]), step, null, '/login', 500, 500), undefined);
  }
});

test('Broadcast Events navigation step prefers the link, falls back to Alert Center, and hides on the destination route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const id of ['TC-BTPL-179', 'TC-BTPL-239']) {
    const step = forStep({ id, steps: [EVENTS_TEXT] }, 0);
    assert.ok(step, `${id} should have a hint`);
    assert.equal(resolve(page([alertCenter(), eventsLink()]), step, null, '/aware/home', 500, 500)?.left, 90);
    assert.equal(resolve(page([alertCenter()]), step, null, '/aware/home', 500, 500)?.left, 20);
    assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([alertCenter(), eventsLink()]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500), undefined);
    assert.equal(resolve(page([alertCenter(), eventsLink()]), step, null, '/aware/alerts-center/broadcast-events/list/', 500, 500), undefined);
    assert.equal(resolve(page([alertCenter(), eventsLink()]), step, null, '/login', 500, 500), undefined);
  }
});

test('Hidden navigation items give no arrow', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'TC-BTPL-179', steps: [EVENTS_TEXT] }, 0);
  const hiddenLink = control('sidebar-item-link-_aware_alerts-center_broadcast-events_list', 'Broadcast Events', 90, { visible: false });
  assert.equal(resolve(page([hiddenLink]), step, null, '/aware/home', 500, 500), undefined);
});

test('The two hints are gated on the TC-BTPL- id prefix', () => {
  const { forStep } = loadGuidedSteps();
  for (const id of ['TC-RECIP-001', 'OTHER-001']) {
    for (const text of [ALERT_TEXT, EVENTS_TEXT]) {
      const step = forStep({ id, steps: [text] }, 0);
      const marker = step?.targets?.some(t => /broadcast-events_list/.test(t.selector));
      assert.ok(!marker, `${id} must not get the Broadcast Templates hint`);
    }
  }
});

test('Steps that were not probed or are manual stay without a hint in TC-BTPL-', () => {
  const { forStep } = loadGuidedSteps();
  const manual = [
    'Click "Workspace Settings" in the application navigation.',
    'Click "Next" on "Details".',
    'Select "Operational" from "Category".',
    'Select "Questionnaire" from "Response Mode".',
    'Open "Quick Actions" for "AI_QA_TEST_TPL_20261112_CopySource".',
    'Click the row checkbox for "AI_QA_TEST_TPL_20261112_DeleteTarget".',
    'Open the items per page list and select "5"',
    'Click the "Name" header once',
    'Select "qa_broadcast_template.pdf" from the file picker.',
    'Select "2026-11-10" in "Start date".',
    'Click "Back" on "Review".'
  ];
  for (const text of manual) {
    assert.equal(forStep({ id: 'TC-BTPL-001', steps: [text] }, 0), undefined, text);
  }
});
