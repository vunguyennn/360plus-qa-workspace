const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function node(testId, text = '', visible = true) {
  return { innerText: text, getAttribute: name => name === 'data-testid' ? testId : null, closest: () => null,
    matches: () => false, querySelector: () => null, checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 10, top: 10, right: 50, bottom: 40 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; } };
}
// A page that answers only the exact selector string, returning the given nodes.
function page(selector, nodes) {
  const first = nodes[0];
  return { querySelectorAll: query => query === selector ? nodes : [], elementFromPoint: () => first, getElementById: () => null };
}
const T = id => '[data-testid="' + id + '"]';
const dialogRe = ['devices'];
// [text, selector, node text, areas where it resolves]
const cases = [
  ['Click the plus button.', 'button' + T('aware-device-list-create-device-menu-button'), '', ['devices']],
  ['Click the blue plus button.', 'button' + T('aware-device-list-create-device-menu-button'), '', ['devices']],
  ['Click Filter.', 'button' + T('aware-device-list-filter-toggle-button'), 'Filter', ['devices']],
  ['Click All Devices.', 'div' + T('aware-device-list-quick-filter-card'), '195 All Devices', ['devices']],
  ['Click Cameras.', 'div' + T('aware-device-list-quick-filter-card'), '1 Cameras', ['devices']],
  ['Click Smartphones.', 'div' + T('aware-device-list-quick-filter-card'), '80 Smartphones', ['devices']],
  ['Click Smartwatches.', 'div' + T('aware-device-list-quick-filter-card'), '12 Smartwatches', ['devices']],
  ['Click Trackers.', 'div' + T('aware-device-list-quick-filter-card'), '73 Trackers', ['devices']],
  ['Open Reports.', T('aware-device-list-reports-menu-menu-button'), 'Reports', ['devices']],
  ['Select Move Device.', T('aware-device-list-move-device-or-map-button'), 'Move Device', ['devices']],
  ['Open Move Device.', T('aware-device-list-move-device-or-map-button'), 'Move Device', ['devices']],
  ...['History', 'Stops', 'Events', 'Alerts', 'Logs', 'Location Based Services', 'Live Links'].map(label =>
    ['Select ' + label + '.', T('aware-device-list-open-device-report-in-new-tab-button'), label, ['devices']]),
  ['Open the Frequency dropdown.', 'mat-select' + T('manage-dialogs-forward-device-frequency-select'), '', ['devices']],
  ['Open the Format dropdown.', 'mat-select' + T('manage-dialogs-forward-device-format-select'), '', ['devices']],
  ['Open the Device Forward Template dropdown.', 'mat-select' + T('manage-dialogs-forward-device-mat-select'), '', ['devices']],
  ...[1, 2, 3, 4, 5].flatMap(n => [['Click the Forward ' + n + ' tab.'], ['Open Forward ' + n + '.']].map(([text]) =>
    [text, 'mat-dialog-container [role="tab"]', 'Forward ' + n, ['devices']])),
  ...['Remote Server', 'Web Service', 'XML', 'JSON', 'CSV', 'Cursor on Target TAK', 'Every Fix', '10 Seconds', '30 Seconds',
    '1 Minute', '5 Minutes', '10 Minutes', '30 Minutes', '1 Hour', '8 Hours', '1 Day', '1 Week'].map(label =>
    ['Select ' + label + '.', 'mat-option', label, ['devices']]),
  ['Click New Project.', 'button' + T('project-list-toolbar-create-project-button'), '', ['projects']],
  ['Click Add User.', 'button' + T('teams-team-detail-security-on-add-user-button'), '', ['security']],
  ['Click Spaces in the breadcrumb.', 'a' + T('breadcrumbs-link-/aware/manage/teams'), 'Teams', ['overview', 'devices', 'projects', 'security']],
  ['Click the configured plural breadcrumb segment.', 'a' + T('breadcrumbs-link-/aware/manage/teams'), 'Teams', ['overview', 'devices']]
];

test('Team Details pass 3 controls resolve on their team routes, any record id', () => {
  for (const [text, selector, label, areas] of cases) {
    const step = forStep({ id: 'TEAM-DETAILS-AUTO-123', steps: ['x', text] }, 1);
    assert.ok(step, text);
    for (const area of areas) for (const id of [42, 987654]) {
      const route = '/aware/teams/team/' + id + '/' + area;
      assert.equal(resolve(page(selector, [node('t', label)]), step, null, route, 500, 500)?.left, 10, text + ' ' + route);
      assert.equal(resolve(page('absent', [node('t', label)]), step, null, route, 500, 500), undefined, text + ' absent');
      assert.equal(resolve(page(selector, [node('t', label, false)]), step, null, route, 500, 500), undefined, text + ' hidden');
    }
  }
});

test('Team Details pass 3 hints stay off other routes and other workbooks', () => {
  for (const [text, selector, label, areas] of cases) {
    const step = forStep({ id: 'TEAM-DETAILS-AUTO-123', steps: [text] }, 0);
    for (const other of ['/aware/manage/teams', '/aware/sites/site/42/devices', '/aware/subsites/subsite/42/devices'])
      assert.equal(resolve(page(selector, [node('t', label)]), step, null, other, 500, 500), undefined, text + ' ' + other);
    if (!/breadcrumb/.test(text)) {
      const wrong = ['overview', 'devices', 'projects', 'security', 'ad_groups'].filter(area => !areas.includes(area))[0];
      assert.equal(resolve(page(selector, [node('t', label)]), step, null, '/aware/teams/team/42/' + wrong, 500, 500), undefined, text + ' ' + wrong);
    }
    for (const id of ['SITE-DETAILS-AUTO-001', 'TEAM-AUTO-001', 'SUBSITE-DETAILS-AUTO-001'])
      assert.notEqual(forStep({ id, steps: [text] }, 0), step, text + ' ' + id);
  }
});

test('report button and card names are matched exactly, not by prefix of other items', () => {
  const step = forStep({ id: 'TEAM-DETAILS-AUTO-123', steps: ['Select Events.'] }, 0);
  const sel = T('aware-device-list-open-device-report-in-new-tab-button');
  assert.equal(resolve(page(sel, [node('t', 'Live Links')]), step, null, '/aware/teams/team/9/devices', 500, 500), undefined);
  const card = forStep({ id: 'TEAM-DETAILS-AUTO-123', steps: ['Click Cameras.'] }, 0);
  assert.equal(resolve(page('div' + T('aware-device-list-quick-filter-card'), [node('t', '195 All Devices')]), card, null, '/aware/teams/team/9/devices', 500, 500), undefined);
});

test('manual, mutating and previously pinned Team Details steps stay without a specific pass 3 hint', () => {
  for (const text of ['Open the Team named Team Test.', 'Navigate to Spaces and open Team Test.', 'Open Quick Actions and select Device Forward.',
    'Open Quick Actions for the data-driven device.', 'Open row Quick Actions.', 'Select Archive.', 'Select Delete Metadata.',
    'Select Merge when supported.', 'Click Activate Forward 1.', 'Click Deactivate.', 'Click Delete.', 'Select the row checkbox.',
    'Click the plus button twice quickly.', 'Click Cameras and then Trackers.', 'Open the Delivery Method dropdown.',
    'Select Email delivery.', 'Select XML and 1 Minute.', 'Select Yes.', 'Select Credentials.', 'Click Device Name until ascending.']) {
    const step = forStep({ id: 'TEAM-DETAILS-AUTO-300', steps: [text] }, 0);
    assert.ok(!step || !JSON.stringify(step.targets.map(t => t.selector)).includes('data-testid'), text);
  }
});
