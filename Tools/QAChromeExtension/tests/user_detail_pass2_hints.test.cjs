const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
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

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => {
      const testId = node.getAttribute('data-testid');
      return selector.split(',').some(part => part.includes(`data-testid="${testId}"`));
    }),
    elementFromPoint: () => nodes[0],
    getElementById: () => null
  };
}

// Pass 2 (deep) found no un-hinted step with a PROBED single-control target, so no new hints were added.
// These cases pin that the steps skipped as compound, state-dependent, NOT REACHABLE or judging stay manual.
test('User Detail pass 2: skipped steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const skipped = [
    'Navigate directly to U2 User Detail URL.',
    'Click Account avatar > Profile and > Preferences.',
    'Re-open U1 and click "Manage" in breadcrumb.',
    'Re-open U1 and click Home icon in breadcrumb.',
    'Navigate to Home, click the newly pinned shortcut in Favorites.',
    'Click "Cancel" on Profile.',
    'Click "OK" on Warning, then click "Cancel" on "Filters", then click "Profile" tab.',
    'Click header Select All (selects 1 direct role).',
    'Navigate to Page 2 ("11 - 12 of 12").',
    'Re-open -> click "Select All" -> click "OK".',
    'Open User Detail > Security tab and Add Role(s) to User modal.',
    'Navigate to Manage > Live Links.',
    'Click eye icon on Password* again.'
  ];
  for (const text of skipped) assert.equal(forStep({ id: 'TC-UD-999', steps: [text] }, 0), undefined, text);
});

test('User Detail existing hints still resolve on any user id and hide on the destination route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const menu = control('main-layout-quick-actions-button', '', 77);
  const step = forStep({ id: 'TC-UD-006', steps: ['Click top-right vertical ellipsis ("...").'] }, 0);
  assert.ok(step);
  assert.equal(resolve(page([menu]), step, null, '/aware/users/user/12345/security', 500, 500)?.left, 77);
  assert.equal(resolve(page([]), step, null, '/aware/users/user/12345/security', 500, 500), undefined);
  assert.equal(resolve(page([menu]), step, null, '/aware/manage/users', 500, 500), undefined);
});
