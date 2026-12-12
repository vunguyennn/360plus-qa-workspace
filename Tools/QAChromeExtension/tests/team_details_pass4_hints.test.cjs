const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function tab(name) {
  return { innerText: name, getAttribute: key => key === 'data-testid' ? 'teams-team-detail-tab-link' : null,
    closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 120, bottom: 50 }), contains(hit) { return hit === this; } };
}
function page(nodes) {
  return { querySelectorAll: selector => selector === '[data-testid="teams-team-detail-tab-link"]' ? nodes : [],
    elementFromPoint: () => nodes[0], getElementById: () => null };
}
test('existing Projects tab hint resolves when present on overview and hides on destination', () => {
  const hint = forStep({ id: 'TEAM-DETAILS-AUTO-489', steps: ['Select the Projects tab.'] }, 0);
  const target = tab('Project Plural Singu');
  assert.ok(hint);
  assert.equal(resolve(page([target]), hint, null, '/aware/teams/team/98765/overview', 500, 500)?.left, 20);
  assert.equal(resolve(page([]), hint, null, '/aware/teams/team/98765/overview', 500, 500), undefined);
  assert.equal(resolve(page([target]), hint, null, '/aware/teams/team/98765/projects', 500, 500), undefined);
});
test('state-dependent, unprobed and unreachable candidates remain manual', () => {
  for (const [id, instruction] of [
    ['TEAM-DETAILS-AUTO-489', 'Open Projects.'],
    ['TEAM-DETAILS-AUTO-025', 'Click the Team Singular Details panel header twice.'],
    ['TEAM-DETAILS-AUTO-047', 'Open Devices for Automation Empty Team.'],
    ['TEAM-DETAILS-AUTO-301', 'Open Quick Actions for the current data-driven device.'],
    ['TEAM-DETAILS-AUTO-114', 'Open Authorization.']
  ]) assert.equal(forStep({ id, steps: [instruction] }, 0), undefined, instruction);
});
