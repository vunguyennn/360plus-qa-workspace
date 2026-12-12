const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function control(id, visible = true) {
  return { innerText: '', getAttribute: name => name === 'data-testid' ? id : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 20, top: 20, right: 60, bottom: 50 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; } };
}
function page(nodes) {
  return { querySelectorAll: selector => nodes.filter(n => selector === `[data-testid="${n.getAttribute('data-testid')}"]`),
    elementFromPoint: () => nodes[0], getElementById: () => null };
}
test('probed controls resolve only when visible on a subsite Devices route', () => {
  for (const [id, text, target] of [
    ['SUBSITE-DETAILS-AUTO-055', 'Open the New Device menu.', 'aware-device-list-create-device-menu-button'],
    ['SUBSITE-DETAILS-AUTO-065', 'Open the Marker Color dropdown.', 'kmi-color-picker-select'],
    ['SUBSITE-DETAILS-AUTO-081', 'Open the Marker Icon dropdown.', 'marker-picker-select']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page([control(target)]), step, null, '/aware/subsites/subsite/42/devices', 500, 500)?.left, 20);
    assert.equal(resolve(page([]), step, null, '/aware/subsites/subsite/42/devices', 500, 500), undefined);
    assert.equal(resolve(page([control(target, false)]), step, null, '/aware/subsites/subsite/42/devices', 500, 500), undefined);
    assert.equal(resolve(page([control(target)]), step, null, '/aware/subsites/subsite/42/overview', 500, 500), undefined);
    assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: [text] }, 0), undefined);
  }
});
test('unreachable and compound instructions remain manual', () => {
  for (const text of ['Open Map Elements by the tab or direct URL when possible.', 'Open Meet These Conditions.']) {
    assert.equal(forStep({ id: 'SUBSITE-DETAILS-AUTO-999', steps: [text] }, 0), undefined, text);
  }
});

