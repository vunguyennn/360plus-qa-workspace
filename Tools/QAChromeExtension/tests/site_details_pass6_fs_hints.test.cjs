const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

test('existing tab hint resolves on its source route only', () => {
  const step = forStep({ id: 'SITE-DETAILS-AUTO-046', steps: ['Select the Devices tab.'] }, 0);
  const node = { getAttribute: n => n === 'data-testid' ? 'site-detail-link-tab-/aware/sites/site/42/devices' : null,
    checkVisibility: () => true, getBoundingClientRect: () => ({left: 10, top: 10, right: 50, bottom: 40}),
    closest: () => null, matches: () => false, querySelector: () => null, contains: hit => hit === node };
  const page = nodes => ({querySelectorAll: () => nodes, elementFromPoint: () => nodes[0], getElementById: () => null});
  assert.equal(resolve(page([node]), step, null, '/aware/sites/site/42/overview', 500, 500)?.left, 10);
  assert.equal(resolve(page([]), step, null, '/aware/sites/site/42/overview', 500, 500), undefined);
  assert.equal(resolve(page([node]), step, null, '/aware/sites/site/42/devices', 500, 500), undefined);
});

test('unhinted probed candidates remain manual where source or row is ambiguous', () => {
  for (const [id, text] of [
    ['001', 'Select the Overview tab.'],
    ['531', 'Open row Quick Actions.'],
    ['349', 'Open Camera Quick Actions.'],
    ['302', 'Open Move Device.'],
    ['085', 'Open New Camera.'],
    ['545', 'Open Role.'],
    ['001', 'Open the avatar dialog and click Close.']
  ]) assert.equal(forStep({id: 'SITE-DETAILS-AUTO-' + id, steps: [text]}, 0), undefined, text);
});
