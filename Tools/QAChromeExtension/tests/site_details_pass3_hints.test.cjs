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

test('site details pass 3 resolves probed controls only on their source routes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [id, text, testId, name, route] of [
    ['SITE-DETAILS-AUTO-105', 'Open New Camera.', 'aware-device-list-on-add-device-button', 'Camera', 'devices'],
    ['SITE-DETAILS-AUTO-106', 'Open Marker Icon.', 'marker-picker-select', '', 'devices'],
    ['SITE-DETAILS-AUTO-518', 'Open Role.', 'assigned-user-role-select', '', 'ad_groups'],
    ['SITE-DETAILS-AUTO-667', 'Open Filters.', 'aware-device-list-filter-toggle-button', '', 'devices']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    const node = control(testId, name, 120);
    assert.equal(resolve(page([node]), step, null, '/aware/sites/site/42/' + route, 500, 500)?.left, 120, text);
    assert.equal(resolve(page([]), step, null, '/aware/sites/site/42/' + route, 500, 500), undefined, text);
    assert.equal(resolve(page([node]), step, null, '/aware/sites/site/42/overview', 500, 500), undefined, text);
    assert.equal(resolve(page([node]), step, null, '/aware/sites/site/abc/' + route, 500, 500), undefined, text);
    assert.equal(resolve(page([control(testId, name, 120, {visible: false})]), step, null, '/aware/sites/site/42/' + route, 500, 500), undefined, text);
  }
  const camera = forStep({ id: 'SITE-DETAILS-AUTO-105', steps: ['Open New Camera.'] }, 0);
  assert.equal(resolve(page([control('aware-device-list-on-add-device-button', 'Smartphone')]), camera, null, '/aware/sites/site/42/devices', 500, 500), undefined);
});

test('unreachable, state-dependent and specific-row steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['SITE-DETAILS-AUTO-085', 'Open New Camera.'],
    ['SITE-DETAILS-AUTO-545', 'Open Role.'],
    ['SITE-DETAILS-AUTO-531', 'Open row Quick Actions.'],
    ['SITE-DETAILS-AUTO-349', 'Open Camera Quick Actions.'],
    ['SITE-DETAILS-AUTO-302', 'Open Move Device.'],
    ['SITE-DETAILS-AUTO-583', 'Open the Unshare dialog.'],
    ['SITE-DETAILS-AUTO-025', 'Click the Site Singular Details panel header twice.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});
