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
  const aria = part.match(/aria-label="([^"]+)"/);
  if (aria && node.getAttribute('aria-label') !== aria[1]) return false;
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

test('probed subsite controls resolve only on their observed routes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const cases = [
    ['032', 'Open New Dashboard.', null, 'New Dashboard', 'dashboards'],
    ['033', 'Open Show/Hide Columns.', 'menu-columns-open-button', null, 'dashboards'],
    ['033', 'Reopen Show/Hide Columns.', 'menu-columns-open-button', null, 'dashboards'],
    ['205', 'Open Show/Hide Columns.', 'menu-columns-open-button', null, 'devices'],
    ['1187', 'Open Show/Hide Columns.', 'menu-columns-open-button', null, 'security'],
    ['271', 'Open Items per page.', 'paginator-page-size-trigger', null, 'devices'],
    ['824', 'Click the circular Create (+) button on the Rules page.', 'subsite-rules-button-addrulestosubsite', null, 'rules'],
    ['810', 'Click the circular Create (+) button.', 'subsite-rules-button-addrulestosubsite', null, 'rules'],
    ['815', 'Click the circular Create (+) button again.', 'subsite-rules-button-addrulestosubsite', null, 'rules'],
    ['1167', 'Open Role.', 'assigned-user-role-select', null, 'ad_groups']
  ];
  for (const [id, text, testId, aria, route] of cases) {
    const step = forStep({ id: 'SUBSITE-DETAILS-AUTO-' + id, steps: [text] }, 0);
    assert.ok(step, text);
    const target = control(testId, '', 40, { aria });
    assert.equal(resolve(page([target]), step, null, '/aware/subsites/subsite/42/' + route, 500, 500)?.left, 40, text);
    assert.equal(resolve(page([]), step, null, '/aware/subsites/subsite/42/' + route, 500, 500), undefined, text);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined, text);
    assert.equal(resolve(page([control(testId, '', 40, { aria, visible: false })]), step, null, '/aware/subsites/subsite/42/' + route, 500, 500), undefined, text);
  }
});

test('unreachable, compound, state dependent and changing steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of ['Select Full Screen Map.', 'Navigate to Subsite Test > AD Groups and open Add AD Groups.', 'Click the enabled control that advances to the next page.', 'Select the checkbox for Dashboard Test.', 'Select a Role if enabled.', 'Enter Rule Test 451 in the Name field on the Details step.']) {
    assert.equal(forStep({ id: 'SUBSITE-DETAILS-AUTO-1166', steps: [text] }, 0), undefined, text);
  }
});
