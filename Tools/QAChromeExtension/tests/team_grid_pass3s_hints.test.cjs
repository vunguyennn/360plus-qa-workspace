const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function node(top) {
  return { getAttribute: n => n === 'data-testid' ? 'manage-teams-list-row-actions-button' : null,
    matches: () => false, closest: () => null, querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, right: 60, top, bottom: top + 30 }),
    contains(hit) { return hit === this; } };
}
function page(nodes) {
  return { querySelectorAll: s => s === '[data-testid="manage-teams-list-row-actions-button"]' ? nodes : [],
    elementFromPoint: (x, y) => nodes.find(n => { const b = n.getBoundingClientRect(); return y >= b.top && y <= b.bottom; }),
    getElementById: () => null };
}
test('numbered row actions resolve only the requested visible row on the team grid', () => {
  const first = node(50), second = node(120);
  for (const [text, expected] of [['Open Quick Actions for row 1.', 50], ['Open Quick Actions for row 2.', 120]]) {
    const step = forStep({ id: 'TEAM-AUTO-101', steps: [text] }, 0);
    assert.ok(step);
    assert.equal(resolve(page([first, second]), step, null, '/aware/manage/teams', 500, 500)?.top, expected);
    assert.equal(resolve(page([]), step, null, '/aware/manage/teams', 500, 500), undefined);
    assert.equal(resolve(page([first, second]), step, null, '/aware/home', 500, 500), undefined);
  }
  const step = forStep({ id: 'TEAM-AUTO-101', steps: ['Open Quick Actions for row 2.'] }, 0);
  assert.equal(resolve(page([first]), step, null, '/aware/manage/teams', 500, 500), undefined);
  assert.equal(resolve(page([first, node(600)]), step, null, '/aware/manage/teams', 500, 500), undefined);
  const firstStep = forStep({ id: 'TEAM-AUTO-101', steps: ['Open Quick Actions for row 1.'] }, 0);
  assert.equal(resolve(page([node(600), second]), firstStep, null, '/aware/manage/teams', 500, 500), undefined);
});
test('unreached, ambiguous, state-dependent and manual steps stay without hints', () => {
  for (const [id, text] of [
    ['TEAM-AUTO-033', 'Navigate to Spaces.'],
    ['TEAM-AUTO-034', 'Open the direct Team Plural URL.'],
    ['TEAM-AUTO-104', 'Open Quick Actions for the target team.'],
    ['TEAM-AUTO-159', 'Click the Team Singular Name header until ascending sort is active.'],
    ['TEAM-AUTO-160', 'Click the Team Singular Name header until descending sort is active.'],
    ['TEAM-AUTO-180', 'Navigate to a later page.'],
    ['TEAM-AUTO-182', 'Navigate to the page containing the new record when needed.'],
    ['TEAM-AUTO-103', 'Press Escape.'],
    ['TEAM-AUTO-001', 'Assert the grid header or supported empty state is rendered.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});

