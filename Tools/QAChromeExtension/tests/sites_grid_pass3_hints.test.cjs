const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
const target = {
  innerText: '', getAttribute: name => name === 'data-testid' ? 'site-list-button-open-actions' : null,
  closest: () => null, matches: () => false, querySelector: () => null,
  checkVisibility: () => true,
  getBoundingClientRect: () => ({ left: 20, top: 30, right: 60, bottom: 60 }),
  contains(hit) { return hit === this; }
};
const page = nodes => ({
  querySelectorAll: selector => selector === '[data-testid="site-list-button-open-actions"]' ? nodes : [],
  elementFromPoint: () => nodes[0], getElementById: () => null
});
test('pass 3 row menu resolves only when present on the Sites grid', () => {
  const hint = forStep({ id: 'SITE-AUTO-109', steps: ['Open a row menu.'] }, 0);
  assert.ok(hint);
  assert.equal(resolve(page([target]), hint, null, '/aware/manage/sites', 500, 500)?.left, 20);
  assert.equal(resolve(page([]), hint, null, '/aware/manage/sites', 500, 500), undefined);
  assert.equal(resolve(page([target]), hint, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([target]), hint, null, '/aware/sites/site/123/overview', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-AUTO-109', steps: ['Open a row menu.'] }, 0), undefined);
});
test('state-dependent and unprobed pass 3 steps remain manual', () => {
  for (const [id, text] of [
    ['SITE-AUTO-111', 'Open More Actions for the target site.'],
    ['SITE-AUTO-152', 'Select start date.'],
    ['SITE-AUTO-152', 'Select end date that fewer than start date.'],
    ['SITE-AUTO-174', 'Navigate to page 3.'],
    ['SITE-AUTO-105', 'Open Quick Actions for row 2.'],
    ['SITE-AUTO-191', 'Open the direct Sites URL.'],
    ['SITE-AUTO-162', 'Click Site Name header until ascending.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
