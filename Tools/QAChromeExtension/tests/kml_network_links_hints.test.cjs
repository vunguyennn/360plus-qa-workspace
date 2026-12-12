const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function page(selector, visible = true) {
  const node = { getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left: 20, top: 20, right: 60, bottom: 50 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains: hit => hit === node };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null };
}
test('KML probed controls resolve only when visible on their route', () => {
  for (const [id, text, selector] of [
    ['TC-KML-023', 'Click the eye in Password twice.', '[data-testid="manage-dialogs-kml-network-link-info-password-input"] + mat-icon'],
    ['TC-KML-108', 'Click 1 filter applied to collapse Filters; click it again.', 'button[data-testid="main-layout-filter-button"]']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, id);
    assert.equal(resolve(page(selector), step, null, '/aware/manage/kml-network-links', 500, 500)?.left, 20);
    assert.equal(resolve(page('absent'), step, null, '/aware/manage/kml-network-links', 500, 500), undefined);
    assert.equal(resolve(page(selector, false), step, null, '/aware/manage/kml-network-links', 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, '/aware/manage/sites', 500, 500), undefined);
  }
});
test('compound and judging steps remain manual', () => {
  for (const [id, text] of [
    ['TC-KML-111', 'Click toolbar +. Cancel the untouched form.'],
    ['TC-KML-001', 'Open Manage > MAP & SHARING > KML Network Links. Inspect breadcrumb, toolbar, center and footer.'],
    ['TC-KML-022', 'Select Only people with the password. Leave Password blank, then supply P1 and save.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, id);
});
