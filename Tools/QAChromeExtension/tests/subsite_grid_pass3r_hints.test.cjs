const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function control(top, visible = true) {
  return {
    innerText: '',
    getAttribute: name => name === 'data-testid' ? 'subsite-list-button-quick-actions' : null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 120, top, right: 160, bottom: top + 30 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}
function page(nodes) {
  return {
    querySelectorAll: selector => selector === '[data-testid="subsite-list-button-quick-actions"]' ? nodes : [],
    elementFromPoint: (x, y) => nodes.find(n => { const b = n.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; }),
    getElementById: () => null
  };
}

test('row Quick Actions hint resolves the first visible row only on the Subsite grid', () => {
  for (const id of ['SUBSITE-AUTO-196', 'SUBSITE-AUTO-189']) {
    const step = forStep({ id, steps: ['Open Quick Actions on a row.'] }, 0);
    assert.ok(step);
    const hidden = control(20, false), first = control(80), second = control(140);
    assert.equal(resolve(page([hidden, first, second]), step, null, '/aware/manage/subsites', 500, 500)?.top, 80);
    assert.equal(resolve(page([]), step, null, '/aware/manage/subsites', 500, 500), undefined);
    assert.equal(resolve(page([hidden]), step, null, '/aware/manage/subsites', 500, 500), undefined);
    assert.equal(resolve(page([first]), step, null, '/aware/subsites/subsite/123/overview', 500, 500), undefined);
    assert.equal(resolve(page([first]), step, null, '/aware/manage/sites', 500, 500), undefined);
  }
});

test('unreachable and state-dependent candidate steps remain manual', () => {
  for (const [id, text] of [
    ['SUBSITE-AUTO-001', 'Navigate to Workspace Settings > Labels.'],
    ['SUBSITE-AUTO-001', 'Open the New Subsite dialog when required.'],
    ['SUBSITE-AUTO-030', 'Open the direct Subsite grid URL.'],
    ['SUBSITE-AUTO-205', 'Go to page 2.'],
    ['SUBSITE-AUTO-228', 'Open Quick Actions for the Subsite containing Devices.'],
    ['SUBSITE-AUTO-178', 'Click the Subsite Name header until ascending is active.'],
    ['SUBSITE-AUTO-194', 'Open Quick Actions on the result.'],
    ['SUBSITE-AUTO-195', 'Open Quick Actions on the first row.'],
    ['SUBSITE-AUTO-252', 'Open Quick Actions on the result.'],
    ['SUBSITE-AUTO-252', 'Enter `Subsite Test` in search.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text}`);
});
