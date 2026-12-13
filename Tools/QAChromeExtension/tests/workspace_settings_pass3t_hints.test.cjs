const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(id, visible = true) {
  const node = {
    getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => visible,
    getBoundingClientRect: () => ({ left: 10, top: 10, right: 50, bottom: 40 }),
    contains: hit => hit === node
  };
  return {
    querySelectorAll: selector => id && selector === `[data-testid="${id}"]` ? [node] : [],
    elementFromPoint: () => node, getElementById: () => null
  };
}

test('probed panels resolve only when visible on their source route', () => {
  for (const [id, text, target, route] of [
    ['001', 'Expand Date & Time', 'workspace-settings-general-date-time-panel', '/aware/workspace-settings/general'],
    ['011', 'Open Account > Preferences > Date & Time', 'user-detail-preferences-date-time-panel', '/aware/users/user/42/preferences'],
    ['023', 'Open Access Control > Customize Bookmarks', 'workspace-settings-project-management-bookmarks-panel', '/aware/workspace-settings/project-management']
  ]) {
    const step = forStep({ id: `WORKSPACE-SETTINGS-AUTO-${id}`, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(target), step, null, route, 500, 500)?.left, 10);
    assert.equal(resolve(page(), step, null, route, 500, 500), undefined);
    assert.equal(resolve(page(target, false), step, null, route, 500, 500), undefined);
    assert.equal(resolve(page(target), step, null, '/aware/home', 500, 500), undefined);
  }
  const account = forStep({ id: 'WORKSPACE-SETTINGS-AUTO-011', steps: ['Open Account > Preferences > Date & Time'] }, 0);
  assert.equal(resolve(page('user-detail-preferences-date-time-panel'), account, null, '/aware/users/user/999/preferences', 500, 500)?.left, 10);
  assert.equal(resolve(page('user-detail-preferences-date-time-panel'), account, null, '/aware/users/user/name/preferences', 500, 500), undefined);
});

test('compound, unreachable and manual actions stay without a hint', () => {
  for (const [id, text] of [
    ['005', 'Open Alerts, Common Stops, Events, History, LBS, Live Links, Logs, Stops, RF Survey reports'],
    ['007', 'Open History, Stops, Common Stops, LBS, Alerts, Events, Logs filters'],
    ['012', 'Open a rule > Step 3 > Advanced'],
    ['026', 'Open API Requests'],
    ['031', 'Open Manage > Devices > select device > Device Forward'],
    ['023', 'Rename and save'],
    ['008', 'Type 13 or 00 into a 12-hour time field'],
    ['010', 'Trigger a rule to the approved email']
  ]) assert.equal(forStep({ id: `WORKSPACE-SETTINGS-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
