const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
function control(id, left = 100) {
  return { innerText: '', getAttribute: n => n === 'data-testid' ? id : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => true, getBoundingClientRect: () => ({ left, top: 80, right: left + 40, bottom: 110 }),
    contains(hit) { return hit === this; } };
}
function page(nodes) {
  return { querySelectorAll: s => nodes.filter(n => s === `[data-testid="${n.getAttribute('data-testid')}"]`),
    elementFromPoint: () => nodes[0], getElementById: () => null };
}
test('broadcast P2 single row controls resolve only on the list route and only when unique', () => {
  for (const [id, text, target] of [
    ['008', 'Click the row to open Broadcast Event Details', 'broadcast-event-title-cell'],
    ['238', 'Open a row Details', 'broadcast-event-title-cell'],
    ['043', 'Open its Quick Actions', 'broadcast-events-row-actions-button'],
    ['578', 'Open Quick Actions', 'broadcast-events-row-actions-button']
  ]) {
    const step = forStep({ id: `BROADCAST-EVENTS-AUTO-${id}`, steps: [text] }, 0);
    assert.ok(step, text);
    const node = control(target);
    assert.equal(resolve(page([node]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500)?.left, 100);
    assert.equal(resolve(page([]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500), undefined);
    assert.equal(resolve(page([node, control(target, 160)]), step, null, '/aware/alerts-center/broadcast-events/list', 500, 500), undefined);
    assert.equal(resolve(page([node]), step, null, '/aware/alerts-center/broadcast-events/999/list', 500, 500), undefined);
    assert.equal(resolve(page([node]), step, null, '/aware/alerts-center/broadcast-events/999/history', 500, 500), undefined);
  }
});
test('compound, state-dependent, unavailable and differently scoped steps remain manual', () => {
  for (const [id, text] of [
    ['005', 'Open Alert Center > Broadcast Events'],
    ['005', 'Select the All range and wait until the list finishes loading (10-25 s)'],
    ['010', 'Open the row Quick Actions and click History'],
    ['027', 'Click Next until the Recipients step is displayed'],
    ['431', 'Open the row menu'],
    ['113', 'Open its Quick Actions'],
    ['238', 'Go to page 2'],
    ['492', 'Open the Activity panel']
  ]) assert.equal(forStep({ id: `BROADCAST-EVENTS-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
