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

test('probed site detail tab targets resolve only on the observed source route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [label, route] of [['Devices','devices'], ['Subsites','subsites'], ['AD Groups','ad_groups'], ['Members','security']]) {
    const step = forStep({ id: 'SITE-DETAILS-AUTO-046', steps: ['Select the ' + label + ' tab.'] }, 0);
    const target = control('site-detail-link-tab-/aware/sites/site/16709/' + route);
    assert.ok(step);
    assert.equal(resolve(page([target]), step, null, '/aware/sites/site/16709/overview', 500, 500)?.left, 10);
    assert.equal(resolve(page([]), step, null, '/aware/sites/site/16709/overview', 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/sites/site/16709/' + route, 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/sites/site/123/overview', 500, 500)?.left, 10);
    assert.equal(resolve(page([control('site-detail-link-tab-/aware/sites/site/16709/' + route, '', 10, {visible: false})]), step, null, '/aware/sites/site/16709/overview', 500, 500), undefined);
  }
});

test('grid and subsite controls resolve only on their observed route scopes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const columns = forStep({id: 'SITE-DETAILS-AUTO-236', steps: ['Open Show/Hide Columns.']}, 0);
  const target = control('menu-columns-open-button');
  for (const route of ['devices', 'subsites', 'ad_groups', 'security']) {
    assert.equal(resolve(page([target]), columns, null, '/aware/sites/site/16709/' + route, 500, 500)?.left, 10);
    assert.equal(resolve(page([]), columns, null, '/aware/sites/site/16709/' + route, 500, 500), undefined);
  }
  assert.equal(resolve(page([target]), columns, null, '/aware/sites/site/16709/overview', 500, 500), undefined);
  assert.equal(resolve(page([target]), columns, null, '/aware/manage/sites', 500, 500), undefined);
  const subsite = forStep({id: 'SITE-DETAILS-AUTO-495', steps: ['Open New Subsite.']}, 0);
  const add = control('subsite-list-button-new-subsite');
  assert.equal(resolve(page([add]), subsite, null, '/aware/sites/site/16709/subsites', 500, 500)?.left, 10);
  assert.equal(resolve(page([]), subsite, null, '/aware/sites/site/16709/subsites', 500, 500), undefined);
  assert.equal(resolve(page([add]), subsite, null, '/aware/sites/site/16709/devices', 500, 500), undefined);
});

test('unverified, compound, checked-state and state-dependent steps remain manual', () => {
  const {forStep} = loadGuidedSteps();
  for (const text of ['Open the Site named Site Test.', 'Navigate to Spaces and open Site Test.',
    'Select one row checkbox.', 'Open row Quick Actions for the Camera and record options.',
    'Select the Overview tab.', 'Open the direct URL for Site Test.']) {
    assert.equal(forStep({id: 'SITE-DETAILS-AUTO-001', steps: [text]}, 0), undefined, text);
  }
});
