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
test('History view controls resolve only on the History route when present', () => {
  for (const [id, text, selector] of [
    ['REPORTS-ANALYTICS-AUTO-014', 'Open the Split View tab', 'button[role="radio"]:has(span[transloco="collects.txtSplit"])'],
    ['REPORTS-ANALYTICS-AUTO-015', 'Open the Split View tab', 'button[role="radio"]:has(span[transloco="collects.txtSplit"])'],
    ['REPORTS-ANALYTICS-AUTO-028', 'Open History map', 'button[role="radio"]:has(span[transloco="collects.txtMap"])']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page(selector), step, null, '/aware/reports-and-analytics/history-in-report', 500, 500)?.left, 20);
    assert.equal(resolve(page(null), step, null, '/aware/reports-and-analytics/history-in-report', 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, '/aware/collects', 500, 500), undefined);
  }
});
test('unreachable, compound, state-dependent and manual instructions have no new hints', () => {
  for (const [id, text] of [
    ['007', 'Open Settings > Security Roles > Chat Report'], ['014', 'Open Reports & Analytics > History'],
    ['017', 'Go to next page'], ['018', 'Open each report in Reports & Analytics and in Project reports'],
    ['019', 'Open Split View or Map'], ['030', 'Open Playback'], ['036', 'Open the same pages'],
    ['029', 'Type minute values'], ['032', 'Uncheck and check Breadcrumbs']
  ]) assert.equal(forStep({ id: `REPORTS-ANALYTICS-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
