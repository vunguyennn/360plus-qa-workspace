const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function node(selector) {
  return {
    innerText: '', getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 100, top: 100, right: 140, bottom: 130 }),
    contains(hit) { return hit === this; }, selector
  };
}
function page(nodes) {
  return { querySelectorAll: selector => nodes.filter(n => n.selector === selector),
    elementFromPoint: () => nodes[0], getElementById: () => null };
}

test('project Warrants and Targets sidebar links resolve inside any project and hide at the destination', () => {
  for (const area of ['warrants', 'targets']) {
    const text = `Open Spaces > Projects > AI_QA_TEST project > ${area === 'warrants' ? 'Warrants' : 'Targets'}`;
    const step = forStep({ id: 'PROJECTS-TABS-AUTO-001', steps: [text] }, 0);
    assert.ok(step, text);
    const link = node(`a[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_${area}"]`);
    for (const id of ['1', '999']) {
      assert.equal(resolve(page([link]), step, null, `/aware/projects/project/${id}/dashboard`, 500, 500)?.left, 100, text);
      assert.equal(resolve(page([link]), step, null, `/aware/projects/project/${id}/notes`, 500, 500)?.left, 100, text);
      assert.equal(resolve(page([link]), step, null, `/aware/projects/project/${id}/${area}`, 500, 500), undefined, text);
    }
    assert.equal(resolve(page([]), step, null, '/aware/projects/project/5/dashboard', 500, 500), undefined, text);
    assert.equal(resolve(page([link]), step, null, '/aware/manage/devices', 500, 500), undefined, text);
    assert.equal(resolve(page([link]), step, null, '/aware/manage/projects', 500, 500), undefined, text);
  }
});

test('Files navigation, Settings steps and unprobed controls stay manual', () => {
  const manual = [
    'Open Spaces > Projects > AI_QA_TEST project > Files',
    'Open Workspace Settings > General', 'Open Settings > General > Date & Time', 'Open Settings > Templates',
    'Open Workspace Settings > Templates > File Templates', 'New File Template', 'Preview',
    'Open Workspace Settings > Tags > File Tags', 'More menu or toolbar > Tags', 'Add from Collects',
    'Upload New Collect', 'New POI proximity rule', 'Open Proximity Radius', 'Open Replicate Rule',
    'Open Settings > Access Control > Customize Targets', 'Open Settings > Forms > Target Details'
  ];
  for (const text of manual) {
    assert.equal(forStep({ id: 'PROJECTS-TABS-AUTO-001', steps: [text] }, 0), undefined, text);
  }
  assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: ['Open Spaces > Projects > AI_QA_TEST project > Warrants'] }, 0), undefined);
});
