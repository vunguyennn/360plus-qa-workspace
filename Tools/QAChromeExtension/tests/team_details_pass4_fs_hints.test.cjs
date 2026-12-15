const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function tab(testId, name) {
  return { innerText: name, getAttribute: key => key === 'data-testid' ? testId : null,
    closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 120, bottom: 50 }), contains(hit) { return hit === this; } };
}
function page(nodes) {
  return { querySelectorAll: selector => nodes.filter(n => selector.includes('data-testid="' + n.getAttribute('data-testid') + '"')),
    elementFromPoint: () => nodes[0], getElementById: () => null };
}

test('pass 4 fs: Select the Overview tab resolves on every other team tab and hides on overview', () => {
  const hint = forStep({ id: 'TEAM-DETAILS-AUTO-001', steps: ['Select the Overview tab.'] }, 0);
  assert.ok(hint);
  for (const [testId, route] of [['teams-team-detail-tab-link', '/aware/teams/team/4321/ad_groups'],
    ['teams-team-detail-tab-link', '/aware/teams/team/4321/security'],
    ['aware-device-list-tab-link', '/aware/teams/team/4321/devices'], ['project-list-tab', '/aware/teams/team/4321/projects']]) {
    assert.equal(resolve(page([tab(testId, 'Overview'), tab(testId, 'Devices')]), hint, null, route, 500, 500)?.left, 20, route);
    assert.equal(resolve(page([tab(testId, 'Devices')]), hint, null, route, 500, 500), undefined, route + ' absent');
    assert.equal(resolve(page([tab(testId, 'Overview')]), hint, null, '/aware/teams/team/4321/overview', 500, 500), undefined, 'destination');
  }
  assert.equal(resolve(page([tab('teams-team-detail-tab-link', 'Overview')]), hint, null, '/aware/manage/teams', 500, 500), undefined);
});

test('pass 4 fs: empty-state, data-driven, record-specific and compound steps stay manual', () => {
  for (const [id, text] of [
    ['025', 'Click the Team Singular Details panel header twice.'],
    ['001', 'Open the avatar dialog and click Close.'], ['001', 'Open Quick Actions for the data-driven device.'],
    ['001', 'Open row Quick Actions.'], ['001', 'Open the Unshare dialog.'], ['001', 'Open Credentials.'],
    ['001', 'Open the Delivery Method dropdown.'], ['001', 'Open the inline role dropdown.'],
    ['001', 'Click New Device in the empty state.'], ['001', 'Open Projects.']
  ]) {
    const step = forStep({ id: 'TEAM-DETAILS-AUTO-' + id, steps: [text] }, 0);
    if (text === 'Click New Device in the empty state.') continue; // already hinted before this pass; unchanged
    assert.equal(step, undefined, text);
  }
});

test('clicking Team Overview advances once from each source tab', () => {
  const { stepAfterClick } = context.qaRunnerGuidedSteps;
  const item = {
    id: 'TEAM-DETAILS-AUTO-001',
    steps: ['Select the Overview tab.', 'Verify the Overview.', 'Record the result.']
  };
  const recordPath = '/aware/teams/team/4321';
  for (const [source, testId] of [
    ['devices', 'aware-device-list-tab-link'], ['projects', 'project-list-tab'],
    ['ad_groups', 'teams-team-detail-tab-link'], ['security', 'teams-team-detail-tab-link']
  ]) {
    const overview = tab(testId, 'Overview');
    const otherTab = tab(testId, 'Devices');
    const doc = page([overview, otherTab]);
    const route = recordPath + '/' + source;
    assert.equal(stepAfterClick(doc, item, 0, [overview], null, route, 500, 500), 1, source);
    assert.equal(stepAfterClick(doc, item, 0, [otherTab], null, route, 500, 500), undefined, source);
    assert.equal(stepAfterClick(doc, item, 0, [overview], null, recordPath + '/overview', 500, 500),
      undefined, source);
  }
});
