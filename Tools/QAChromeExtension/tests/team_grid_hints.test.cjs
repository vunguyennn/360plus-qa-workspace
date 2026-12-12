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

test('Team Grid navigation steps guide Manage > Teams link or rail expand outside /aware/manage/teams and hide on destination route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const expandBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Expand' });
  const collapseBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Collapse' });
  const manage = control('sidebar-item-dropdown-manage', 'Manage', 60);
  const manageCollapsed = control('sidebar-item-dropdown-manage', 'Manage', 60, { visible: false });
  const teamsLink = control('sidebar-item-link-_aware_manage_teams', 'Teams Flural', 120);

  for (const [id, text] of [
    ['TEAM-AUTO-001', 'Navigate to Spaces > Team Plural.'],
    ['TEAM-AUTO-033', 'Open Team Plural.']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);
    assert.equal(resolve(page([collapseBtn, manage, teamsLink]), step, null, '/aware/home', 500, 500)?.left, 120);
    assert.equal(resolve(page([collapseBtn, manage]), step, null, '/aware/home', 500, 500)?.left, 60);
    assert.equal(resolve(page([expandBtn, manageCollapsed]), step, null, '/aware/home', 500, 500)?.left, 8);
    assert.equal(resolve(page([collapseBtn, manage, teamsLink]), step, null, '/aware/map', 500, 500)?.left, 120);
    assert.equal(resolve(page([collapseBtn]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([collapseBtn, manage, teamsLink]), step, null, '/aware/manage/teams', 500, 500), undefined);
    assert.equal(resolve(page([collapseBtn, manage, teamsLink]), step, null, '/aware/manage/teams/', 500, 500), undefined);
    assert.equal(resolve(page([expandBtn, manageCollapsed]), step, null, '/aware/manage/teams', 500, 500), undefined);
    assert.equal(resolve(page([collapseBtn, manage, teamsLink]), step, null, '/login', 500, 500), undefined);
  }
});

test('Team Grid toolbar, column menu, dialog, filter, empty-state clear, and pagination steps resolve on /aware/manage/teams only', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['TEAM-AUTO-123', 'Open the column menu.', 'menu-columns-open-button'],
    ['TEAM-AUTO-132', 'Open Show/Hide Columns.', 'menu-columns-open-button'],
    ['TEAM-AUTO-122', 'Click the Show/Hide Columns button.', 'menu-columns-open-button'],
    ['TEAM-AUTO-069', 'Open the New Team Singular dialog.', 'manage-teams-list-toolbar-add-team-button'],
    ['TEAM-AUTO-064', 'Click Create and wait for the New Team Singular dialog.', 'manage-teams-list-toolbar-add-team-button'],
    ['TEAM-AUTO-061', 'Click the Create button and wait for the New Team Singular dialog.', 'manage-teams-list-toolbar-add-team-button'],
    ['TEAM-AUTO-062', 'Click Cancel and wait for the dialog to close.', 'teams-create-team-back-navigate-button'],
    ['TEAM-AUTO-141', 'Open Filter.', 'main-layout-filter-button'],
    ['TEAM-AUTO-146', 'Reopen Filter.', 'main-layout-filter-button'],
    ['TEAM-AUTO-146', 'Close the panel.', 'main-layout-filter-button'],
    ['TEAM-AUTO-153', 'From no-results state, click Clear or Clear All.', 'manage-teams-list-no-results-clear-filters-button'],
    ['TEAM-AUTO-136', 'Open the menu.', 'main-layout-quick-actions-button'],
    ['TEAM-AUTO-154', 'Navigate to next page.', 'paginator-next'],
    ['TEAM-AUTO-179', 'Navigate to last page.', 'paginator-last'],
    ['TEAM-AUTO-173', 'Navigate to the last page.', 'paginator-last'],
    ['TEAM-AUTO-170', 'Open Items per page.', 'paginator-page-size-trigger'],
    ['TEAM-AUTO-169', 'Open items-per-page.', 'paginator-page-size-trigger']
  ];

  for (const [id, text, testId] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);
    const target = control(testId, '', 120, { top: 80 });
    const disabledTarget = control(testId, '', 120, { top: 80, disabled: true });
    const offscreenTarget = control(testId, '', 120, { top: 600 });

    assert.equal(resolve(page([target]), step, null, '/aware/manage/teams', 500, 500)?.left, 120, `${text} resolves when present`);
    assert.equal(resolve(page([target]), step, null, '/aware/manage/teams/', 500, 500)?.left, 120, `${text} resolves with trailing slash`);
    assert.equal(resolve(page([]), step, null, '/aware/manage/teams', 500, 500), undefined, `${text} hides when absent`);
    assert.equal(resolve(page([disabledTarget]), step, null, '/aware/manage/teams', 500, 500), undefined, `${text} hides when disabled`);
    assert.equal(resolve(page([offscreenTarget]), step, null, '/aware/manage/teams', 500, 500), undefined, `${text} hides when offscreen`);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined, `${text} hides on /aware/home`);
    assert.equal(resolve(page([target]), step, null, '/aware/manage/sites', 500, 500), undefined, `${text} hides on /aware/manage/sites`);
  }
});

