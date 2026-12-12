const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
const id = 'REPORTS-ANALYTICS-AUTO-001';
function page(selector) {
  const node = { getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }), contains: hit => hit === node };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}
test('observed reports controls resolve only in their route scopes', () => {
  const cases = [
    ['Open Reports & Analytics', '[data-testid="sidebar-item-dropdown-reportsAnalytics"]', '/aware/home', '/login'],
    ['Open Chat', '[data-testid="sidebar-item-link-_aware_reports-and-analytics_chat-report"]', '/aware/home', '/aware/reports-and-analytics/chat-report'],
    ['Open Collects Split View', 'button[aria-label="Split"]', '/aware/collects', '/aware/home'],
    ['Open filters', '[data-testid="reports-and-analytics-filter-toggle-button"]', '/aware/reports-and-analytics/history-in-report', '/aware/reports-and-analytics/chat-report']
  ];
  for (const [text, selector, route, outside] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(selector), step, null, route, 500, 500)?.left, 20, text);
    assert.equal(resolve(page(null), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page(selector), step, null, outside, 500, 500), undefined, text);
  }
});
test('unreachable, compound, state dependent and manual steps remain manual', () => {
  for (const text of [
    'Open Settings > Security Roles > Chat Report', 'Open Reports & Analytics > History',
    'Go to next page', 'Open each report in Reports & Analytics and in Project reports',
    'Open Split View or Map', 'Open the Split View tab', 'Open History map', 'Open Playback',
    'Open Spaces > Projects > AI_QA_TEST project > Reports > History', 'Open the same pages',
    'Type minute values', 'Uncheck rows', 'Measure load time'
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
