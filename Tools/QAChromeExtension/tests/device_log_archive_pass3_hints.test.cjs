const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function control(id, visible = true) {
  return { getAttribute: name => name === 'data-testid' ? id : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 10, top: 10, right: 50, bottom: 40 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(node) { return node === this; } };
}
function page(nodes) {
  return { querySelectorAll: selector => nodes.filter(node => selector === `[data-testid="${node.getAttribute('data-testid')}"]`),
    elementFromPoint: () => nodes[0], getElementById: () => null };
}
test('probed filter controls resolve only on a device log route when visible', () => {
  for (const [instruction, id] of [
    ['Click "Clear" in the Status group of the Filters panel.', 'device-logs-status-clear-button'],
    ['Click "Clear" in the Status group.', 'device-logs-status-clear-button'],
    ['Click "Clear All" in the Filters panel.', 'controls-device-logs-clear-filter-table-button']
  ]) {
    const step = forStep({ id: 'TC-DLA-002', steps: [instruction] }, 0);
    assert.ok(step, instruction);
    for (const path of ['/aware/devices/device/123/log', '/aware/devices/device/987/log/']) {
      assert.equal(resolve(page([control(id)]), step, null, path, 500, 500)?.left, 10);
      assert.equal(resolve(page([]), step, null, path, 500, 500), undefined);
      assert.equal(resolve(page([control(id, false)]), step, null, path, 500, 500), undefined);
    }
    for (const path of ['/aware/devices/device/123/overview', '/aware/manage/devices', '/aware/devices/device/no/log'])
      assert.equal(resolve(page([control(id)]), step, null, path, 500, 500), undefined);
    assert.equal(forStep({ id: 'OTHER-002', steps: [instruction] }, 0), undefined);
  }
});
test('unreachable and manual actions remain without a hint', () => {
  for (const instruction of [
    'Click the row action button (more_vert) on the first row.',
    'Click "Clear" in the Date Range group.', 'Click "Restore" in the dialog.',
    'Hover over the header checkbox of the grid.',
    'Click the row action button (more_vert) on the first row, then click "Archive".',
    'Tick the checkbox of the first row.', 'Look at the icons in the toolbar above the grid.'
  ]) assert.equal(forStep({ id: 'TC-DLA-002', steps: [instruction] }, 0), undefined, instruction);
});
