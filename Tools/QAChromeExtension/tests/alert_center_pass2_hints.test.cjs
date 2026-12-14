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

function control(testId, left = 10) {
  return {
    innerText: '',
    getAttribute: name => name === 'data-testid' ? testId : null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left, top: 10, right: left + 40, bottom: 40 }),
    contains(hit) { return hit === this; }
  };
}

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => selector.split(',').some(part => {
      const m = part.match(/data-testid="([^"]+)"/);
      return m && node.getAttribute('data-testid') === m[1];
    })),
    elementFromPoint: () => nodes[0],
    getElementById: () => null
  };
}

const cases = [
  ['ALERT-CENTER-AUTO-016', 'Open Settings > General > Alerts', 'workspace-settings-general-alerts-panel', '/aware/workspace-settings/general', '/aware/home'],
  ['ALERT-CENTER-AUTO-023', 'Open column selection', 'menu-columns-open-button', '/aware/alerts-center/action-alerts', '/aware/alerts-center/info-alerts'],
  ['ALERT-CENTER-AUTO-029', 'Open Reports > Audit Logs > All Events', 'sidebar-item-link-_aware_reports-and-analytics_all-events', '/aware/home', '/aware/reports-and-analytics/all-events']
];

test('Alert Center pass2 hints resolve on their page and stay hidden elsewhere', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [id, text, testId, onPath, offPath] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text}`);
    assert.equal(step.targets.length, 1);
    assert.ok(resolve(page([control(testId)]), step, null, onPath, 500, 500), `${id} resolves`);
    assert.equal(resolve(page([]), step, null, onPath, 500, 500), undefined, `${id} absent target`);
    assert.equal(resolve(page([control(testId)]), step, null, offPath, 500, 500), undefined, `${id} off route`);
  }
});

test('Alert Center pass2 manual steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['ALERT-CENTER-AUTO-004', 'Reopen step 3'],
    ['ALERT-CENTER-AUTO-009', 'Open the alert'],
    ['ALERT-CENTER-AUTO-010', 'Open a Resolved alert'],
    ['ALERT-CENTER-AUTO-011', 'Open the SOS alert'],
    ['ALERT-CENTER-AUTO-013', 'Open an alert detail as each role'],
    ['ALERT-CENTER-AUTO-014', 'Open Settings > Security Roles > Devices > Custom > Fields'],
    ['ALERT-CENTER-AUTO-015', 'Open the device popup on Map'],
    ['ALERT-CENTER-AUTO-019', 'Open Security Roles > project role > Action Alert'],
    ['ALERT-CENTER-AUTO-030', 'Open alert lists in Alert Center and Project']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
