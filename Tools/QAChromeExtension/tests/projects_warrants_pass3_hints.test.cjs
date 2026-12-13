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

test('previously hinted probed controls resolve only on their project pages', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [id, instruction, testId, area] of [
    ['PROJECTS-TABS-AUTO-017', 'Open column selector', 'menu-columns-open-button', 'warrants'],
    ['PROJECTS-TABS-AUTO-018', 'Open New Warrant', 'warrant-toolbar-new-button', 'warrants'],
    ['PROJECTS-TABS-AUTO-032', 'Open quick actions', 'project-detail-file-button-open-actions', 'files']
  ]) {
    const step = forStep({ id, steps: [instruction] }, 0);
    const target = control(testId);
    assert.ok(step, instruction);
    assert.equal(resolve(page([target]), step, null, '/aware/projects/project/98765/' + area, 500, 500)?.left, 10);
    assert.equal(resolve(page([]), step, null, '/aware/projects/project/98765/' + area, 500, 500), undefined);
    assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined);
  }
});

test('existing overview navigation hides on its destination and without target', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'PROJECTS-TABS-AUTO-039', steps: ['Open Project Overview'] }, 0);
  const target = control('sidebar-item-link-_aware_projects_project_98765_dashboard');
  assert.ok(step);
  assert.equal(resolve(page([target]), step, null, '/aware/projects/project/98765/files', 500, 500)?.left, 10);
  assert.equal(resolve(page([]), step, null, '/aware/projects/project/98765/files', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/projects/project/98765/dashboard', 500, 500), undefined);
});

test('unreachable candidates and manual actions remain without hints', () => {
  const { forStep } = loadGuidedSteps();
  const cases = [
  [
    "PROJECTS-TABS-AUTO-009",
    "Open Workspace Settings > General"
  ],
  [
    "PROJECTS-TABS-AUTO-010",
    "Open Settings > General > Date & Time"
  ],
  [
    "PROJECTS-TABS-AUTO-019",
    "Open Manage > Devices > DEV_2 > Device Details"
  ],
  [
    "PROJECTS-TABS-AUTO-023",
    "Open Workspace Settings > Templates > File Templates"
  ],
  [
    "PROJECTS-TABS-AUTO-024",
    "Open Workspace Settings > Templates > File Templates"
  ],
  [
    "PROJECTS-TABS-AUTO-025",
    "Open Workspace Settings > Templates > File Templates"
  ],
  [
    "PROJECTS-TABS-AUTO-026",
    "Open Workspace Settings > Templates > File Templates"
  ],
  [
    "PROJECTS-TABS-AUTO-027",
    "Open Settings > Templates"
  ],
  [
    "PROJECTS-TABS-AUTO-028",
    "Open Spaces > Projects > AI_QA_TEST project > Files"
  ],
  [
    "PROJECTS-TABS-AUTO-031",
    "Open Spaces > Projects > AI_QA_TEST project > Files"
  ],
  [
    "PROJECTS-TABS-AUTO-032",
    "Open Spaces > Projects > AI_QA_TEST project > Files"
  ],
  [
    "PROJECTS-TABS-AUTO-034",
    "Expand the row"
  ],
  [
    "PROJECTS-TABS-AUTO-035",
    "Open Spaces > Projects > AI_QA_TEST project > Files"
  ],
  [
    "PROJECTS-TABS-AUTO-036",
    "Reopen instance"
  ],
  [
    "PROJECTS-TABS-AUTO-037",
    "Open an instance"
  ],
  [
    "PROJECTS-TABS-AUTO-040",
    "Open Workspace Settings > Tags > File Tags"
  ],
  [
    "PROJECTS-TABS-AUTO-041",
    "Open Spaces > Projects > AI_QA_TEST project > Files"
  ],
  [
    "PROJECTS-TABS-AUTO-042",
    "Open Spaces > Projects > AI_QA_TEST project > Files"
  ],
  [
    "PROJECTS-TABS-AUTO-043",
    "Open Spaces > Projects > AI_QA_TEST project > Files"
  ],
  [
    "PROJECTS-TABS-AUTO-044",
    "Open Spaces > Projects > AI_QA_TEST project > Files"
  ],
  [
    "PROJECTS-TABS-AUTO-052",
    "Open Proximity Radius"
  ],
  [
    "PROJECTS-TABS-AUTO-056",
    "Open Replicate Rule"
  ],
  [
    "PROJECTS-TABS-AUTO-057",
    "Open the new rule"
  ],
  [
    "PROJECTS-TABS-AUTO-060",
    "Open Settings > Access Control > Customize Targets"
  ],
  [
    "PROJECTS-TABS-AUTO-061",
    "Open Settings > Forms > Target Details"
  ],
  [
    "PROJECTS-TABS-AUTO-063",
    "Open each dropdown"
  ]
];
  cases.push(['PROJECTS-TABS-AUTO-001', 'Edit WAR_1'], ['PROJECTS-TABS-AUTO-001', 'Save'], ['PROJECTS-TABS-AUTO-062', 'Type a name'], ['PROJECTS-TABS-AUTO-055', 'Select one rule; open quick actions; repeat in a subsite']);
  for (const [id, instruction] of cases) assert.equal(forStep({ id, steps: [instruction] }, 0), undefined, id + ': ' + instruction);
});
