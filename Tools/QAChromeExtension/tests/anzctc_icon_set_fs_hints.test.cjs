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

function control(selector, left = 20, options = {}) {
  const { top = 20, visible = true, disabled = false } = options;
  return {
    selector,
    getAttribute: name => name === 'aria-disabled' && disabled ? 'true' : null,
    closest: query => disabled && query.includes('aria-disabled') ? {} : null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible
      ? { left, top, right: left + 40, bottom: top + 30 }
      : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}

function page(nodes) {
  return {
    querySelectorAll: query => nodes.filter(node => node.selector === query),
    elementFromPoint(x, y) {
      return nodes.find(node => {
        const b = node.getBoundingClientRect();
        return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

test('Open Main Menu > Map and wait for the map to load resolves sidebar Map link outside /aware/map and hides on destination', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const selector = 'a[data-testid="sidebar-item-link-_aware_map"]';
  const step = forStep({ id: 'ANZCTC-ICONS-AUTO-001', steps: ['Open Main Menu > Map and wait for the map to load'] }, 0);
  assert.ok(step);

  const link = control(selector, 12, { top: 420 });
  const hidden = control(selector, 12, { top: 420, visible: false });
  const offscreen = control(selector, 12, { top: 900 });

  assert.equal(resolve(page([link]), step, null, '/aware/home', 800, 600)?.left, 12);
  assert.equal(resolve(page([link]), step, null, '/aware/projects/project/42/controller', 800, 600)?.left, 12);
  assert.equal(resolve(page([]), step, null, '/aware/home', 800, 600), undefined);
  assert.equal(resolve(page([hidden]), step, null, '/aware/home', 800, 600), undefined);
  assert.equal(resolve(page([offscreen]), step, null, '/aware/home', 800, 600), undefined);
  assert.equal(resolve(page([link]), step, null, '/aware/map', 800, 600), undefined);
  assert.equal(resolve(page([link]), step, null, '/aware/map/', 800, 600), undefined);
  assert.equal(resolve(page([link]), step, null, '/login', 800, 600), undefined);
});

test('Marker Icon steps resolve sticky-note-marker-icon-select on Main Map and any Project Controller route only', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const selector = 'mat-select[data-testid="sticky-note-marker-icon-select"]';

  for (const [id, text] of [
    ['ANZCTC-ICONS-AUTO-003', 'Open the Marker Icon field'],
    ['ANZCTC-ICONS-AUTO-036', 'Open the Marker Icon field'],
    ['ANZCTC-ICONS-AUTO-004', 'Open Marker Icon'],
    ['ANZCTC-ICONS-AUTO-025', 'Open Marker Icon']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);

    const select = control(selector, 180, { top: 240 });
    const disabled = control(selector, 180, { top: 240, disabled: true });
    const hidden = control(selector, 180, { top: 240, visible: false });

    for (const route of ['/aware/map', '/aware/map/', '/aware/projects/project/42/controller', '/aware/projects/project/99999/controller/']) {
      assert.equal(resolve(page([select]), step, null, route, 800, 600)?.left, 180, `${text} resolves on ${route}`);
      assert.equal(resolve(page([]), step, null, route, 800, 600), undefined, `${text} hides when absent on ${route}`);
      assert.equal(resolve(page([disabled]), step, null, route, 800, 600), undefined, `${text} hides when disabled on ${route}`);
      assert.equal(resolve(page([hidden]), step, null, route, 800, 600), undefined, `${text} hides when hidden on ${route}`);
    }

    for (const otherRoute of ['/aware/home', '/aware/manage/projects', '/aware/projects/project/42/dashboard', '/login']) {
      assert.equal(resolve(page([select]), step, null, otherRoute, 800, 600), undefined, `${text} hides on ${otherRoute}`);
    }
  }
});

test('new ANZCTC P2 hints are gated to ANZCTC-ICONS-AUTO- cases only', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Open Main Menu > Map and wait for the map to load',
    'Open the Marker Icon field',
    'Open Marker Icon'
  ]) {
    assert.equal(forStep({ id: 'OTHER-WORKBOOK-001', steps: [text] }, 0), undefined, `${text} should not match other workbooks`);
  }
});

test('NOT REACHABLE, compound, hover, typing, save/delete, and judging ANZCTC steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['ANZCTC-ICONS-AUTO-001', 'Sign in as a user of the UTP test workspace'],
    ['ANZCTC-ICONS-AUTO-002', 'Open Main Menu > Map > Annotations'],
    ['ANZCTC-ICONS-AUTO-002', 'Open New Stamp and New Sticky Note > Marker Icon'],
    ['ANZCTC-ICONS-AUTO-003', 'Create a New Sticky Note on the map'],
    ['ANZCTC-ICONS-AUTO-005', 'Open Spaces > Projects > AI_QA_TEST project > Controller'],
    ['ANZCTC-ICONS-AUTO-005', 'Open New Stamp and a New Sticky Note'],
    ['ANZCTC-ICONS-AUTO-006', 'Enable fullscreen'],
    ['ANZCTC-ICONS-AUTO-006', 'Open New Stamp > ANZCTC'],
    ['ANZCTC-ICONS-AUTO-007', 'Open each map that offers Annotations'],
    ['ANZCTC-ICONS-AUTO-007', 'Open New Stamp and New Sticky Note'],
    ['ANZCTC-ICONS-AUTO-008', 'Click the New Stamp icon on the Annotation toolbar and open the ANZCTC set'],
    ['ANZCTC-ICONS-AUTO-008', 'Compare the set with the reference file (see Icon Checklist)'],
    ['ANZCTC-ICONS-AUTO-009', 'Open ANZCTC'],
    ['ANZCTC-ICONS-AUTO-013', 'Reopen New Stamp > ANZCTC'],
    ['ANZCTC-ICONS-AUTO-015', 'Hover each icon'],
    ['ANZCTC-ICONS-AUTO-018', 'Delete it'],
    ['ANZCTC-ICONS-AUTO-020', 'Enter text and save'],
    ['ANZCTC-ICONS-AUTO-022', 'Open Surveillance'],
    ['ANZCTC-ICONS-AUTO-029', 'Type FUP in the list search'],
    ['ANZCTC-ICONS-AUTO-030', 'Open the map with the annotations'],
    ['ANZCTC-ICONS-AUTO-034', 'Open the same map on mobile'],
    ['ANZCTC-ICONS-AUTO-036', 'Open ANZCTC and find the icon'],
    ['ANZCTC-ICONS-AUTO-036', 'Select it, save the sticky note and inspect it on the map']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should stay manual`);
  }
});
