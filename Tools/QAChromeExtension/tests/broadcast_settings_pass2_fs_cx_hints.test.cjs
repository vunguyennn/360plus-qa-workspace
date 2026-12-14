const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep } = context.qaRunnerGuidedSteps;
test('pass 2 excluded actions remain manual', () => {
 for (const [id, text] of [['001', 'Open Settings > Templates'], ['005', 'Open Settings > Templates > Broadcasts'], ['172', 'Open Filter'], ['027', 'Click the Name header twice'], ['154', 'Open the same template in two sessions'], ['173', 'Open Favorites and Recently Visited'], ['180', 'Open a list'], ['148', 'Click Recipients and then Details in the stepper']])
  assert.equal(forStep({ id: `BROADCAST-SETTINGS-AUTO-${id}`, steps: [text] }, 0), undefined, text);
});
