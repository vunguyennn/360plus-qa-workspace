const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function control(id) {
  return {
    getAttribute: name => name === 'data-testid' ? id : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 100, top: 100, right: 140, bottom: 130 }),
    contains(hit) { return hit === this; }
  };
}
function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => selector.includes(`data-testid="${node.getAttribute('data-testid')}"`)),
    elementFromPoint: () => nodes[0], getElementById: () => null
  };
}

test('probed Broadcast Settings controls resolve only on their source routes', () => {
  const cases = [
    ['BROADCAST-SETTINGS-AUTO-039', 'Open New Broadcast Event', 'broadcast-list-new-button', '/aware/alerts-center/broadcast-events/list'],
    ['BROADCAST-SETTINGS-AUTO-040', 'Click New Broadcast Event (+)', 'broadcast-list-new-button', '/aware/alerts-center/broadcast-events/list'],
    ['BROADCAST-SETTINGS-AUTO-040', 'Open the Broadcast Template dropdown', 'settings-broadcast-event-dialog-details-broadcast-template-select', '/aware/alerts-center/broadcast-events/list'],
    ['BROADCAST-SETTINGS-AUTO-156', 'Open the Broadcast Template field', 'settings-broadcast-event-dialog-details-broadcast-template-select', '/aware/alerts-center/broadcast-events/list'],
    ['BROADCAST-SETTINGS-AUTO-168', 'Open Entity Types', 'controls-entity-types-filter-selection-select', '/aware/reports-and-analytics/record-management']
  ];
  for (const [id, instruction, testId, route] of cases) {
    const step = forStep({ id, steps: [instruction] }, 0);
    assert.ok(step, instruction);
    assert.equal(resolve(page([control(testId)]), step, null, route, 500, 500)?.left, 100, instruction);
    assert.equal(resolve(page([]), step, null, route, 500, 500), undefined, instruction);
    assert.equal(resolve(page([control(testId)]), step, null, '/aware/home', 500, 500), undefined, instruction);
  }
});

test('probed navigation hints hide on destination and when target is absent', () => {
  for (const [id, instruction, testId, destination] of [
    ['BROADCAST-SETTINGS-AUTO-040', 'Open Alert Center > Broadcast Events', 'sidebar-item-link-_aware_alerts-center_broadcast-events_list', '/aware/alerts-center/broadcast-events/list'],
    ['BROADCAST-SETTINGS-AUTO-168', 'Open Reports > Audit Logs > Record Management', 'sidebar-item-link-_aware_reports-and-analytics_record-management', '/aware/reports-and-analytics/record-management']
  ]) {
    const step = forStep({ id, steps: [instruction] }, 0);
    assert.ok(step, instruction);
    assert.equal(resolve(page([control(testId)]), step, null, '/aware/home', 500, 500)?.left, 100, instruction);
    assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined, instruction);
    assert.equal(resolve(page([control(testId)]), step, null, destination, 500, 500), undefined, instruction);
  }
});

test('unreachable and manual instructions remain without hints', () => {
  for (const [id, instruction] of [
    ['BROADCAST-SETTINGS-AUTO-001', 'Open Settings > Templates'],
    ['BROADCAST-SETTINGS-AUTO-112', 'Open the Questionnaire step'],
    ['BROADCAST-SETTINGS-AUTO-172', 'Open Filter'],
    ['BROADCAST-SETTINGS-AUTO-001', 'Sign in as Workspace Admin Test'],
    ['BROADCAST-SETTINGS-AUTO-009', 'Check Include all workspace users'],
    ['BROADCAST-SETTINGS-AUTO-033', 'Click the Name header twice'],
    ['BROADCAST-SETTINGS-AUTO-154', 'Open the same template in two sessions']
  ]) assert.equal(forStep({ id, steps: [instruction] }, 0), undefined, instruction);
});
