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

test('Audit Logs & Broadcast Events navigation hints resolve probed controls and hide on destination or when absent', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const expandBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Expand' });
  const collapseBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Collapse' });

  const cases = [
    [
      'AUDIT-BROADCAST-AUTO-001',
      'Open Reports > Audit Logs > Record Management',
      'sidebar-item-link-_aware_reports-and-analytics_record-management',
      'sidebar-item-dropdown-reportsAnalytics',
      '/aware/reports-and-analytics/record-management'
    ],
    [
      'AUDIT-BROADCAST-AUTO-004',
      'Open Alert Center > Broadcast Events',
      'sidebar-item-link-_aware_alerts-center_broadcast-events_list',
      'sidebar-item-dropdown-alertCenter',
      '/aware/alerts-center/broadcast-events/list'
    ]
  ];

  for (const [id, text, linkId, dropdownId, destRoute] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);

    const link = control(linkId, '', 80);
    const dropdown = control(dropdownId, '', 40);
    const dropdownHidden = control(dropdownId, '', 40, { visible: false });
    const offscreenLink = control(linkId, '', 80, { top: 600 });
    const disabledLink = control(linkId, '', 80, { disabled: true });

    // Target present -> resolves (submenu link, else rail dropdown, else expand rail toggle).
    assert.equal(resolve(page([collapseBtn, dropdown, link]), step, null, '/aware/home', 500, 500)?.left, 80);
    assert.equal(resolve(page([collapseBtn, dropdown]), step, null, '/aware/home', 500, 500)?.left, 40);
    assert.equal(resolve(page([expandBtn, dropdownHidden]), step, null, '/aware/home', 500, 500)?.left, 8);

    // Absent / offscreen / disabled -> no arrow.
    assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([offscreenLink]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([disabledLink]), step, null, '/aware/home', 500, 500), undefined);

    // On destination route or outside /aware/* -> no arrow.
    assert.equal(resolve(page([collapseBtn, dropdown, link]), step, null, destRoute, 500, 500), undefined);
    assert.equal(resolve(page([collapseBtn, dropdown, link]), step, null, `${destRoute}/`, 500, 500), undefined);
    assert.equal(resolve(page([collapseBtn, dropdown, link]), step, null, '/login', 500, 500), undefined);
  }
});

test('compound, state-dependent, and manual Audit Logs & Broadcast Events steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['AUDIT-BROADCAST-AUTO-002', 'Open both filters'],
    ['AUDIT-BROADCAST-AUTO-005', 'Open the Draft'],
    ['AUDIT-BROADCAST-AUTO-001', 'Sign in as Workspace Admin Test'],
    ['AUDIT-BROADCAST-AUTO-001', 'Search the event id and select Entity Types Broadcast Event and Broadcast Event Response'],
    ['AUDIT-BROADCAST-AUTO-004', 'Create and save a Draft'],
    ['AUDIT-BROADCAST-AUTO-005', 'Save as Draft without changes'],
    ['AUDIT-BROADCAST-AUTO-006', 'Edit the Draft and save'],
    ['AUDIT-BROADCAST-AUTO-007', 'Make a Copy'],
    ['AUDIT-BROADCAST-AUTO-008', 'Delete the Draft'],
    ['AUDIT-BROADCAST-AUTO-009', 'Complete or cancel an own event'],
    ['AUDIT-BROADCAST-AUTO-010', 'Respond Acknowledge with comment from the email link'],
    ['AUDIT-BROADCAST-AUTO-011', 'Respond'],
    ['AUDIT-BROADCAST-AUTO-012', 'Respond with answers and a comment'],
    ['AUDIT-BROADCAST-AUTO-013', 'Respond from the SMS link'],
    ['AUDIT-BROADCAST-AUTO-015', 'Respond from the app']
  ];

  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should remain manual`);
  }

  // Existing workbook scoping is unchanged.
  assert.equal(forStep({ id: 'BROADCAST-EVENTS-AUTO-005', steps: ['Open Alert Center > Broadcast Events'] }, 0), undefined);
});
