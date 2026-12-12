const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep } = context.qaRunnerGuidedSteps;
const hint = (n, text) => forStep({ id: `EXPORT-PROJECT-DATA-AUTO-${n}`, steps: [text] }, 0);

test('existing Export Project Data hints keep their selectors and routes', () => {
  const row = hint('001', 'Open Projects list > row Quick Actions');
  assert.equal(row.path, '/aware/manage/projects');
  assert.equal(row.targets[0].selector, 'button[data-testid="project-list-row-actions-button"]');
  const dev = hint('015', 'Open Device Filters');
  assert.equal(dev.targets[0].selector, '[data-testid="project-export-data-device-filter-mode-select"]');
  assert.equal(hint('016', 'Open Device Filters'), undefined);
});

test('pass 2: remaining Export Project Data guide candidates stay without a hint', () => {
  for (const [n, text] of [
    ['001', 'Open Spaces > Projects > AI_QA_TEST project'],
    ['003', 'Open Settings > Security Policies > Security Roles'],
    ['005', 'Open the project and the Projects list'],
    ['006', 'Open the project and list'],
    ['020', 'Open Preview'],
    ['021', 'Open Preview directly'],
    ['024', 'Open it with the password if protected'],
    ['025', 'Open manifest.json'],
    ['030', 'Open CSV, Excel and JSON'],
    ['044', 'Open Settings > Templates > Export Templates'],
    ['047', 'Reopen'],
    ['002', 'Click Export Project Data (icon left of the project quick actions)'],
    ['013', 'Save as Template with a new name'],
    ['022', 'Export']
  ]) assert.equal(hint(n, text), undefined, text);
});