test('row-level Open Quick Actions guides only the first visible row on /aware/manage/teams', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'TEAM-AUTO-102', steps: ['Open Quick Actions.'] }, 0);
  assert.ok(step);

  const rowOffscreenAbove = control('manage-teams-list-row-actions-button', '', 420, { top: -40 });
  const rowHidden = control('manage-teams-list-row-actions-button', '', 420, { top: 50, visible: false });
  const rowFirstVisible = control('manage-teams-list-row-actions-button', '', 420, { top: 120 });
  const rowSecondVisible = control('manage-teams-list-row-actions-button', '', 420, { top: 180 });
  const rowThirdVisible = control('manage-teams-list-row-actions-button', '', 420, { top: 240 });

  const resolved = resolve(
    page([rowOffscreenAbove, rowHidden, rowFirstVisible, rowSecondVisible, rowThirdVisible]),
    step, null, '/aware/manage/teams', 500, 500
  );
  assert.equal(resolved?.top, 120);
  assert.equal(resolved?.left, 420);

  assert.equal(resolve(page([rowOffscreenAbove, rowHidden]), step, null, '/aware/manage/teams', 500, 500), undefined);
  assert.equal(resolve(page([]), step, null, '/aware/manage/teams', 500, 500), undefined);
  assert.equal(resolve(page([rowFirstVisible, rowSecondVisible]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([rowFirstVisible, rowSecondVisible]), step, null, '/aware/manage/sites', 500, 500), undefined);
});

test('NOT REACHABLE, state-dependent, compound, keyboard, typing, mutating, and judging Team Grid steps stay without a Team Grid arrow', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const manualSteps = [
    ['TEAM-AUTO-033', 'Navigate to Spaces.'],
    ['TEAM-AUTO-001', 'Sign in as Team View User.'],
    ['TEAM-AUTO-001', 'Wait for the Team Plural grid loading indicator to disappear.'],
    ['TEAM-AUTO-001', 'Locate the Team Plural grid container.'],
    ['TEAM-AUTO-001', 'Assert the grid header or supported empty state is rendered.'],
    ['TEAM-AUTO-028', 'Interact with Search and Filter.'],
    ['TEAM-AUTO-035', 'Enter the search value.'],
    ['TEAM-AUTO-050', 'Create Team Search Created using the supplied Description.'],
    ['TEAM-AUTO-063', 'Press Escape.'],
    ['TEAM-AUTO-120', 'Open bulk deletion, enter Delete, and click Permanently Delete once.'],
    ['TEAM-AUTO-135', 'Clear Photo and Created.'],
    ['TEAM-AUTO-151', 'Open Filter and activate the Created date-range control.'],
    ['TEAM-AUTO-159', 'Click the Team Singular Name header until ascending sort is active.'],
    ['TEAM-AUTO-163', 'Click again and reread.'],
    ['TEAM-AUTO-180', 'Navigate to a later page.']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should be manual`);
  }

  // State-dependent page N step is skipped in teamGridSteps; fallback sitesSteps entry never resolves on /aware/manage/teams.
  const page2Step = forStep({ id: 'TEAM-AUTO-046', steps: ['Navigate to page 2.'] }, 0);
  assert.equal(resolve(page([control('paginator-next', '', 120)]), page2Step, null, '/aware/manage/teams', 500, 500), undefined);
});
