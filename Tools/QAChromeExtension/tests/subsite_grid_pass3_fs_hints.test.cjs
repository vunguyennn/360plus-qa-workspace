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

function control(testId, left = 10, options = {}) {
  const { visible = true, top = 10, disabled = false, tagName = 'BUTTON' } = options;
  return {
    tagName,
    innerText: '',
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-disabled' && disabled ? 'true' : null,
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
  const tagMatch = part.match(/^([a-zA-Z]+)(?:\[|$)/);
  if (tagMatch && node.tagName && node.tagName.toLowerCase() !== tagMatch[1].toLowerCase()) return false;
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

test('pass 3 fs: Navigate beyond page 1 resolves paginator-next only on Subsite grid for SUBSITE-AUTO- cases', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'SUBSITE-AUTO-195', steps: ['Navigate beyond page 1.'] }, 0);
  assert.ok(step);

  const nextBtn = control('paginator-next', 1432, { top: 651 });
  const hiddenBtn = control('paginator-next', 1432, { top: 651, visible: false });
  const disabledBtn = control('paginator-next', 1432, { top: 651, disabled: true });

  assert.equal(resolve(page([nextBtn]), step, null, '/aware/manage/subsites', 1536, 730)?.left, 1432);
  assert.equal(resolve(page([nextBtn]), step, null, '/aware/manage/subsites/', 1536, 730)?.left, 1432);
  assert.equal(resolve(page([]), step, null, '/aware/manage/subsites', 1536, 730), undefined);
  assert.equal(resolve(page([hiddenBtn]), step, null, '/aware/manage/subsites', 1536, 730), undefined);
  assert.equal(resolve(page([disabledBtn]), step, null, '/aware/manage/subsites', 1536, 730), undefined);
  assert.equal(resolve(page([nextBtn]), step, null, '/aware/home', 1536, 730), undefined);
  assert.equal(resolve(page([nextBtn]), step, null, '/aware/manage/sites', 1536, 730), undefined);
  assert.equal(resolve(page([nextBtn]), step, null, '/aware/subsites/subsite/19252/overview', 1536, 730), undefined);

  assert.equal(forStep({ id: 'SITE-AUTO-195', steps: ['Navigate beyond page 1.'] }, 0), undefined);
  assert.equal(forStep({ id: 'OTHER-AUTO-195', steps: ['Navigate beyond page 1.'] }, 0), undefined);
});

test('pass 3 fs: unreachable, compound, select, state-dependent and row-shared steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['SUBSITE-AUTO-001', 'Navigate to Workspace Settings > Labels.'],
    ['SUBSITE-AUTO-001', 'Open the New Subsite dialog when required.'],
    ['SUBSITE-AUTO-030', 'Open the direct Subsite grid URL.'],
    ['SUBSITE-AUTO-166', 'Select 5 Items per page.'],
    ['SUBSITE-AUTO-269', 'Select 25 Items per page.'],
    ['SUBSITE-AUTO-193', 'Open Quick Actions for Subsite Test.'],
    ['SUBSITE-AUTO-205', 'Select a row on page 1.'],
    ['SUBSITE-AUTO-205', 'Go to page 2.'],
    ['SUBSITE-AUTO-214', 'Select a row on page 2.'],
    ['SUBSITE-AUTO-227', 'Navigate to the page with one row.'],
    ['SUBSITE-AUTO-228', 'Open Quick Actions for the Subsite containing Devices.'],
    ['SUBSITE-AUTO-229', 'Open Quick Actions for the Subsite containing Members.'],
    ['SUBSITE-AUTO-230', 'Open Quick Actions for the Subsite containing AD Groups.'],
    ['SUBSITE-AUTO-178', 'Click the Subsite Name header until ascending is active.'],
    ['SUBSITE-AUTO-179', 'Click the Subsite Name header until descending is active.'],
    ['SUBSITE-AUTO-180', 'Click the Site Name header until ascending is active.'],
    ['SUBSITE-AUTO-181', 'Click the Site Name header until descending is active.'],
    ['SUBSITE-AUTO-188', 'Click Quick Actions on `Subsite Test`.'],
    ['SUBSITE-AUTO-190', 'Open Quick Actions for Subsite Test 2.'],
    ['SUBSITE-AUTO-194', 'Open Quick Actions on the result.'],
    ['SUBSITE-AUTO-252', 'Open Quick Actions on the result.'],
    ['SUBSITE-AUTO-195', 'Open Quick Actions on the first row.'],
    ['SUBSITE-AUTO-260', 'Navigate to page 2 and click Previous.'],
    ['SUBSITE-AUTO-261', 'Navigate to a middle page and click First.']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text}`);
  }
});
