const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;
const control = (id, text) => ({
  innerText: text, getAttribute: name => name === 'data-testid' ? id : null,
  closest: () => null, matches: () => false, querySelector: () => null,
  checkVisibility: () => true, getBoundingClientRect: () => ({ left: 10, top: 10, right: 50, bottom: 40 }),
  contains(hit) { return hit === this; }
});
const page = nodes => ({
  querySelectorAll: selector => nodes.filter(node => selector === `[data-testid="${node.getAttribute('data-testid')}"]`),
  elementFromPoint: () => nodes[0], getElementById: () => null
});

test('Subsites navigation resolves only when the observed link is present and before its destination', () => {
  const step = forStep({ id: 'SUBSITE-DETAILS-AUTO-001', steps: ['Navigate to Spaces > Subsites.'] }, 0);
  const link = control('sidebar-item-link-_aware_manage_subsites', 'Subsites Plural');
  assert.ok(step);
  assert.equal(resolve(page([link]), step, null, '/aware/home', 500, 500)?.left, 10);
  assert.equal(resolve(page([]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([link]), step, null, '/aware/manage/subsites', 500, 500), undefined);
  assert.equal(resolve(page([link]), step, null, '/login', 500, 500), undefined);
});

test('Subsite tab selections resolve the named tab on any overview and stop on destination', () => {
  for (const [label, name, route] of [
    ['Devices', 'Devices', 'devices'], ['Map Elements', 'Map Elements', 'map-elements'],
    ['Rules', 'Rules', 'rules'], ['Dashboards', 'Dashboards', 'dashboards'],
    ['AD Groups', 'AD Groups', 'ad_groups'], ['Members', 'Members Plural', 'security']
  ]) {
    const step = forStep({ id: 'SUBSITE-DETAILS-AUTO-1183', steps: [`Select the ${label} tab.`] }, 0);
    const tab = control('subsite-detail-link-tab-link', name);
    assert.ok(step, label);
    assert.equal(resolve(page([tab]), step, null, '/aware/subsites/subsite/98765/overview', 500, 500)?.left, 10);
    assert.equal(resolve(page([]), step, null, '/aware/subsites/subsite/98765/overview', 500, 500), undefined);
    assert.equal(resolve(page([tab]), step, null, `/aware/subsites/subsite/98765/${route}`, 500, 500), undefined);
    assert.equal(resolve(page([tab]), step, null, '/aware/sites/site/98765/overview', 500, 500), undefined);
  }
});

test('unverified fixture, compound and unreachable steps remain without a new hint', () => {
  for (const text of ['Open Subsite Test.', 'Navigate to Subsite Test > Devices and open New Camera.',
    'Navigate to New Camera > Credentials for IP Camera Test.', 'Open Devices, then Map Elements, click Browser Back, then Browser Forward.']) {
    assert.equal(forStep({ id: 'SUBSITE-DETAILS-AUTO-001', steps: [text] }, 0), undefined, text);
  }
});
