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

test('Sites navigation steps guide Manage > Sites link outside /aware/manage/sites and hide on destination route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const manage = control('sidebar-item-dropdown-manage', 'Manage', 20);
  const sitesLink = control('sidebar-item-link-_aware_manage_sites', 'Sites qaweb360plus', 90);

  for (const [id, text] of [
    ['SITE-AUTO-001', 'Navigate to Spaces > Sites.'],
    ['SITE-AUTO-027', 'Open Sites.'],
    ['SITE-AUTO-192', 'Open Sites.']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);
    assert.equal(resolve(page([manage, sitesLink]), step, null, '/aware/home', 500, 500)?.left, 90);
    assert.equal(resolve(page([manage]), step, null, '/aware/home', 500, 500)?.left, 20);
    assert.equal(resolve(page([manage, sitesLink]), step, null, '/aware/map', 500, 500)?.left, 90);
    assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([manage, sitesLink]), step, null, '/aware/manage/sites', 500, 500), undefined);
    assert.equal(resolve(page([manage, sitesLink]), step, null, '/aware/manage/sites/', 500, 500), undefined);
    assert.equal(resolve(page([manage, sitesLink]), step, null, '/login', 500, 500), undefined);
  }
});

test('Sites list toolbar, column menu, filter, empty-state clear, and pagination steps resolve on /aware/manage/sites only', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['SITE-AUTO-122', 'Open the column menu.', 'menu-columns-open-button'],
    ['SITE-AUTO-121', 'Click the Show/Hide Columns button.', 'menu-columns-open-button'],
    ['SITE-AUTO-134', 'Open the menu.', 'main-layout-quick-actions-button'],
    ['SITE-AUTO-142', 'Open Filter.', 'main-layout-filter-button'],
    ['SITE-AUTO-147', 'Reopen Filter.', 'main-layout-filter-button'],
    ['SITE-AUTO-147', 'Close the panel.', 'main-layout-filter-button'],
    ['SITE-AUTO-154', 'From no-results state, click Clear or Clear All.', 'site-list-button-clear-filters-empty-state'],
    ['SITE-AUTO-038', 'Navigate to page 2.', 'paginator-next'],
    ['SITE-AUTO-156', 'Navigate to next page.', 'paginator-next'],
    ['SITE-AUTO-109', 'Navigate to the next page.', 'paginator-next'],
    ['SITE-AUTO-183', 'Navigate to last page.', 'paginator-last'],
    ['SITE-AUTO-173', 'Open items-per-page.', 'paginator-page-size-trigger'],
    ['SITE-AUTO-099', 'Return to page 1.', 'paginator-first']
  ];

  for (const [id, text, testId] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);
    const target = control(testId, '', 120, { top: 80 });
    const disabledTarget = control(testId, '', 120, { top: 80, disabled: true });
    const offscreenTarget = control(testId, '', 120, { top: 600 });

    assert.equal(resolve(page([target]), step, null, '/aware/manage/sites', 500, 500)?.left, 120, `${text} resolves when present`);
    assert.equal(resolve(page([target]), step, null, '/aware/manage/sites/', 500, 500)?.left, 120, `${text} resolves with trailing slash`);
    assert.equal(resolve(page([]), step, null, '/aware/manage/sites', 500, 500), undefined, `${text} hides when absent`);
    assert.equal(resolve(page([disabledTarget]), step, null, '/aware/manage/sites', 500, 500), undefined, `${text} hides when disabled`);
    assert.equal(resolve(page([offscreenTarget]), step, null, '/aware/manage/sites', 500, 500), undefined, `${text} hides when offscreen`);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined, `${text} hides on /aware/home`);
    assert.equal(resolve(page([target]), step, null, '/aware/manage/devices', 500, 500), undefined, `${text} hides on /aware/manage/devices`);
  }
});

test('row-level Open Quick Actions guides only the first visible row on /aware/manage/sites', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'SITE-AUTO-106', steps: ['Open Quick Actions.'] }, 0);
  assert.ok(step);

  const rowOffscreenAbove = control('site-list-button-open-actions', '', 420, { top: -40 });
  const rowHidden = control('site-list-button-open-actions', '', 420, { top: 50, visible: false });
  const rowFirstVisible = control('site-list-button-open-actions', '', 420, { top: 120 });
  const rowSecondVisible = control('site-list-button-open-actions', '', 420, { top: 180 });
  const rowThirdVisible = control('site-list-button-open-actions', '', 420, { top: 240 });

  const resolved = resolve(
    page([rowOffscreenAbove, rowHidden, rowFirstVisible, rowSecondVisible, rowThirdVisible]),
    step, null, '/aware/manage/sites', 500, 500
  );
  assert.equal(resolved?.top, 120);
  assert.equal(resolved?.left, 420);

  assert.equal(resolve(page([rowOffscreenAbove, rowHidden]), step, null, '/aware/manage/sites', 500, 500), undefined);
  assert.equal(resolve(page([]), step, null, '/aware/manage/sites', 500, 500), undefined);
  assert.equal(resolve(page([rowFirstVisible, rowSecondVisible]), step, null, '/aware/home', 500, 500), undefined);
});

test('NOT REACHABLE, compound, hover/keyboard, typing, save, and judging Sites steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['SITE-AUTO-027', 'Navigate to Spaces.'],
    ['SITE-AUTO-001', 'Sign in as a user with Sites view permission.'],
    ['SITE-AUTO-001', 'Wait for the Sites grid loading indicator to disappear.'],
    ['SITE-AUTO-001', 'Locate the Sites grid container.'],
    ['SITE-AUTO-001', 'Verify the grid header or supported empty state is rendered.'],
    ['SITE-AUTO-022', 'Interact with Search and Filter.'],
    ['SITE-AUTO-029', 'Enter the search value.'],
    ['SITE-AUTO-074', 'Double-click or repeatedly click Save.'],
    ['SITE-AUTO-076', 'Create the site.'],
    ['SITE-AUTO-107', 'Press Escape.'],
    ['SITE-AUTO-113', 'Confirm deletion.'],
    ['SITE-AUTO-134', 'Clear Photo and Created.'],
    ['SITE-AUTO-193', 'Open a row Quick Actions menu.']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should be manual`);
  }
});
