const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function page(selector) {
  const node = { getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }), contains: hit => hit === node };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}
const history = '/aware/reports-and-analytics/history-in-report';
test('pass 3: already hinted Reports & Analytics steps still resolve and stay route scoped', () => {
  for (const [id, text, selector, route, other] of [
    ['001', 'Open Reports & Analytics', '[data-testid="sidebar-item-dropdown-reportsAnalytics"]', '/aware/manage/projects', '/login'],
    ['002', 'Open Chat', '[data-testid="sidebar-item-link-_aware_reports-and-analytics_chat-report"]', history, '/aware/reports-and-analytics/chat-report'],
    ['026', 'Open filters', '[data-testid="reports-and-analytics-filter-toggle-button"]', history, '/aware/reports-and-analytics/chat-report'],
    ['014', 'Open the Split View tab', 'button[role="radio"]:has(span[transloco="collects.txtSplit"])', history, '/aware/collects'],
    ['028', 'Open History map', 'button[role="radio"]:has(span[transloco="collects.txtMap"])', history, '/aware/collects']
  ]) {
    const step = forStep({ id: `REPORTS-ANALYTICS-AUTO-${id}`, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(selector), step, null, route, 500, 500)?.left, 20, text);
    assert.equal(resolve(page(null), step, null, route, 500, 500), undefined, text);
    assert.equal(resolve(page(selector), step, null, other, 500, 500), undefined, text);
  }
});
test('pass 3: compound, unreachable, state-dependent and manual steps have no hint', () => {
  for (const [id, text] of [
    ['001', 'Open Spaces > Projects > AI_QA_TEST project > Reports > Chat'],
    ['007', 'Open Settings > Security Roles > Chat Report'],
    ['009', 'Open Spaces > Projects > AI_QA_TEST project > Reports'],
    ['013', 'Open Settings > Security Roles > Report - Device Forwards'],
    ['014', 'Open Reports & Analytics > History'], ['015', 'Open Reports & Analytics > History'],
    ['017', 'Go to next page'], ['018', 'Open each report in Reports & Analytics and in Project reports'],
    ['019', 'Open Split View or Map'],
    ['030', 'Open Spaces > Projects > AI_QA_TEST project > Reports > History'], ['030', 'Open Playback'],
    ['036', 'Open the same pages'], ['029', 'Type minute values'], ['032', 'Uncheck and check Breadcrumbs'],
    ['004', 'Select Today, Yesterday, Previous 30 Days, Date Range'], ['006', 'Export CSV, Excel, JSON, XML'],
    ['001', 'Sign in as Workspace Admin Test']
  ]) assert.equal(forStep({ id: `REPORTS-ANALYTICS-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
