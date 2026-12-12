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

test('Audit Logs View Page navigation hints resolve probed controls and hide on destination or when absent', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const expandBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Expand' });
  const collapseBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Collapse' });
  const linkId = 'sidebar-item-link-_aware_reports-and-analytics_all-events';
  const dropdownId = 'sidebar-item-dropdown-reportsAnalytics';
  const destRoute = '/aware/reports-and-analytics/all-events';

  const cases = [
    ['AUDIT-VIEW-PAGE-AUTO-002', 'Open Reports > Audit Logs > All Events'],
    ['AUDIT-VIEW-PAGE-AUTO-017', 'Open All Events']
  ];

  for (const [id, text] of cases) {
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

test('NOT REACHABLE, compound, and manual Audit Logs View Page steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['AUDIT-VIEW-PAGE-AUTO-001', 'Open Workspaces > QA workspace > Configuration'],
    ['AUDIT-VIEW-PAGE-AUTO-009', 'Open All Events and Record Management'],
    ['AUDIT-VIEW-PAGE-AUTO-009', 'Open Event Name and Entity Types filters'],
    ['AUDIT-VIEW-PAGE-AUTO-015', 'Open each'],
    ['AUDIT-VIEW-PAGE-AUTO-016', 'Open the Live Link URL'],
    ['AUDIT-VIEW-PAGE-AUTO-001', 'Sign in to the Portal as a Portal Administrator'],
    ['AUDIT-VIEW-PAGE-AUTO-001', 'Expand Reports'],
    ['AUDIT-VIEW-PAGE-AUTO-002', 'Set None and save'],
    ['AUDIT-VIEW-PAGE-AUTO-002', 'Sign in to 360 Plus as the test user'],
    ['AUDIT-VIEW-PAGE-AUTO-002', 'Visit the page stated in Test Data once'],
    ['AUDIT-VIEW-PAGE-AUTO-002', 'Sign in to 360 Plus as Workspace Admin Test'],
    ['AUDIT-VIEW-PAGE-AUTO-002', 'Filter Event Name View Page and search the user'],
    ['AUDIT-VIEW-PAGE-AUTO-003', 'Set Workspace Admins Only'],
    ['AUDIT-VIEW-PAGE-AUTO-004', 'Set All Users'],
    ['AUDIT-VIEW-PAGE-AUTO-005', 'Switch the Portal language'],
    ['AUDIT-VIEW-PAGE-AUTO-017', 'Refresh the browser'],
    ['AUDIT-VIEW-PAGE-AUTO-018', 'Repeat a page visit in each workspace type']
  ];

  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should remain manual`);
  }

  // Workbook scoping: other workbooks do not inherit these hints.
  assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: ['Open All Events'] }, 0), undefined);
});
