const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

function node(selector, name = '') {
  return {
    innerText: name,
    getAttribute: () => null, closest: () => null, matches: () => false,
    querySelector: () => null, checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 100, top: 100, right: 140, bottom: 130 }),
    contains(hit) { return hit === this; }, selector
  };
}
function page(nodes) {
  return { querySelectorAll: selector => nodes.filter(n => n.selector === selector),
    elementFromPoint: () => nodes[0], getElementById: () => null };
}
const project = '/aware/projects/project/17240/';

test('probed project controls resolve only on their observed route', () => {
  const cases = [
    ['New Warrant', 'warrants', 'button[data-testid="warrant-toolbar-new-button"]'],
    ['Open New Warrant', 'warrants', 'button[data-testid="warrant-toolbar-new-button"]'],
    ['Open column selector', 'warrants', 'button[data-testid="menu-columns-open-button"]'],
    ['Click Create from Template (left of Upload file)', 'files', 'button[data-testid="project-detail-file-button-create-from-template"]'],
    ['Open quick actions', 'files', 'button[data-testid="project-detail-file-button-open-actions"]'],
    ['New Target', 'targets', 'button[data-testid="projects-target-create-target-new-button"]'],
    ['Vehicle tab', 'targets', '[role="tab"]', 'Vehicle'],
    ['Supporting tab', 'targets', '[role="tab"]', 'Supporting'],
    ['All Files', 'targets', '[role="tab"]', 'All Files']
  ];
  for (const [text, area, selector, name] of cases) {
    const step = forStep({ id: 'PROJECTS-TABS-AUTO-064', steps: [text] }, 0);
    assert.ok(step, text);
    const target = node(selector, name);
    assert.equal(resolve(page([target]), step, null, project + area, 500, 500)?.left, 100, text);
    assert.equal(resolve(page([]), step, null, project + area, 500, 500), undefined, text);
    assert.equal(resolve(page([target]), step, null, project + 'dashboard', 500, 500), undefined, text);
    assert.equal(resolve(page([target]), step, null, '/aware/projects/project/123/' + area, 500, 500)?.left, 100, text);
    assert.equal(resolve(page([target]), step, null, '/aware/manage/devices', 500, 500), undefined, text);
    if (name) assert.equal(resolve(page([node(selector, 'Other')]), step, null, project + area, 500, 500), undefined, text);
  }
});

test('probed navigation links hide when absent or already at destination', () => {
  for (const [text, selector, source, destination] of [
    ['Open Project Overview', '[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_dashboard"]', project + 'files', project + 'dashboard'],
    ['Open Reports > Audit Logs > Record Management', '[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', '/aware/home', '/aware/reports-and-analytics/record-management']
  ]) {
    const step = forStep({ id: 'PROJECTS-TABS-AUTO-039', steps: [text] }, 0);
    const target = node(selector);
    assert.equal(resolve(page([target]), step, null, source, 500, 500)?.left, 100);
    assert.equal(resolve(page([]), step, null, source, 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, destination, 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/login', 500, 500), undefined);
  }
});

test('unreachable, project-specific, trigger and manual steps stay without new hints', () => {
  for (const text of [
    'Open Spaces > Projects > AI_QA_TEST project > Warrants',
    'Open Spaces > Projects > AI_QA_TEST project > Files',
    'Open Spaces > Projects > AI_QA_TEST project > Targets',
    'New POI proximity rule', 'Open Proximity Radius', 'Open Replicate Rule',
    'More menu or toolbar > Tags', 'Add from Collects', 'Upload New Collect',
    'New File Template', 'Preview', 'Save', 'Set End date in the past',
    'Click Cancel; repeat and click Save'
  ]) assert.equal(forStep({ id: 'PROJECTS-TABS-AUTO-001', steps: [text] }, 0), undefined, text);
});
