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

function control(testId, text = '', left = 10) {
  return {
    innerText: text,
    getAttribute: name => name === 'data-testid' ? testId : null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left, top: 10, right: left + 40, bottom: 40 }),
    contains(hit) { return hit === this; }
  };
}

function matchesSelectorPart(node, rawPart) {
  const constraints = [...rawPart.trim().matchAll(/data-testid(\^|\$)?="([^"]+)"/g)];
  if (!constraints.length) return false;
  const value = node.getAttribute('data-testid') ?? '';
  return constraints.every(([, op, expected]) =>
    op === '^' ? value.startsWith(expected) : op === '$' ? value.endsWith(expected) : value === expected);
}

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => selector.split(',').some(part => matchesSelectorPart(node, part))),
    elementFromPoint(x, y) {
      return nodes.find(node => {
        const b = node.getBoundingClientRect();
        return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

const LIST = '/aware/alerts-center/broadcast-events/list';
const caseId = 'TC-BROADCAST-EVENTS-005';

// [instruction text, test id of the target control]; every control must be on the list route only.
const listControls = [
  ['Click New Broadcast Event (+)', 'broadcast-list-new-button'],
  ['Open New Broadcast Event', 'broadcast-list-new-button'],
  ['Open Filter', 'alerts-center-toolbar-filter-button'],
  ['Open Broadcast Template', 'settings-broadcast-event-dialog-details-broadcast-template-select'],
  ['Open the template selection', 'settings-broadcast-event-dialog-details-broadcast-template-select'],
  ['Open History', 'broadcast-events-row-view-history-button'],
  ['Open the History', 'broadcast-events-row-view-history-button']
];

test('Broadcast Events R5.0 list controls resolve on the list route only', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [text, testId] of listControls) {
    const step = forStep({ id: caseId, steps: [text] }, 0);
    assert.ok(step, `${text} should have a hint`);
    const target = control(testId, '', 70);
    assert.equal(resolve(page([target]), step, null, LIST, 500, 500)?.left, 70, text);
    assert.equal(resolve(page([target]), step, null, LIST + '/', 500, 500)?.left, 70, `${text} trailing slash`);
    // target absent: no arrow
    assert.equal(resolve(page([]), step, null, LIST, 500, 500), undefined, `${text} absent`);
    assert.equal(resolve(page([control('unrelated-control')]), step, null, LIST, 500, 500), undefined, `${text} other control`);
    // other routes (including a record route with any id): no arrow
    for (const route of ['/aware/home', '/aware/alerts-center/broadcast-events/777/list', '/aware/alerts-center/broadcast-events/777/history', '/aware/alerts-center/action-alerts']) {
      assert.equal(resolve(page([target]), step, null, route, 500, 500), undefined, `${text} on ${route}`);
    }
  }
});

test('Broadcast Events R5.0 "Alert Center" step guides the sidebar dropdown on any workspace page', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'TC-BROADCAST-EVENTS-001', steps: ['Click "Alert Center" in the application navigation.'] }, 0);
  assert.ok(step);
  const dropdown = control('sidebar-item-dropdown-alertCenter', 'Alert Center', 20);
  assert.equal(resolve(page([dropdown]), step, null, '/aware/home', 500, 500)?.left, 20);
  assert.equal(resolve(page([dropdown]), step, null, LIST, 500, 500)?.left, 20);
  assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([dropdown]), step, null, '/login', 500, 500), undefined);
});

test('Broadcast Events R5.0 "Open Alert Center > Broadcast Events" prefers the link and hides on the list route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'TC-BROADCAST-EVENTS-010', steps: ['Open Alert Center > Broadcast Events'] }, 0);
  assert.ok(step);
  const dropdown = control('sidebar-item-dropdown-alertCenter', 'Alert Center', 20);
  const link = control('sidebar-item-link-_aware_alerts-center_broadcast-events_list', 'Broadcast Events', 90);
  assert.equal(resolve(page([dropdown, link]), step, null, '/aware/home', 500, 500)?.left, 90);
  assert.equal(resolve(page([dropdown]), step, null, '/aware/home', 500, 500)?.left, 20);
  assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([dropdown, link]), step, null, LIST, 500, 500), undefined);
});

test('Broadcast Events R5.0 manual, row-specific, typing, save and send steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manual = [
    'Click the row to open Broadcast Event Details',
    'Open the row Quick Actions and click History',
    'Open Quick Actions',
    'Open its Quick Actions',
    'Open the row menu',
    'Open Details',
    'Open Date Range',
    'Open the Activity panel using the bell',
    'Open Review',
    'Click Next to open Review',
    'Click Next until Recipients is displayed',
    'Click Respond to Broadcast (opens a new tab)',
    'Open the email',
    'Fill Details: Title AI_QA_TEST_BE_<run ID>, Subtitle and Message',
    'Set Category Test / Drill',
    'Select the "All" range.',
    'Go to page 2'
  ];
  for (const text of manual) {
    assert.equal(forStep({ id: caseId, steps: [text] }, 0), undefined, `${text} should stay manual`);
  }
});

test('Broadcast Events R5.0 hints are gated on the TC-BROADCAST-EVENTS- prefix only', () => {
  const { forStep } = loadGuidedSteps();
  for (const [text] of listControls) {
    assert.equal(forStep({ id: 'TC-OTHER-001', steps: [text] }, 0), undefined, `${text} on another workbook`);
  }
  // The older BROADCAST-EVENTS-AUTO- gate keeps its own behaviour: steps it did not map stay unmapped.
  assert.equal(forStep({ id: 'BROADCAST-EVENTS-AUTO-005', steps: ['Open History'] }, 0), undefined);
  assert.equal(forStep({ id: 'BROADCAST-EVENTS-AUTO-005', steps: ['Open New Broadcast Event'] }, 0), undefined);
});
