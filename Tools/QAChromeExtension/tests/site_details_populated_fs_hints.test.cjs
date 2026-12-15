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


test('Overview hint uses the probed tab for each supported source and hides at destination', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'SITE-DETAILS-AUTO-001', steps: ['Select the Overview tab.'] }, 0);
  assert.ok(step);
  const deviceTab = control('aware-device-list-tab-link', 'Overview', 120);
  const otherTab = control('aware-device-list-tab-link', 'Devices', 160);
  const siteTab = control('site-detail-link-tab-/aware/sites/site/99881/overview', 'Overview', 120);
  for (const [route, node] of [
    ['/aware/sites/site/99881/devices', deviceTab],
    ['/aware/sites/site/99881/ad_groups', siteTab],
    ['/aware/sites/site/99881/security', siteTab]
  ]) {
    assert.equal(resolve(page([node]), step, null, route, 500, 500)?.left, 120);
    assert.equal(resolve(page([]), step, null, route, 500, 500), undefined);
    assert.equal(resolve(page([node]), step, null, '/aware/sites/site/99881/overview', 500, 500), undefined);
    assert.equal(resolve(page([node]), step, null, '/aware/home', 500, 500), undefined);
  }
  assert.equal(resolve(page([otherTab]), step, null, '/aware/sites/site/99881/devices', 500, 500), undefined);
  assert.equal(resolve(page([siteTab]), step, null, '/aware/sites/site/not-a-number/security', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-001', steps: ['Select the Overview tab.'] }, 0), undefined);
});

test('unreachable and record-dependent candidate steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [
    ['SITE-DETAILS-AUTO-001', 'Open the Site named Site Test.'],
    ['SITE-DETAILS-AUTO-085', 'Open New Camera.'],
    ['SITE-DETAILS-AUTO-293', 'Open row Quick Actions.'],
    ['SITE-DETAILS-AUTO-531', 'Open row Quick Actions.'],
    ['SITE-DETAILS-AUTO-581', 'Open the device Quick Actions menu.'],
    ['SITE-DETAILS-AUTO-001', 'Open the avatar dialog and click Close.']
  ]) assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
});

test('clicking Site Overview advances once from each source tab', () => {
  const { stepAfterClick } = loadGuidedSteps();
  const item = {
    id: 'SITE-DETAILS-AUTO-001',
    steps: ['Select the Overview tab.', 'Verify the Overview.', 'Record the result.']
  };
  const recordPath = '/aware/sites/site/99881';
  for (const [source, testId] of [
    ['devices', 'aware-device-list-tab-link'],
    ['ad_groups', 'site-detail-link-tab-/aware/sites/site/99881/overview'],
    ['security', 'site-detail-link-tab-/aware/sites/site/99881/overview']
  ]) {
    const overview = control(testId, 'Overview', 120);
    const otherTab = control('aware-device-list-tab-link', 'Devices', 220);
    const doc = page([overview, otherTab]);
    const route = recordPath + '/' + source;
    assert.equal(stepAfterClick(doc, item, 0, [overview], null, route, 500, 500), 1, source);
    assert.equal(stepAfterClick(doc, item, 0, [otherTab], null, route, 500, 500), undefined, source);
    assert.equal(stepAfterClick(doc, item, 0, [overview], null, recordPath + '/overview', 500, 500),
      undefined, source);
  }
});
