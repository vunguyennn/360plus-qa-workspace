const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function page(selector, visible = true) {
  const node = { innerText: '', getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 10, top: 10, right: 50, bottom: 40 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; } };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}
const role = '[data-testid="assigned-user-role-select"]';
const cases = [
  ['Open Filters.', 'TEAM-DETAILS-AUTO-667', '[data-testid="aware-device-list-filter-toggle-button"]', ['devices']],
  ['Open Role in a workspace with a custom role.', 'TEAM-DETAILS-AUTO-519', role, ['ad_groups', 'security']],
  ['Open Role in a workspace with custom roles.', 'TEAM-DETAILS-AUTO-546', role, ['ad_groups', 'security']]
];
test('deep Team Details controls resolve only when present, visible and on their routes', () => {
  for (const [text, caseId, selector, areas] of cases) {
    const step = forStep({ id: caseId, steps: ['', text] }, 1);
    assert.ok(step, text);
    assert.equal(step.targets[0].selector, selector, text);
    for (const area of areas) for (const id of [42, 987]) {
      const route = '/aware/teams/team/' + id + '/' + area;
      assert.equal(resolve(page(selector), step, null, route, 500, 500)?.left, 10, text);
      assert.equal(resolve(page('absent'), step, null, route, 500, 500), undefined, text);
      assert.equal(resolve(page(selector, false), step, null, route, 500, 500), undefined, text);
      assert.equal(resolve(page(selector), step, null, '/aware/teams/team/' + id + '/overview', 500, 500), undefined, text);
    }
  }
});
test('deep hints stay inside the Team Details workbook', () => {
  for (const [text] of cases) assert.equal(forStep({ id: 'SITE-XX-001', steps: [text] }, 0), undefined, text);
});
test('manual and unprobed Team Details steps stay without a hint', () => {
  for (const text of ['Open Device Template.', 'Open row Quick Actions.', 'Open Projects.', 'Select the Overview tab.',
    'Select Latitude/Longitude.', 'Select Address.', 'Select a Last Reported chip.', 'Select Active and Inactive.',
    'Select one row checkbox.', 'Open Credentials.', 'Open the Delivery Method dropdown.', 'Select one user.',
    'Open Quick Actions for the data-driven device.', 'Open the Team named Team Test.', 'Select Email delivery.']) {
    assert.equal(forStep({ id: 'TEAM-DETAILS-AUTO-300', steps: [text] }, 0), undefined, text);
  }
});
