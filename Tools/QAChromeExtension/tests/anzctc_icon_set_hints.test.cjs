const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function page(selector, visible = true) {
  const node = {
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => ({ left: 10, top: 10, right: 50, bottom: 40 }),
    contains: hit => hit === node
  };
  return { querySelectorAll: query => query === selector ? [node] : [], elementFromPoint: () => node };
}
const get = text => forStep({ id: 'ANZCTC-ICONS-AUTO-017', steps: [text] }, 0);
test('probed annotation controls resolve only on observed routes when present and visible', () => {
  for (const [text, selector, routes] of [
    ['Open Annotations', 'a[title="Annotate"]', ['/aware/map', '/aware/projects/project/42/controller']],
    ['Open New Stamp', '.ctrl-panel-tools-item:has(mat-icon[data-mat-icon-name="ic_approval"])', ['/aware/projects/project/42/controller']]
  ]) {
    const step = get(text);
    assert.ok(step);
    for (const route of routes) {
      assert.equal(resolve(page(selector), step, null, route, 500, 500)?.left, 10);
      assert.equal(resolve(page('absent'), step, null, route, 500, 500), undefined);
      assert.equal(resolve(page(selector, false), step, null, route, 500, 500), undefined);
    }
    assert.equal(resolve(page(selector), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page(selector), step, null, '/aware/projects/project/42/notes', 500, 500), undefined);
  }
});
test('web map navigation stops on its destination', () => {
  const selector = '[data-testid="sidebar-item-link-_aware_map"]';
  const step = get('Open the map on web');
  assert.equal(resolve(page(selector), step, null, '/aware/home', 500, 500)?.left, 10);
  assert.equal(resolve(page('absent'), step, null, '/aware/home', 500, 500), undefined);
  for (const route of ['/aware/map', '/aware/map/', '/login'])
    assert.equal(resolve(page(selector), step, null, route, 500, 500), undefined);
});
test('unreachable, compound, and manual instructions get no new hint', () => {
  for (const text of ['Open Main Menu > Map > Annotations', 'Open Spaces > Projects > AI_QA_TEST project > Controller',
    'Open the map with the annotations', 'Open the same map on mobile', 'Open the Marker Icon field',
    'Open New Stamp > ANZCTC', 'Click the New Stamp icon on the Annotation toolbar and open the ANZCTC set',
    'Open ANZCTC and find the icon', 'Hover each icon', 'Create a New Sticky Note on the map'])
    assert.equal(get(text), undefined, text);
});
