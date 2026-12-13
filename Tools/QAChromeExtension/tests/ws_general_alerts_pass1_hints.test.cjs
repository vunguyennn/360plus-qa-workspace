const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function control(id, text, left = 100, visible = true) {
  return {
    innerText: text,
    getAttribute: name => name === 'data-testid' ? id : null,
    closest: () => null, matches: () => false, querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible ? { left, top: 100, right: left + 40, bottom: 130 } : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}
function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => selector.includes(`data-testid="${node.getAttribute('data-testid')}"`)),
    elementFromPoint: (x, y) => nodes.find(node => { const b = node.getBoundingClientRect(); return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom; }),
    getElementById: () => null
  };
}

test('Settings links resolve only when present and outside their destination', () => {
  for (const [label, dest] of [['Customize', 'customize'], ['General', 'general']]) {
    const hint = forStep({ id: 'TC-ALSET-025', steps: [`Click "${label}" in Settings navigation.`] }, 0);
    const target = control(`sidebar-item-link-_aware_workspace-settings_${dest}`, label);
    assert.ok(hint);
    assert.equal(resolve(page([target]), hint, null, '/aware/home', 500, 500)?.left, 100);
    assert.equal(resolve(page([]), hint, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([target]), hint, null, `/aware/workspace-settings/${dest}`, 500, 500), undefined);
    assert.equal(resolve(page([target]), hint, null, '/login', 500, 500), undefined);
    assert.equal(resolve(page([control(`sidebar-item-link-_aware_workspace-settings_${dest}`, label, 100, false)]), hint, null, '/aware/home', 500, 500), undefined);
  }
});

test('status cards resolve the uniquely named card only on Action Alerts', () => {
  const id = 'shared-ts-widget-table-toggle-quick-filter-status-action';
  const cards = [control(id, 'All Statuses 20', 20), control(id, 'Unassigned 16', 100), control(id, 'Assigned 4', 180)];
  for (const [label, left] of [['All Statuses', 20], ['Unassigned', 100], ['Assigned', 180]]) {
    const hint = forStep({ id: 'TC-ALSET-082', steps: [`Click the "${label}" card.`] }, 0);
    assert.ok(hint);
    assert.equal(resolve(page(cards), hint, null, '/aware/alerts-center/action-alerts', 500, 500)?.left, left);
    assert.equal(resolve(page([]), hint, null, '/aware/alerts-center/action-alerts', 500, 500), undefined);
    assert.equal(resolve(page(cards), hint, null, '/aware/alerts-center/info-alerts', 500, 500), undefined);
    assert.equal(resolve(page([control(id, `${label} 1`), control(id, `${label} 2`, 180)]), hint, null, '/aware/alerts-center/action-alerts', 500, 500), undefined);
  }
});

test('unprobed, compound, typing, and state-dependent steps remain manual', () => {
  for (const text of [
    'Click "Cancel" to close the dialog without changing the alert.',
    'Open an Assigned alert from fixture FX-A.',
    'Click "Settings" in the application navigation, then "General".',
    'Select the Status Label field and replace its value with exactly three spaces.',
    'Click "Action Alerts" and press the "<" arrow of the Month range once (Nov 2026).',
    'Click the "Statut de l\'examen" status card.'
  ]) assert.equal(forStep({ id: 'TC-ALSET-033', steps: [text] }, 0), undefined, text);
});
