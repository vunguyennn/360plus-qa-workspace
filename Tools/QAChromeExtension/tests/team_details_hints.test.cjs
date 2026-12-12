const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = name => readFileSync(join(__dirname, '..', name), 'utf8');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  return context.qaRunnerGuidedSteps;
}

function control(testId, text = '', left = 10, options = {}) {
  const { aria = null, visible = true, top = 10, disabled = false } = options;
  return {
    innerText: text,
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-label' ? aria : name === 'aria-disabled' && disabled ? 'true' : null,
    closest: selector => disabled && selector.includes('aria-disabled') ? {} : null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible
      ? { left, top, right: left + 40, bottom: top + 30 }
      : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}

function matchesSelectorPart(node, rawPart) {
  const part = rawPart.trim();
  const constraints = [...part.matchAll(/data-testid(\^|\$)?="([^"]+)"/g)];
  if (!constraints.length) return /button|input/.test(part) && !node.getAttribute('data-testid');
  const value = node.getAttribute('data-testid') ?? '';
  return constraints.every(([, op, expected]) =>
    op === '^' ? value.startsWith(expected) : op === '$' ? value.endsWith(expected) : value === expected
  );
}

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node =>
      selector.split(',').some(part => matchesSelectorPart(node, part))
    ),
    elementFromPoint(x, y) {
      return nodes.find(node => {
        const b = node.getBoundingClientRect();
        return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

test('Team Details probed controls resolve only in their route scopes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['Navigate to Spaces from the main menu.', 'sidebar-item-link-_aware_manage_teams', '', '/aware/home', '/aware/manage/teams'],
    ...[['Select the Devices tab.', 'Devices', 'devices'], ['Open the Devices tab.', 'Devices', 'devices'],
      ['Navigate to the Devices tab.', 'Devices', 'devices'], ['Select the Projects tab.', 'Project Plural Singu', 'projects'],
      ['Select the AD Groups tab.', 'AD Groups', 'ad_groups'], ['Select the Members tab.', 'Members Plural', 'security']]
      .map(([text, name, route]) => [text, 'teams-team-detail-tab-link', name, '/aware/teams/team/987/overview', '/aware/teams/team/987/' + route]),
    ...[['Select Camera.', 'Camera'], ['Open New Camera.', 'Camera'], ['Select Smartphone.', 'Smartphone'],
      ['Select Smartwatch.', 'Smartwatch'], ['Select Tracker.', 'Tracker / LBS'],
      ['Open Smartphone from the creation menu.', 'Smartphone'], ['Open New Smartphone.', 'Smartphone'],
      ['Open Smartwatch from the creation menu.', 'Smartwatch'], ['Open New Smartwatch.', 'Smartwatch'],
      ['Open Tracker from the creation menu.', 'Tracker / LBS'], ['Open New Tracker.', 'Tracker / LBS']]
      .map(([text, name]) => [text, 'aware-device-list-on-add-device-button', name, '/aware/teams/team/987/devices', '/aware/teams/team/987/overview'])
  ];
  for (const [text, id, name, route, other] of cases) {
    const step = forStep({ id: 'TEAM-DETAILS-AUTO-001', steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page([control(id, name, 120)]), step, null, route, 500, 500)?.left, 120, text);
    assert.equal(resolve(page([]), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page([control(id, name, 120)]), step, null, other, 500, 500), undefined, text);
    assert.equal(resolve(page([control(id, name, 120, { visible: false })]), step, null, route, 500, 500), undefined, text);
  }
});

test('unreachable and compound Team Details steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of ['Open the Team named Team Test.', 'Open the direct URL for Team Test.',
    'Navigate to Spaces and open Team Test.', 'Click Cameras and then Trackers.',
    'Open the menu and press Escape.', 'Click the plus button twice quickly.',
    'Open New Camera and complete valid Details and Credentials.', 'Open Devices for Automation Empty Team.']) {
    assert.equal(forStep({ id: 'TEAM-DETAILS-AUTO-001', steps: [text] }, 0), undefined, text);
  }
});
