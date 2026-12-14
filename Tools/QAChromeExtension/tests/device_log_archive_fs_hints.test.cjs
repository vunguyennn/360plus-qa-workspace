const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function node(text = '') { return { innerText: text, getAttribute: () => null, closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => true, getBoundingClientRect: () => ({ left: 10, top: 10, right: 50, bottom: 40 }), contains(hit) { return hit === this; } }; }
function page(selector, nodes) { return { querySelectorAll: s => s === selector ? nodes : [], elementFromPoint: () => nodes[0], getElementById: () => null }; }
test('probed single controls resolve on source routes only', () => {
  const cases = [
    ['Click the device "00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset" in the Devices list.', 'tbody tr', '00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset Active', '/aware/manage/devices', '/aware/devices/device/999/overview'],
    ['Click the device "00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset".', 'tbody tr', '00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset Active', '/aware/manage/devices', '/aware/devices/device/999/overview'],
    ['Click the row action button (more_vert, "Device logs action menu") on the first row.', 'button[data-testid="controls-device-logs-open-menu-button"]', '', '/aware/devices/device/999/log', '/aware/devices/device/999/overview'],
    ['Click the row action button (more_vert) on the first row.', 'button[data-testid="controls-device-logs-open-menu-button"]', '', '/aware/devices/device/999/log', '/aware/devices/device/999/overview'],
    ['Click the "+" (Add) button.', 'button[data-testid="permission-roles-security-roles-btn-add-trigger"]', '', '/aware/workspace-settings/security-roles', '/aware/workspace-settings/security-policies'],
    ['Click the team "New SVTeam".', 'tr[data-testid="manage-teams-list-row"]', 'New SVTeam Enabled', '/aware/manage/teams', '/aware/teams/team/999/overview']
  ];
  for (const [text, selector, name, route, other] of cases) {
    const step = forStep({ id: 'TC-DLA-001', steps: [text] }, 0); assert.ok(step, text);
    const target = node(name);
    assert.equal(resolve(page(selector, [target]), step, null, route, 500, 500)?.left, 10, text);
    assert.equal(resolve(page(selector, []), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page(selector, [target]), step, null, other, 500, 500), undefined, text);
  }
});
test('manual and unreachable candidates receive no hint', () => {
  for (const text of ['Click "Settings" in the application navigation.', 'Click the device "Vu CP00 iPhone 16 Pro".', 'Click "Restore" in the dialog.', 'Click the Undo control on the toast before it closes.', 'Click "Reports" in the application navigation, then click "Logs".', 'Click the row action button (more_vert) on the only row, then click "Restore".', 'Click the header "Description".', 'Open both files and find the first data row.']) assert.equal(forStep({ id: 'TC-DLA-001', steps: [text] }, 0), undefined, text);
});
