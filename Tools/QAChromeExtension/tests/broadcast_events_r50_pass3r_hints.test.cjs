const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const ctx = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), ctx);
const { forStep, resolve } = ctx.qaRunnerGuidedSteps;
const cases = [
  ...['Click Next to open Review', 'Next to Review', 'Click "Next" to open "Review".', 'Click "Next" to reach "Review".'].map(t => [t, '[data-testid="settings-broadcast-event-dialog-recipients-next-button"]']),
  ...['Click "Next" to open "Recipients".', 'Click "Next" to reach "Recipients".', 'Click Next to Recipients'].map(t => [t, '[data-testid="settings-broadcast-event-dialog-details-next-button"]']),
  ...['Select the "All" range.', 'Select "All" range.'].map(t => [t, 'button[aria-label="All"]']),
  ['Select Week', 'button[aria-label="Week"]'],
  ['Open More Actions', 'button[aria-label="More Actions"]'],
  ['Open the More menu at the top right', 'button[aria-label="More Actions"]']
];
function page(selector, present = true) {
  const node = {
    getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }),
    contains(hit) { return hit === this; }
  };
  return { querySelectorAll: s => present && s === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}
test('probed single controls resolve only on the list route and when present', () => {
  for (const [text, selector] of cases) {
    const step = forStep({ id: 'TC-BROADCAST-EVENTS-500', steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(selector), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500)?.left, 20, text);
    assert.equal(resolve(page(selector, false), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500), undefined, text);
    assert.equal(resolve(page(selector), step, null, '/aware/alerts-center/broadcast-events/456/history', 500, 500), undefined, text);
  }
});
test('state-dependent, compound and unreachable steps stay manual', () => {
  for (const text of ['Open Review', 'Click Next until Recipients is displayed', 'Go to page 2', 'Open Questionnaire', 'Open the row Quick Actions and click History', 'Click Respond to Broadcast (opens a new tab)']) {
    assert.equal(forStep({ id: 'TC-BROADCAST-EVENTS-500', steps: [text] }, 0), undefined, text);
  }
});
