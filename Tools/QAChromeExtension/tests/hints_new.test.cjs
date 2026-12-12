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

function control(testId, text = '', left = 10, aria = null) {
  return {
    innerText: text,
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-label' ? aria : null,
    closest: () => null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left, top: 10, right: left + 40, bottom: 40 }),
    contains(hit) { return hit === this; }
  };
}

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => selector.split(',').some(part => {
      const id = part.match(/data-testid(\^|\$)?="([^"]+)"/);
      if (!id) return /button|input/.test(part) && !node.getAttribute('data-testid');
      const value = node.getAttribute('data-testid') ?? '';
      return id[1] === '^' ? value.startsWith(id[2]) : id[1] === '$' ? value.endsWith(id[2]) : value === id[2];
    })),
    elementFromPoint(x) {
      return nodes.find(node => {
        const b = node.getBoundingClientRect();
        return x >= b.left && x <= b.right;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

test('case 009 Subsite New Rule guides Manage > Subsites, Rules tab, and New Rule controls within path scopes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const instruction = 'Open Spaces > Subsites > [Subsite] > Rules > New Rule';
  const step = forStep({ id: 'RULES-NOTE-SUBMITTED-AUTO-009', steps: [instruction] }, 0);
  assert.ok(step);

  const manage = control('sidebar-item-dropdown-manage', 'Manage', 10);
  const subsites = control('sidebar-item-link-_aware_manage_subsites', 'Subsites Plural', 70);
  assert.equal(resolve(page([manage]), step, null, '/aware/home', 500, 500)?.left, 10);
  assert.equal(resolve(page([manage, subsites]), step, null, '/aware/home', 500, 500)?.left, 70);
  assert.equal(resolve(page([manage, subsites]), step, null, '/aware/manage/subsites', 500, 500), undefined);

  const overviewTab = control('subsite-detail-link-tab-link', 'Overview', 10);
  const rulesTab = control('subsite-detail-link-tab-link', 'Rules', 80);
  const devicesTab = control('subsite-detail-link-tab-link', 'Devices', 150);
  assert.equal(resolve(page([overviewTab, rulesTab, devicesTab]), step, null, '/aware/subsites/subsite/19252/overview', 500, 500)?.left, 80);
  assert.equal(resolve(page([overviewTab, rulesTab, devicesTab]), step, null, '/aware/subsites/subsite/19252/rules', 500, 500), undefined);

  const addBtn = control('subsite-rules-button-addrulestosubsite', '', 120);
  const emptyNewRule = control('no-data-action-button', 'New Rule', 200);
  assert.equal(resolve(page([addBtn, emptyNewRule]), step, null, '/aware/subsites/subsite/19252/rules', 500, 500)?.left, 120);
  assert.equal(resolve(page([emptyNewRule]), step, null, '/aware/subsites/subsite/19252/rules', 500, 500)?.left, 200);
  assert.equal(resolve(page([addBtn]), step, null, '/aware/projects/project/17076/rules', 500, 500), undefined);
});

test('cases 030-032 navigation and Action Alerts steps resolve probed selectors within their path scopes', () => {
  const { forStep, resolve } = loadGuidedSteps();

  const rulesLink = control('sidebar-item-link-_aware_projects_project_17076_rules', 'Rules', 20);
  const openProjectRules = forStep({ id: 'RULES-NOTE-SUBMITTED-AUTO-030', steps: ['Open Spaces > Projects > AI_QA_TEST project > Rules'] }, 0);
  assert.equal(resolve(page([rulesLink]), openProjectRules, null, '/aware/projects/project/17076/dashboard', 500, 500)?.left, 20);

  const addRule = control('projects-rules-add-rule-to-project-button', '', 140);
  const clickNewRule = forStep({ id: 'RULES-NOTE-SUBMITTED-AUTO-030', steps: ['Click New Rule'] }, 0);
  assert.equal(resolve(page([addRule]), clickNewRule, null, '/aware/projects/project/17076/rules', 500, 500)?.left, 140);
  assert.equal(resolve(page([addRule]), clickNewRule, null, '/aware/projects/project/17076/dashboard', 500, 500), undefined);

  const openRules = forStep({ id: 'RULES-NOTE-SUBMITTED-AUTO-031', steps: ['Open Rules'] }, 0);
  assert.equal(resolve(page([rulesLink]), openRules, null, '/aware/projects/project/17076/dashboard', 500, 500)?.left, 20);
  assert.equal(resolve(page([rulesLink]), openRules, null, '/aware/home', 500, 500), undefined);

  const dropdown = control('sidebar-item-dropdown-alertCenter', 'Alert Center', 10);
  const actionLink = control('sidebar-item-link-_aware_alerts-center_action-alerts', 'Action Alerts', 90);
  const openAction = forStep({ id: 'RULES-NOTE-SUBMITTED-AUTO-032', steps: ['Open Action Alerts'] }, 0);
  assert.equal(resolve(page([dropdown]), openAction, null, '/aware/home', 500, 500)?.left, 10);
  assert.equal(resolve(page([dropdown, actionLink]), openAction, null, '/aware/alerts-center/info-alerts', 500, 500)?.left, 90);
  assert.equal(resolve(page([dropdown, actionLink]), openAction, null, '/aware/alerts-center/action-alerts', 500, 500), undefined);
});

test('unreachable, compound, auth, and non-unique steps in cases 010-011, 021-023, and 030-032 remain manual', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['RULES-NOTE-SUBMITTED-AUTO-010', 'Open Projects and Subsites > Rules > New Rule in SRA'],
    ['RULES-NOTE-SUBMITTED-AUTO-011', 'Open Create Rule in Workspace RF'],
    ['RULES-NOTE-SUBMITTED-AUTO-024', 'Open Project Overview > Insights > Alerts'],
    ['RULES-NOTE-SUBMITTED-AUTO-021', 'Check Activity panel, Project Overview, Home > Recent Alerts and the Assign activity'],
    ['RULES-NOTE-SUBMITTED-AUTO-022', 'Open the alert details'],
    ['RULES-NOTE-SUBMITTED-AUTO-023', 'Use the token'],
    ['RULES-NOTE-SUBMITTED-AUTO-023', 'Trigger'],
    ['RULES-NOTE-SUBMITTED-AUTO-023', 'Open the details'],
    ['RULES-NOTE-SUBMITTED-AUTO-030', 'Sign in'],
    ['RULES-NOTE-SUBMITTED-AUTO-030', 'Sign in as Workspace Admin Test'],
    ['RULES-NOTE-SUBMITTED-AUTO-031', 'Sign in'],
    ['RULES-NOTE-SUBMITTED-AUTO-032', 'Sign in']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should be manual`);
  }
});
