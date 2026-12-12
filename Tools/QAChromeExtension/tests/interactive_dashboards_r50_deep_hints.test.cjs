const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

const CARD = '[data-testid="shared-ts-widget-table-toggle-quick-filter-status-action"]';
const CRUMB = 'a[data-testid="breadcrumbs-link-/aware/dashboards-list"]';

function node(name, left) {
  return {
    innerText: name,
    getAttribute: () => null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left, top: 80, right: left + 40, bottom: 110 }),
    contains(hit) { return hit === this; }
  };
}
function page(selector, names) {
  const nodes = names.map((name, index) => node(name, 100 + index * 100));
  return {
    querySelectorAll: query => query === selector ? nodes : [],
    elementFromPoint: (x) => nodes.find(n => n.getBoundingClientRect().left <= x && x <= n.getBoundingClientRect().right) ?? nodes[0],
    getElementById: () => null
  };
}
const step = (id, text) => forStep({ id: `TC-INTERACTIVE-DASHBOARD-${id}`, steps: [text] }, 0);

test('summary cards resolve to exactly the named card on the list route only', () => {
  const cards = ['All 12', 'Personal 3', 'Assigned 4', 'Global 5'];
  for (const [id, label, left] of [['002', 'All', 100], ['003', 'Personal', 200], ['005', 'Global', 400]]) {
    const s = step(id, `Click the ${label} summary card.`);
    assert.ok(s, label);
    assert.equal(resolve(page(CARD, cards), s, null, '/aware/dashboards-list', 1000, 500)?.left, left, label);
    assert.equal(resolve(page('', cards), s, null, '/aware/dashboards-list', 1000, 500), undefined);
    assert.equal(resolve(page(CARD, cards), s, null, '/aware/home', 1000, 500), undefined);
    assert.equal(resolve(page(CARD, ['Other 1']), s, null, '/aware/dashboards-list', 1000, 500), undefined);
  }
});

test('Dashboards breadcrumb resolves on any dashboard record route, not on the list', () => {
  const s = step('348', 'Click Dashboards in breadcrumb.');
  assert.ok(s);
  for (const route of ['/aware/dashboards/dashboard/7/split-view', '/aware/dashboards/dashboard/99999/interactive-dashboard']) {
    assert.equal(resolve(page(CRUMB, ['Dashboards']), s, null, route, 1000, 500)?.left, 100, route);
    assert.equal(resolve(page('', []), s, null, route, 1000, 500), undefined);
  }
  assert.equal(resolve(page(CRUMB, ['Dashboards']), s, null, '/aware/dashboards-list', 1000, 500), undefined);
  assert.equal(resolve(page(CRUMB, ['Dashboards']), s, null, '/aware/home', 1000, 500), undefined);
});

test('Assigned card and compound, typing or judging steps stay manual', () => {
  for (const [id, text] of [
    ['182', 'Click Time and record all options in displayed order.'],
    ['174', 'Click Time > Last 30 Minutes.'],
    ['206', 'Open Collect Type > All collects.'],
    ['022', 'Click Next and record displayed IDs/range.'],
    ['134', 'Open Full Screen.'],
    ['002', 'Wait for refresh; inspect the All highlight and count.']
  ]) assert.equal(step(id, text), undefined, text);
});

test('Assigned card gets no dashboard hint (only the generic name fallback, which cannot match the card)', () => {
  const s = step('004', 'Click the Assigned summary card.');
  assert.ok(!s || !JSON.stringify(s).includes('quick-filter-status-action'));
});

test('no record id is hard-coded in the new hints', () => {
  const src = readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8');
  const block = src.slice(src.indexOf('Deep pass (P2)'), src.indexOf('// Team Details controls'));
  assert.ok(block.length > 100);
  assert.doesNotMatch(block, /\b(8558|5943|16709|17240|1824)\b/);
});
