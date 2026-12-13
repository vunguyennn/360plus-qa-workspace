const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function control(id, visible = true) {
  return {
    innerText: '', getAttribute: name => name === 'data-testid' ? id : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 20, top: 20, right: 60, bottom: 50 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}
function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => selector === `[data-testid="${node.getAttribute('data-testid')}"]`),
    elementFromPoint: () => nodes[0], getElementById: () => null
  };
}

test('Encryption Key report navigation resolves only visible probed controls on appropriate routes', () => {
  for (const [id, text, target, destination] of [
    ['TC-ENCKEY-038', 'Click "Reports" in the application navigation.', 'sidebar-item-dropdown-reportsAnalytics', null],
    ['TC-ENCKEY-038', 'Click "Record Management" under "Audit Logs".', 'sidebar-item-link-_aware_reports-and-analytics_record-management', '/aware/reports-and-analytics/record-management'],
    ['TC-ENCKEY-039', 'Click "Device Forward" in the Reports & Analytics menu.', 'sidebar-item-link-_aware_reports-and-analytics_device-forwards', '/aware/reports-and-analytics/device-forwards']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(step.targets.length, 1);
    assert.equal(resolve(page([control(target)]), step, null, '/aware/manage/devices', 500, 500)?.left, 20);
    assert.equal(resolve(page([]), step, null, '/aware/manage/devices', 500, 500), undefined);
    assert.equal(resolve(page([control(target, false)]), step, null, '/aware/manage/devices', 500, 500), undefined);
    assert.equal(resolve(page([control(target)]), step, null, '/login', 500, 500), undefined);
    if (destination) {
      assert.equal(resolve(page([control(target)]), step, null, destination, 500, 500), undefined);
      assert.equal(resolve(page([control(target)]), step, null, destination + '/', 500, 500), undefined);
    }
    assert.equal(forStep({ id: 'UNRELATED-001', steps: [text] }, 0), undefined);
  }
});

test('unreachable and manual Encryption Key steps receive no new hint', () => {
  for (const [id, text] of [
    ['TC-ENCKEY-029', 'Click the row actions button "..." of "AI_QA_TEST_ENCKEY_FWD_TRK".'],
    ['TC-ENCKEY-041', 'Click the "Encryption" column header three times, looking at the list after each click.'],
    ['TC-ENCKEY-042', 'Click "Cancel" in the Devices panel.'],
    ['TC-ENCKEY-048', 'Click the role "Site Custom Admin" to expand it.'],
    ['TC-ENCKEY-048', 'Collapse the role.'],
    ['TC-ENCKEY-004', 'Type the Input key into "AES256 Encryption Key *".'],
    ['TC-ENCKEY-020', 'Click "Save" and wait until the spinner disappears.'],
    ['TC-ENCKEY-038', 'Look at its Additional Information.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
