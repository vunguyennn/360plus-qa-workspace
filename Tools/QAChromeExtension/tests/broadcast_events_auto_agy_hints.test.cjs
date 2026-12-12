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

const LIST = '/aware/alerts-center/broadcast-events/list';

test('Open Alert Center guides sidebar dropdown or rail expand outside /aware/alerts-center', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'BROADCAST-EVENTS-AUTO-001', steps: ['Open Alert Center'] }, 0);
  assert.ok(step);

  const alertCenter = control('sidebar-item-dropdown-alertCenter', 'Alert Center', 60);
  const alertCenterHidden = control('sidebar-item-dropdown-alertCenter', 'Alert Center', 60, { visible: false });
  const expandBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Expand' });

  assert.equal(resolve(page([alertCenter]), step, null, '/aware/home', 500, 500)?.left, 60);
  assert.equal(resolve(page([alertCenterHidden, expandBtn]), step, null, '/aware/manage/sites', 500, 500)?.left, 8);
  assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([alertCenter]), step, null, '/login', 500, 500), undefined);
  assert.equal(resolve(page([alertCenter]), step, null, LIST, 500, 500), undefined);
  assert.equal(resolve(page([alertCenter]), step, null, '/aware/alerts-center/action-alerts', 500, 500), undefined);
});

test('Broadcast Events list and wizard/menu controls resolve only on /aware/alerts-center/broadcast-events/list', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['BROADCAST-EVENTS-AUTO-006', 'Open New Broadcast Event', 'broadcast-list-new-button'],
    ['BROADCAST-EVENTS-AUTO-055', 'Open Broadcast Template', 'settings-broadcast-event-dialog-details-broadcast-template-select'],
    ['BROADCAST-EVENTS-AUTO-575', 'Open the template selection', 'settings-broadcast-event-dialog-details-broadcast-template-select'],
    ['BROADCAST-EVENTS-AUTO-471', 'Open the History', 'broadcast-events-row-view-history-button']
  ];

  for (const [id, text, testId] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);
    const target = control(testId, '', 120, { top: 80 });
    const hidden = control(testId, '', 120, { top: 80, visible: false });
    const disabled = control(testId, '', 120, { top: 80, disabled: true });

    assert.equal(resolve(page([target]), step, null, LIST, 500, 500)?.left, 120, `${text} resolves on list`);
    assert.equal(resolve(page([target]), step, null, `${LIST}/`, 500, 500)?.left, 120, `${text} resolves with trailing slash`);
    assert.equal(resolve(page([]), step, null, LIST, 500, 500), undefined, `${text} hides when absent`);
    assert.equal(resolve(page([hidden]), step, null, LIST, 500, 500), undefined, `${text} hides when invisible`);
    assert.equal(resolve(page([disabled]), step, null, LIST, 500, 500), undefined, `${text} hides when disabled`);

    for (const route of ['/aware/home', '/aware/alerts-center/broadcast-events/999/list', '/aware/alerts-center/broadcast-events/999/history']) {
      assert.equal(resolve(page([target]), step, null, route, 500, 500), undefined, `${text} hides on ${route}`);
    }
  }
});

test('Open Show/Hide Columns resolves on list, recipients, and history routes for any event id', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'BROADCAST-EVENTS-AUTO-317', steps: ['Open Show/Hide Columns'] }, 0);
  assert.ok(step);

  const btn = control('menu-columns-open-button', 'Show/Hide Columns', 140, { top: 80 });
  const hidden = control('menu-columns-open-button', 'Show/Hide Columns', 140, { top: 80, visible: false });

  for (const route of [LIST, '/aware/alerts-center/broadcast-events/999/list', '/aware/alerts-center/broadcast-events/42/history']) {
    assert.equal(resolve(page([btn]), step, null, route, 500, 500)?.left, 140, `resolves on ${route}`);
  }
  assert.equal(resolve(page([]), step, null, LIST, 500, 500), undefined);
  assert.equal(resolve(page([hidden]), step, null, '/aware/alerts-center/broadcast-events/999/list', 500, 500), undefined);
  assert.equal(resolve(page([btn]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([btn]), step, null, '/aware/manage/sites', 500, 500), undefined);
});

test('manual, unreachable, compound, row-specific, and state-dependent steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manual = [
    'Sign in as Workspace Admin Test',
    'Select the All range and wait until the list finishes loading (10-25 s)',
    'Fill Details: Title AI_QA_TEST_BE_<run ID>, Subtitle and Message',
    'Open Alert Center > Broadcast Events',
    'Open the row Quick Actions and click History',
    'Click the row to open Broadcast Event Details',
    'Open Quick Actions',
    'Open its Quick Actions',
    'Open the row menu',
    'Open History',
    'Open Date Range',
    'Open More Actions > Date Range',
    'Open More Actions',
    'Open Review',
    'Click Next to open Review',
    'Go to page 2',
    'Open the email of the event',
    'Click Respond to Broadcast (opens a new tab)'
  ];

  for (const text of manual) {
    assert.equal(forStep({ id: 'BROADCAST-EVENTS-AUTO-005', steps: [text] }, 0), undefined, text);
  }
});
