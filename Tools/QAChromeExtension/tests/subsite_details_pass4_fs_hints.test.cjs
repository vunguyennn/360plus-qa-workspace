// Subsite Details pass4 (findings.md probed at 1536x728): tab-link hints for three "Navigate to Subsite Test > <tab>." steps.
const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

const TAB = '[data-testid="subsite-detail-link-tab-link"]';
const control = (selector, text) => ({
  selector, innerText: text, getAttribute: () => null,
  closest: () => null, matches: () => false, querySelector: () => null,
  checkVisibility: () => true, getBoundingClientRect: () => ({ left: 10, top: 10, right: 50, bottom: 40 }),
  contains(hit) { return hit === this; }
});
const page = nodes => ({
  querySelectorAll: selector => nodes.filter(node => node.selector === selector),
  elementFromPoint: () => nodes[0], getElementById: () => null
});
const step = text => forStep({ id: 'SUBSITE-DETAILS-AUTO-901', steps: [text] }, 0);
const at = (text, nodes, path) => resolve(page(nodes), step(text), null, path, 500, 500);

const cases = [
  ['Navigate to Subsite Test > Devices.', 'devices', 'Devices'],
  ['Navigate to Subsite Test > Dashboards.', 'dashboards', 'Dashboards'],
  ['Navigate to Subsite Test > Members.', 'security', 'Members Plural']
];

test('new tab hints resolve from the Overview of any subsite, not on the destination or other routes', () => {
  for (const [text, route, name] of cases) {
    const tabs = [control(TAB, name)];
    assert.ok(step(text), text);
    assert.ok(at(text, tabs, '/aware/subsites/subsite/4242/overview'), text);
    assert.ok(at(text, tabs, '/aware/subsites/subsite/7/overview/'), text);
    assert.equal(at(text, [], '/aware/subsites/subsite/4242/overview'), undefined, text + ' absent');
    assert.equal(at(text, tabs, '/aware/subsites/subsite/4242/' + route), undefined, text + ' destination');
    assert.equal(at(text, tabs, '/aware/subsites/subsite/4242/rules'), undefined, text + ' other tab');
    assert.equal(at(text, tabs, '/aware/home'), undefined, text + ' other page');
  }
});

test('hints are scoped to SUBSITE-DETAILS-AUTO ids and stay manual for compound / record steps', () => {
  assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: [cases[0][0]] }, 0), undefined);
  for (const text of ['Open Subsite Test.', 'Navigate to Subsite Test > Devices and open New Camera.',
    'Navigate to Subsite Test.', 'Open More Options.', 'Open Reports.', 'Open Point of Interest Test.',
    'Open the Overview tab for Subsite Test.', 'Navigate to Subsite Test > Rules.']) {
    assert.equal(forStep({ id: 'SUBSITE-DETAILS-AUTO-901', steps: [text] }, 0), undefined, text);
  }
});
