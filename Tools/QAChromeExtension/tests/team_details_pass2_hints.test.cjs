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
    getBoundingClientRect: () => visible ? {left: 10, top: 10, right: 50, bottom: 40} : {left: 0, top: 0, right: 0, bottom: 0},
    contains(hit) { return hit === this; } };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}
test('second-pass controls resolve only when present, visible and on their observed routes', () => {
  const cases = [
    ...[['Select Less Than.', 'controls-last-reported-less-than-action'], ['Select More Than.', 'controls-last-reported-more-than-action'],
      ['Select Active.', 'controls-advanced-filter-active-action'], ['Select Inactive.', 'controls-advanced-filter-inactive-action'],
      ['Select Archived.', 'controls-advanced-filter-archived-action'], ['Select Deleted.', 'controls-advanced-filter-deleted-action'],
      ['Select Forwarded.', 'controls-shared-and-forwarded-filter-forwarded-action'], ['Select Shared.', 'controls-shared-and-forwarded-filter-shared-action'],
      ['Open Tracker Models.', 'custom-select-input-trigger'], ['Open Marker Icon.', 'marker-picker-select'], ['Open Model.', 'kmi-multi-select-text-input']]
      .map(([text, id]) => [text, '[data-testid="' + id + '"]', 'devices']),
    ['Select Innova PR500/510.', '[data-testid="kmi-multi-select-autocomplete-option"][val="Innova PR500/510"]', 'devices'],
    ['Open New Project.', '[data-testid="project-list-toolbar-create-project-button"]', 'projects'],
    ['Open Role.', '[data-testid="assigned-user-role-select"]', 'ad_groups'],
    ['Open Role.', '[data-testid="assigned-user-role-select"]', 'security'],
    ['Open autocomplete.', '[data-testid="controls-user-picker-add-user-input"]', 'security'],
    ['Open Show/Hide Columns.', '[data-testid="menu-columns-open-button"]', 'security'],
    ['Open App Name.', 'mat-dialog-container mat-select[formcontrolname="phoneAppInvite"]', 'devices', 'TEAM-DETAILS-AUTO-176']
  ];
  for (const [text, selector, area, caseId] of cases) {
    const index = text === 'Select Innova PR500/510.' ? 5 : 0;
    const steps = Array(index).fill(''); steps.push(text);
    const step = forStep({ id: caseId || 'TEAM-DETAILS-AUTO-206', steps }, index);
    assert.ok(step, text);
    for (const id of [42, 987]) {
      const route = '/aware/teams/team/' + id + '/' + area;
      assert.equal(resolve(page(selector), step, null, route, 500, 500)?.left, 10, text);
      assert.equal(resolve(page('absent'), step, null, route, 500, 500), undefined, text);
      assert.equal(resolve(page(selector, false), step, null, route, 500, 500), undefined, text);
      assert.equal(resolve(page(selector), step, null, '/aware/teams/team/' + id + '/overview', 500, 500), undefined, text);
    }
  }
});
test('unobserved, compound, checked-state and context-dependent steps stay manual', () => {
  for (const [id, text, index] of [
    ['TEAM-DETAILS-AUTO-154', 'Open App Name.', 0],
    ['TEAM-DETAILS-AUTO-158', 'Open Device Template.', 0],
    ['TEAM-DETAILS-AUTO-206', 'Select Innova PR500/510.', 6],
    ['TEAM-DETAILS-AUTO-001', 'Open the Team named Team Test.', 0],
    ['TEAM-DETAILS-AUTO-001', 'Click Cameras and then Trackers.', 0],
    ['TEAM-DETAILS-AUTO-001', 'Select one row checkbox.', 0],
    ['TEAM-DETAILS-AUTO-001', 'Open the menu and press Escape.', 0]
  ]) {
    const steps = Array(index).fill(''); steps.push(text);
    assert.equal(forStep({ id, steps }, index), undefined, text);
  }
});
