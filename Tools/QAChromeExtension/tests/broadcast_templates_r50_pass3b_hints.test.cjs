const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
const template = '/aware/workspace-settings/templates/broadcasts';
const event = '/aware/alerts-center/broadcast-events/list';
function page(selector, visible = true) {
  const node = { getAttribute: () => null, closest: () => null, querySelector: () => null, matches: () => false,
    checkVisibility: () => visible, getBoundingClientRect: () => visible ? {left: 20, top: 20, right: 60, bottom: 50} : {left: 0, top: 0, right: 0, bottom: 0}, contains: x => x === node };
  return { querySelectorAll: s => s === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}
test('pass 3b controls resolve only when visible on their source route', () => {
  const cases = [
    ['Click "Workspace Settings" in the application navigation.', 'sidebar-item-dropdown-_aware_workspace-settings', event],
    ...['Click "Next" on the "Info" step.', 'Click "Next" on "Info".'].map(t => [t, 'settings-broadcast-event-dialog-next-button', template]),
    ...['Click "Next" on "Details".', 'Click "Next" on the "Details" step.'].map(t => [t, 'settings-broadcast-event-dialog-details-next-button', template]),
    ...['Click "Next" on "Recipients".', 'Click "Next" on the "Recipients" step.'].map(t => [t, 'settings-broadcast-event-dialog-recipients-next-button', template]),
    ['Click "Back" on "Details".', 'settings-broadcast-event-dialog-details-back-button', template],
    ...['Click "Back" on "Review".', 'Click "Back" to return to "Recipients".'].map(t => [t, 'settings-broadcast-event-dialog-review-back-button', template]),
    ...['Title', 'Subtitle', 'Message'].map(t => [`Open the token-insert control for "${t}".`, `settings-broadcast-event-dialog-details-${t.toLowerCase()}-token-button`, template]),
    ...[['Category','category'], ['Priority','priority'], ['Response Mode','response-mode']].map(([t, n]) => [`Open "${t}".`, `settings-broadcast-event-dialog-details-${n}-select`, template]),
    ['Open "Recipient List".', 'settings-broadcast-event-template-recipients-search-input', template],
    ...['Open "Broadcast Template".', 'Open the "Broadcast Template" dropdown between "Recipients" and "Title".', 'Open the "Broadcast Template" selector.', 'Open "Broadcast Template" again.'].map(t => [t, 'settings-broadcast-event-dialog-details-broadcast-template-select', event]),
    ['Click the "Start date" field', 'date-filter-range-start-input', template]
  ];
  for (const [text, id, route] of cases) {
    const hint = forStep({ id: 'TC-BTPL-001', steps: [text] }, 0);
    const selector = `[data-testid="${id}"]`;
    assert.ok(hint, text);
    assert.equal(resolve(page(selector), hint, null, route, 500, 500)?.left, 20, text);
    assert.equal(resolve(page('absent'), hint, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page(selector, false), hint, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page(selector), hint, null, '/aware/home', 500, 500), undefined, text);
    if (text.includes('Workspace Settings')) assert.equal(resolve(page(selector), hint, null, '/aware/workspace-settings', 500, 500), undefined);
  }
});
test('unprobed, compound, state-dependent and mutating steps remain manual', () => {
  for (const text of ['Select "Operational" from "Category".', 'Click "Next" on "Questionnaire".', 'Click "Next page" twice (paginator "11 - 15")', 'Open the items per page list and select "5"', 'Click in "Priority" and press the Backspace key.', 'Click "Next" on "Recipients" and zoom in on the Estimated Reach percentage and progress bar.', 'Select "AI_QA_TEST_TPL_20261112_ListSingle" in "Recipient List".']) {
    assert.equal(forStep({id:'TC-BTPL-001', steps:[text]}, 0), undefined, text);
  }
});
