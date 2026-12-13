const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

test('Live Links navigation points to the probed link only before arrival', () => {
  const step = forStep({ id: 'TC-UD-086', steps: ['Navigate to Manage > Live Links.'] }, 0);
  assert.ok(step);
  const node = {
    getAttribute: name => name === 'data-testid' ? 'sidebar-item-link-_aware_manage_live-links' : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 90, top: 20, right: 130, bottom: 50 }),
    contains(hit) { return hit === this; }
  };
  const page = nodes => ({
    querySelectorAll: selector => selector === '[data-testid="sidebar-item-link-_aware_manage_live-links"]' ? nodes : [],
    elementFromPoint: () => nodes[0], getElementById: () => null
  });
  assert.equal(resolve(page([node]), step, null, '/aware/home', 500, 500)?.left, 90);
  assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([node]), step, null, '/aware/manage/live-links', 500, 500), undefined);
  assert.equal(resolve(page([node]), step, null, '/aware/manage/live-links/', 500, 500), undefined);
  assert.equal(resolve(page([node]), step, null, '/login', 500, 500), undefined);
});

test('unreachable, compound, state-dependent and judging candidates stay manual', () => {
  const cases = [
    ['TC-UD-004', 'Navigate directly to U2 User Detail URL.'],
    ['TC-UD-006', 'Navigate to Home, click the newly pinned shortcut in Favorites.'],
    ['TC-UD-007', 'Click "Cancel" on Profile.'],
    ['TC-UD-042', 'Click eye icon on Password* again.'],
    ['TC-UD-063', 'Click Clear (X) on Time Zone*.'],
    ['TC-UD-090', 'Open Manage > Users > U_empty > Security tab.'],
    ['TC-UD-102', 'Click header Select All (selects 1 direct role).'],
    ['TC-UD-105', 'Navigate to Page 2 ("11 - 12 of 12").'],
    ['TC-UD-105', 'Click a column header to sort filtered results.'],
    ['TC-UD-124', 'Open Manage > Users > Admin A > Security tab.'],
    ['TC-UD-126', 'Open Security tab with all 7 data columns visible.'],
    ['TC-UD-133', 'Navigate to Page 2 ("11 - 11 of 11").']
  ];
  for (const [id, text] of cases) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text}`);
  }
});
