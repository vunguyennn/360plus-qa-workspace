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

test('Alert Center cases 001-003 New Rule step resolves probed Project Rules controls within path scope', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const addIcon = control('projects-rules-add-rule-to-project-button', '', 140);
  const newRuleButton = control(null, 'New Rule', 220);

  for (const id of ['ALERT-CENTER-AUTO-001', 'ALERT-CENTER-AUTO-002', 'ALERT-CENTER-AUTO-003']) {
    const step = forStep({ id, steps: ['Sign in as Workspace Admin Test', 'Open Spaces > Projects > AI_QA_TEST project > Rules', 'New Rule'] }, 2);
    assert.ok(step, `${id} New Rule should return a hint`);
    assert.equal(resolve(page([addIcon]), step, null, '/aware/projects/project/17076/rules', 500, 500)?.left, 140);
    assert.equal(resolve(page([newRuleButton]), step, null, '/aware/projects/project/17240/rules', 500, 500)?.left, 220);
    assert.equal(resolve(page([addIcon]), step, null, '/aware/projects/project/17076/dashboard', 500, 500), undefined);
    assert.equal(resolve(page([addIcon]), step, null, '/aware/subsites/subsite/19252/rules', 500, 500), undefined);
    assert.equal(resolve(page([addIcon]), step, null, '/aware/alerts-center/action-alerts', 500, 500), undefined);
  }
});

test('Alert Center Open Alert Center > Action Alerts step resolves probed sidebar controls within path scope', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const dropdown = control('sidebar-item-dropdown-alertCenter', 'Alert Center', 10);
  const actionLink = control('sidebar-item-link-_aware_alerts-center_action-alerts', 'Action Alerts', 90);
  const caseIds = [
    'ALERT-CENTER-AUTO-009', 'ALERT-CENTER-AUTO-010', 'ALERT-CENTER-AUTO-011',
    'ALERT-CENTER-AUTO-017', 'ALERT-CENTER-AUTO-018', 'ALERT-CENTER-AUTO-021',
    'ALERT-CENTER-AUTO-022', 'ALERT-CENTER-AUTO-023', 'ALERT-CENTER-AUTO-024',
    'ALERT-CENTER-AUTO-026', 'ALERT-CENTER-AUTO-027', 'ALERT-CENTER-AUTO-028'
  ];

  for (const id of caseIds) {
    const step = forStep({ id, steps: ['Sign in as Workspace Admin Test', 'Open Alert Center > Action Alerts'] }, 1);
    assert.ok(step, `${id} Open Alert Center > Action Alerts should return a hint`);
    assert.equal(resolve(page([dropdown]), step, null, '/aware/home', 500, 500)?.left, 10);
    assert.equal(resolve(page([dropdown, actionLink]), step, null, '/aware/home', 500, 500)?.left, 90);
    assert.equal(resolve(page([dropdown, actionLink]), step, null, '/aware/alerts-center/info-alerts', 500, 500)?.left, 90);
    assert.equal(resolve(page([dropdown, actionLink]), step, null, '/aware/alerts-center/action-alerts', 500, 500), undefined);
  }
});

test('Alert Center unprobed, compound, auth, trigger, typing, and save steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['ALERT-CENTER-AUTO-001', 'Sign in as Workspace Admin Test'],
    ['ALERT-CENTER-AUTO-001', 'Go to step 3 Alert'],
    ['ALERT-CENTER-AUTO-002', 'Step 3: turn on Repeat Audio Notification without Audio Notification'],
    ['ALERT-CENTER-AUTO-002', 'Save'],
    ['ALERT-CENTER-AUTO-003', 'Choose Info Alert in step 3'],
    ['ALERT-CENTER-AUTO-004', 'Edit the rule'],
    ['ALERT-CENTER-AUTO-004', 'Reopen step 3'],
    ['ALERT-CENTER-AUTO-005', 'Trigger the rule'],
    ['ALERT-CENTER-AUTO-005', 'Leave the alert unassigned'],
    ['ALERT-CENTER-AUTO-009', 'Open the alert'],
    ['ALERT-CENTER-AUTO-010', 'Open a Resolved alert'],
    ['ALERT-CENTER-AUTO-010', 'Add a comment'],
    ['ALERT-CENTER-AUTO-011', 'Open the SOS alert'],
    ['ALERT-CENTER-AUTO-012', 'Trigger two SOS'],
    ['ALERT-CENTER-AUTO-012', 'Cancel only the second'],
    ['ALERT-CENTER-AUTO-013', 'Open an alert detail as each role'],
    ['ALERT-CENTER-AUTO-014', 'Open Settings > Security Roles > Devices > Custom > Fields'],
    ['ALERT-CENTER-AUTO-015', 'Edit Person Details'],
    ['ALERT-CENTER-AUTO-015', 'Open the device popup on Map'],
    ['ALERT-CENTER-AUTO-016', 'Open Settings > General > Alerts'],
    ['ALERT-CENTER-AUTO-018', 'Enter comment'],
    ['ALERT-CENTER-AUTO-018', 'Then Resolve'],
    ['ALERT-CENTER-AUTO-019', 'Open Security Roles > project role > Action Alert'],
    ['ALERT-CENTER-AUTO-019', 'Select Assigned'],
    ['ALERT-CENTER-AUTO-019', 'Sign in as that user'],
    ['ALERT-CENTER-AUTO-020', 'Open Home Recent Alerts, Smart Search, Project Action Alerts, Project Overview widget'],
    ['ALERT-CENTER-AUTO-021', 'Repeat in Info Alerts and Project alerts'],
    ['ALERT-CENTER-AUTO-023', 'Open column selection'],
    ['ALERT-CENTER-AUTO-024', 'Show the new columns'],
    ['ALERT-CENTER-AUTO-025', 'Trigger hardware boundary alerts'],
    ['ALERT-CENTER-AUTO-026', 'Select two devices then a rule'],
    ['ALERT-CENTER-AUTO-026', 'Repeat in Info Alerts'],
    ['ALERT-CENTER-AUTO-027', 'Search a device name, then a rule title'],
    ['ALERT-CENTER-AUTO-028', 'Click Export (before More Actions)'],
    ['ALERT-CENTER-AUTO-028', 'Choose CSV, then Excel'],
    ['ALERT-CENTER-AUTO-028', 'Repeat in Info Alerts'],
    ['ALERT-CENTER-AUTO-029', 'Open Reports > Audit Logs > All Events'],
    ['ALERT-CENTER-AUTO-030', 'Sign in'],
    ['ALERT-CENTER-AUTO-030', 'Open alert lists in Alert Center and Project']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should be manual`);
  }
});
