const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function page(selector) {
  const node = { innerText: '', getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }),
    contains(hit) { return hit === this; } };
  return { querySelectorAll: query => query === selector ? [node] : [],
    elementFromPoint: () => node, getElementById: () => null };
}
test('existing map navigation resolves when present and stops at destination', () => {
  const step = forStep({ id: 'MAP-AUTO-002', steps: ['Open Map'] }, 0);
  const selector = '[data-testid="sidebar-item-link-_aware_map"]';
  assert.ok(step);
  assert.equal(resolve(page(selector), step, null, '/aware/home', 500, 500)?.left, 20);
  assert.equal(resolve(page('absent'), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page(selector), step, null, '/aware/map', 500, 500), undefined);
});
test('unhinted compound, unreachable and manual actions stay manual', () => {
  for (const [id, text] of [
    ['MAP-AUTO-001', 'Open Dashboards, Playback, Device Map, Map Element Map, History, RF Survey, Stops, Common Stops, LBS maps'],
    ['MAP-AUTO-007', 'Open Spaces > Projects > AI_QA_TEST project > Controller'],
    ['MAP-AUTO-012', 'Expand Map Elements > Geofences'],
    ['MAP-AUTO-013', 'Click Jump To (arrow_outward) on geofence, POI, route, smartphone, watch, tracker'],
    ['MAP-AUTO-015', 'Open Spaces > Projects > AI_QA_TEST_RF project > Controller'],
    ['MAP-AUTO-015', 'Expand an emitter'], ['MAP-AUTO-017', 'Open the note'],
    ['MAP-AUTO-021', 'Open Marker Icon list'],
    ['MAP-AUTO-035', 'Open Live Map, Playback, History, Device Overview, Device List, C2 widget, Share Live Link'],
    ['MAP-AUTO-036', 'Open Map > Playback'],
    ['MAP-AUTO-037', 'Open Map > Playback'],
    ['MAP-AUTO-039', 'Open Manage > Devices > tracker > Overview > Device Map panel'],
    ['MAP-AUTO-037', 'Turn Accuracy on'], ['MAP-AUTO-005', 'Save new bookmark']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
