const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
const node = (testid, top = 30) => ({
  innerText: '', getAttribute: name => name === 'data-testid' ? testid : null,
  closest: () => null, matches: () => false, querySelector: () => null,
  checkVisibility: () => true,
  getBoundingClientRect: () => ({ left: 20, top, right: 60, bottom: top + 30 }),
  contains(hit) { return hit === this; }
});
const page = (selector, nodes) => ({
  querySelectorAll: s => s === selector ? nodes : [],
  elementFromPoint: (x, y) => nodes.find(n => { const b = n.getBoundingClientRect(); return y >= b.top && y <= b.bottom; }) || nodes[0],
  getElementById: () => null
});
const cases = [
  ['Open Quick Actions for row 1.', 'site-list-button-open-actions', 'SITE-AUTO-105'],
  ['Select Photo.', 'menu-columns-column-checkbox-photo', 'SITE-AUTO-132'],
  ['Select Select All.', 'menu-columns-select-all-checkbox', 'SITE-AUTO-133']
];
for (const [text, testid, id] of cases) {
  test(`pass 3 fs hint "${text}" resolves only on the Sites grid`, () => {
    const selector = `[data-testid="${testid}"]`;
    const hint = forStep({ id, steps: [text] }, 0);
    assert.ok(hint);
    assert.equal(resolve(page(selector, [node(testid)]), hint, null, '/aware/manage/sites', 500, 500)?.left, 20);
    assert.equal(resolve(page(selector, []), hint, null, '/aware/manage/sites', 500, 500), undefined);
    assert.equal(resolve(page(selector, [node(testid)]), hint, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page(selector, [node(testid)]), hint, null, '/aware/sites/site/123/overview', 500, 500), undefined);
    assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: [text] }, 0)?.targets?.[0]?.selector === selector, false);
  });
}
test('row 1 hint targets the first visible row only', () => {
  const sel = '[data-testid="site-list-button-open-actions"]';
  const hint = forStep({ id: 'SITE-AUTO-105', steps: ['Open Quick Actions for row 1.'] }, 0);
  const first = node('site-list-button-open-actions', 30), second = node('site-list-button-open-actions', 100);
  assert.equal(resolve(page(sel, [first, second]), hint, null, '/aware/manage/sites', 500, 500)?.top, 30);
});
test('remaining pass 3 fs Sites steps stay manual', () => {
  for (const [id, text] of [
    ['SITE-AUTO-105', 'Open Quick Actions for row 2.'],
    ['SITE-AUTO-110', 'Open Action Target More Actions.'],
    ['SITE-AUTO-111', 'Open More Actions for the target site.'],
    ['SITE-AUTO-186', 'Navigate to a later page.'],
    ['SITE-AUTO-174', 'Navigate to page 3.'],
    ['SITE-AUTO-191', 'Open the direct Sites URL.'],
    ['SITE-AUTO-162', 'Click Site Name header until ascending.'],
    ['SITE-AUTO-163', 'Click Site Name header until descending.'],
    ['SITE-AUTO-163', 'Click again and reread.'],
    ['SITE-AUTO-152', 'Select start date.'],
    ['SITE-AUTO-120', 'Select a row.'],
    ['SITE-AUTO-120', 'Select Site Alpha.'],
    ['SITE-AUTO-120', 'Open Sites as Role A and record actions.'],
    ['SITE-AUTO-027', 'Navigate to Spaces.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
