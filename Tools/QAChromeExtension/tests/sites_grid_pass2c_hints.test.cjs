const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const source = name => readFileSync(join(__dirname, '..', name), 'utf8');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(source('guided-steps.js'), context);
  return context.qaRunnerGuidedSteps;
}

function control(testId, text = '', left = 10, options = {}) {
  const { aria = null, visible = true, top = 10, disabled = false } = options;
  return {
    innerText: text,
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-label' ? aria : name === 'aria-disabled' && disabled ? 'true' : null,
    closest: selector => disabled && selector.includes('aria-disabled') ? {} : null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => visible,
    getBoundingClientRect: () => visible
      ? { left, top, right: left + 40, bottom: top + 30 }
      : { left: 0, top: 0, right: 0, bottom: 0 },
    contains(hit) { return hit === this; }
  };
}

function matchesSelectorPart(node, rawPart) {
  const part = rawPart.trim();
  const constraints = [...part.matchAll(/data-testid(\^|\$)?="([^"]+)"/g)];
  if (!constraints.length) return /button|input/.test(part) && !node.getAttribute('data-testid');
  const value = node.getAttribute('data-testid') ?? '';
  return constraints.every(([, op, expected]) =>
    op === '^' ? value.startsWith(expected) : op === '$' ? value.endsWith(expected) : value === expected
  );
}

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node =>
      selector.split(',').some(part => matchesSelectorPart(node, part))
    ),
    elementFromPoint(x, y) {
      return nodes.find(node => {
        const b = node.getBoundingClientRect();
        return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

const LIST = '/aware/manage/sites';

test('Pass 2c single-control Sites steps resolve on the list route only', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['SITE-AUTO-044', 'Click the Create button.', 'site-list-button-add-site-mini'],
    ['SITE-AUTO-141', 'Click Filter.', 'main-layout-filter-button'],
    ['SITE-AUTO-024', 'Click the Home breadcrumb link.', 'breadcrumbs-home-link'],
    ['SITE-AUTO-095', 'Click the header select-all checkbox.', 'site-list-checkbox-select-all'],
    ['SITE-AUTO-098', 'Click the header select-all checkbox.', 'site-list-checkbox-select-all'],
    ['SITE-AUTO-054', 'Click Cancel.', 'create-site-button-cancel'],
    ['SITE-AUTO-055', 'Click Cancel.', 'create-site-button-cancel'],
    ['SITE-AUTO-134', 'Click Cancel.', 'menu-columns-cancel-button']
  ];
  for (const [id, text, testId] of cases) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text}`);
    const target = control(testId, '', 120, { top: 80 });
    assert.equal(resolve(page([target]), step, null, LIST, 500, 500)?.left, 120, `${text} resolves`);
    assert.equal(resolve(page([target]), step, null, LIST + '/', 500, 500)?.left, 120, `${text} trailing slash`);
    assert.equal(resolve(page([]), step, null, LIST, 500, 500), undefined, `${text} absent`);
    assert.equal(resolve(page([control(testId, '', 120, { top: 600 })]), step, null, LIST, 500, 500), undefined, `${text} offscreen`);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined, `${text} other route`);
    assert.equal(resolve(page([target]), step, null, '/aware/manage/sites/16709', 500, 500), undefined, `${text} detail route`);
  }
});

test('Pass 2c hints do not leak to other workbooks', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'TEAM-AUTO-001', steps: ['Click Cancel.'] }, 0);
  const target = control('create-site-button-cancel', '', 120, { top: 80 });
  assert.equal(step && resolve(page([target]), step, null, LIST, 500, 500), undefined);
});

test('Pass 2c skipped steps get no Sites-specific target', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const probe = [
    control('paginator-next', '', 10, { top: 80 }), control('paginator-prev', '', 60, { top: 80 }),
    control('paginator-first', '', 110, { top: 80 }), control('paginator-last', '', 160, { top: 80 }),
    control('site-list-header-name-sort', '', 210, { top: 80 })
  ];
  for (const text of ['Click Previous.', 'Click First.', 'Navigate to page 3.', 'Click the header once.', 'Click Clear All.',
    'Click Clear beside Created.', 'Click the checked header select-all checkbox.', 'Click Cancel in confirmation.', 'Click the Spaces breadcrumb link.']) {
    const step = forStep({ id: 'SITE-AUTO-100', steps: [text] }, 0);
    const hit = step && resolve(page(probe), step, null, LIST, 500, 500);
    assert.equal(hit, undefined, `${text} must not point at a Sites control`);
  }
});
