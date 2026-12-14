const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
  return context.qaRunnerGuidedSteps;
}

function button(testId, left = 100, visible = true) {
  return {
    innerText: '',
    getAttribute: name => name === 'data-testid' ? testId : null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible
      ? { left, top: 80, right: left + 40, bottom: 120 }
      : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}

function page(nodes) {
  return {
    querySelectorAll: selector => {
      const m = selector.match(/data-testid="([^"]+)"/);
      if (!m) return [];
      const expected = m[1];
      return nodes.filter(n => n.getAttribute('data-testid') === expected);
    },
    elementFromPoint(x, y) {
      return nodes.find(n => {
        const b = n.getBoundingClientRect();
        return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

test('all-dashboard-ni-pass2-fs probed widget menu hints resolve only on dashboard routes when unique and visible', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['TC-ALL-DASHBOARD-533', 'Click the three-dot menu in the "Device Tracker" widget header in View Mode.', 'map-devices-device-actions-menu-button'],
    ['TC-ALL-DASHBOARD-545', 'Open the Device Tracker three-dot menu.', 'map-devices-device-actions-menu-button'],
    ['TC-ALL-DASHBOARD-655', 'Open the Device Tracker action menu.', 'map-devices-device-actions-menu-button'],
    ['TC-ALL-DASHBOARD-536', 'Open "More Options".', 'map-devices-more-options-menu-button'],
    ['TC-ALL-DASHBOARD-549', 'Open "Reports".', 'map-devices-reports-menu-button'],
    ['TC-ALL-DASHBOARD-644', 'Open the tracker C2 action menu.', 'project-detail-se-c2-control-button-openquickactions']
  ];

  for (const [id, text, testId] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text}`);
    assert.equal(forStep({ id: 'OTHER-001', steps: [text] }, 0), undefined, `gated to TC-ALL-DASHBOARD-: ${text}`);

    const target = button(testId, 140, true);
    for (const route of [
      '/aware/dashboards/dashboard/999/custom-grid',
      '/aware/dashboards/dashboard/999/split-view',
      '/aware/projects/project/42/dashboards/dashboard/999/custom-grid'
    ]) {
      assert.equal(resolve(page([target]), step, null, route, 1536, 730)?.left, 140, `${text} on ${route}`);
    }

    assert.equal(resolve(page([]), step, null, '/aware/dashboards/dashboard/999/custom-grid', 1536, 730), undefined, `absent: ${text}`);
    assert.equal(resolve(page([button(testId, 140, false)]), step, null, '/aware/dashboards/dashboard/999/custom-grid', 1536, 730), undefined, `hidden: ${text}`);
    assert.equal(resolve(page([button(testId, 140, true), button(testId, 340, true)]), step, null, '/aware/dashboards/dashboard/999/custom-grid', 1536, 730), undefined, `ambiguous: ${text}`);
    assert.equal(resolve(page([target]), step, null, '/aware/dashboards-list', 1536, 730), undefined, `off-route list: ${text}`);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 1536, 730), undefined, `off-route home: ${text}`);
  }
});

test('unreachable, unprobed, ambiguous, state-dependent, and manual steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['TC-ALL-DASHBOARD-548', 'Open "Config Templates".'],
    ['TC-ALL-DASHBOARD-533', 'Click dashboard "QA-Tracker-Menu-Phone-01" in the list.'],
    ['TC-ALL-DASHBOARD-640', 'Open the Collects widget action menu.'],
    ['TC-ALL-DASHBOARD-605', 'Click the "+" zoom control inside the Device Tracker tile.'],
    ['TC-ALL-DASHBOARD-041', 'Click the "Name" column heading until the ascending indicator is shown.'],
    ['TC-ALL-DASHBOARD-059', 'Open its row action menu.'],
    ['TC-ALL-DASHBOARD-068', 'Click "Next" if it remains available.'],
    ['TC-ALL-DASHBOARD-008', 'Click "Dashboards" inside "QA-AD-R008-Project-A".'],
    ['TC-ALL-DASHBOARD-705', 'Click "Record" on the C2 tile for "QA-NI-705-Camera".']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text}`);
  }
});
