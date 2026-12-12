const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
  return context.qaRunnerGuidedSteps;
}

// Minimal stub node: matched by data-testid or aria-label.
function node({ testId = null, aria = null, left = 10, top = 10 } = {}) {
  const self = {
    parentElement: null,
    innerText: '',
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-label' ? aria : null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left, top, right: left + 40, bottom: top + 30 }),
    contains: hit => hit === self
  };
  return self;
}

function page(nodes) {
  const test = (n, selector) => {
    const id = /^\[data-testid="([^"]+)"\]$/.exec(selector);
    if (id) return n.getAttribute('data-testid') === id[1];
    const aria = /^button\[aria-label="([^"]+)"\]$/.exec(selector);
    if (aria) return n.getAttribute('aria-label') === aria[1];
    return false;
  };
  return {
    querySelectorAll: selector => nodes.filter(n => test(n, selector)),
    elementFromPoint: (x, y) => nodes.find(n => {
      const b = n.getBoundingClientRect();
      return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
    }) ?? nodes[0],
    getElementById: () => null
  };
}

const ID = n => `BROADCAST-EVENTS-AUTO-${String(n).padStart(3, '0')}`;
const LIST = '/aware/alerts-center/broadcast-events/list';
const HISTORY = '/aware/alerts-center/broadcast-events/12345/history';
const DETAILS = '/aware/alerts-center/broadcast-events/12345/list';

const CASES = [
  { text: 'Open Activity', testId: 'primary-toolbar-activity-button', route: LIST, other: HISTORY },
  { text: 'Click Next to Recipients', testId: 'settings-broadcast-event-dialog-details-next-button', route: LIST, other: DETAILS },
  { text: 'Open the last page', aria: 'Last page', route: LIST, other: DETAILS }
];

test('BEA pass 3: each hint resolves on its route when the target is present', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const c of CASES) {
    const step = forStep({ id: ID(46), steps: [c.text] }, 0);
    assert.ok(step, c.text);
    const doc = page([node({ testId: c.testId ?? null, aria: c.aria ?? null })]);
    assert.ok(resolve(doc, step, null, c.route, 1280, 800), `${c.text} resolves`);
  }
});

test('BEA pass 3: no arrow when the target is absent or the route is not the observed one', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const c of CASES) {
    const step = forStep({ id: ID(46), steps: [c.text] }, 0);
    const present = page([node({ testId: c.testId ?? null, aria: c.aria ?? null })]);
    assert.equal(resolve(page([node({ testId: 'unrelated' })]), step, null, c.route, 1280, 800), undefined, `${c.text} absent`);
    assert.equal(resolve(present, step, null, c.other, 1280, 800), undefined, `${c.text} wrong route`);
    assert.equal(resolve(present, step, null, '/aware/home', 1280, 800), undefined, `${c.text} unrelated route`);
  }
});

test('BEA pass 3: unique-only targets give no arrow when two candidates exist', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [text, route] of [['Open the last page', LIST]]) {
    const c = CASES.find(x => x.text === text);
    const doc = page([node({ aria: c.aria }), node({ aria: c.aria, left: 200 })]);
    assert.equal(resolve(doc, forStep({ id: ID(1), steps: [text] }, 0), null, route, 1280, 800), undefined, text);
  }
});

test('BEA pass 3: hints apply only to BROADCAST-EVENTS-AUTO- cases', () => {
  const { forStep } = loadGuidedSteps();
  for (const c of CASES) {
    assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: [c.text] }, 0), undefined, c.text);
  }
});

test('BEA pass 3: compound, state-dependent, typing and judging steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Open Alert Center > Broadcast Events',
    'Open Review',
    'Click Next to open Review',
    'Go to page 2',
    'Open Date Range',
    'Open More Actions > Date Range',
    'Open Priority',
    'Open the More menu at the top right',
    'Open the row Quick Actions and click History',
    'Open Quick Actions',
    'Open More Actions',
    'Open Quick Actions for each event',
    'Open the Scheduled event',
    'Open Questionnaire',
    'Open Items per page',
    'Open the email of the event'
  ]) {
    assert.equal(forStep({ id: ID(5), steps: [text] }, 0), undefined, text);
  }
});

test('BEA pass 3: existing Broadcast Events hints keep their behaviour', () => {
  const { forStep } = loadGuidedSteps();
  const bell = forStep({ id: ID(1), steps: ['Open the Activity panel using the bell'] }, 0);
  assert.equal(bell.targets[0].selector, '[data-testid="primary-toolbar-activity-button"]');
  const nw = forStep({ id: ID(1), steps: ['Click New Broadcast Event (+)'] }, 0);
  assert.equal(nw.targets[0].selector, '[data-testid="broadcast-list-new-button"]');
});
