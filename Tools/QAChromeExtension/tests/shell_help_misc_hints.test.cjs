const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function page(id) {
  const node = {
    innerText: '', getAttribute: name => name === 'data-testid' ? id : name === 'aria-label' ? 'Expand' : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }),
    contains(hit) { return hit === this; }
  };
  return {
    querySelectorAll: selector => id && selector === `[data-testid="${id}"]` ? [node] : [],
    elementFromPoint: () => node, getElementById: () => null
  };
}

test('shell hints resolve observed targets only in the intended route', () => {
  const cases = [
    ['Open Home', 'sidebar-item-link-_aware_home', '/aware/manage/users', '/aware/home'],
    ['Open Dashboards', 'sidebar-item-link-_aware_dashboards-list', '/aware/home', '/aware/dashboards-list'],
    ['Open Map', 'sidebar-item-link-_aware_map', '/aware/home', '/aware/map'],
    ['Open the main menu', 'primary-toolbar-toggle-compact-sidebar-button', '/aware/home', '/login'],
    ['Open dialog', 'manage-user-list-reset-pass-word-button', '/aware/manage/users', '/aware/home'],
    ['Open device quick actions', 'map-devices-device-actions-menu-button', '/aware/dashboards/dashboard/42/split-view', '/aware/dashboards-list']
  ];
  for (const [text, id, route, other] of cases) {
    const step = forStep({ id: 'SHELL-UI-AUTO-036', steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(id), step, null, route, 500, 500)?.left, 20, text);
    assert.equal(resolve(page(null), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page(id), step, null, other, 500, 500), undefined, text);
  }
});

test('unreachable, compound, and state-dependent shell steps receive no new hint', () => {
  for (const text of ['Open Workspace Settings > Documents > Resources', 'Open the Help menu > Resources',
    'Open it in a private window (signed out)', 'Open Main Menu > Favorites', 'Open again and click outside',
    'Open the dashboard', 'Open the widget as each role', 'Open large lists and reports',
    'Open an alert address', 'Open a live link and the live map', 'Send a chat message']) {
    assert.equal(forStep({ id: 'SHELL-UI-AUTO-036', steps: [text] }, 0), undefined, text);
  }
});
