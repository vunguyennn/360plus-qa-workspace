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
      ? { left, top, right: left + 64, bottom: top + 36 }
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

test('Open Preview resolves Formats Next button on any project dashboard when present and hides when absent or elsewhere', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const item = {
    id: 'EXPORT-PROJECT-DATA-AUTO-020',
    steps: [
      'Sign in as Workspace Admin Test',
      'Open Spaces > Projects > AI_QA_TEST project',
      'Click Export Project Data (icon left of the project quick actions)',
      'Configure',
      'Open Preview'
    ]
  };
  const step = forStep(item, 4);
  assert.ok(step, 'EXPORT-PROJECT-DATA-AUTO-020 step 5 (Open Preview) should have a hint');

  const nextBtn = control('project-export-data-formats-next-button', 'Next', 110, { top: 80 });
  const hiddenBtn = control('project-export-data-formats-next-button', 'Next', 110, { top: 80, visible: false });
  const disabledBtn = control('project-export-data-formats-next-button', 'Next', 110, { top: 80, disabled: true });
  const offscreenBtn = control('project-export-data-formats-next-button', 'Next', 110, { top: 600 });

  for (const id of [42, 987]) {
    const dashboard = `/aware/projects/project/${id}/dashboard`;
    assert.equal(resolve(page([nextBtn]), step, null, dashboard, 500, 500)?.left, 110);
    assert.equal(resolve(page([nextBtn]), step, null, `${dashboard}/`, 500, 500)?.left, 110);
    assert.equal(resolve(page([]), step, null, dashboard, 500, 500), undefined);
    assert.equal(resolve(page([hiddenBtn]), step, null, dashboard, 500, 500), undefined);
    assert.equal(resolve(page([disabledBtn]), step, null, dashboard, 500, 500), undefined);
    assert.equal(resolve(page([offscreenBtn]), step, null, dashboard, 500, 500), undefined);
    assert.equal(resolve(page([nextBtn]), step, null, `/aware/projects/project/${id}/devices`, 500, 500), undefined);
  }

  assert.equal(resolve(page([nextBtn]), step, null, '/aware/manage/projects', 500, 500), undefined);
  assert.equal(resolve(page([nextBtn]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([nextBtn]), step, null, '/login', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-AUTO-020', steps: item.steps }, 4), undefined);
  assert.equal(forStep({ id: 'EXPORT-PROJECT-DATA-AUTO-021', steps: item.steps }, 4), undefined);
});

test('existing Export Project Data hints keep resolving on /aware/manage/projects', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const rowStep = forStep({ id: 'EXPORT-PROJECT-DATA-AUTO-001', steps: ['Open Projects list > row Quick Actions'] }, 0);
  const rowBtn = control('project-list-row-actions-button', '', 140);
  assert.ok(rowStep);
  assert.equal(resolve(page([rowBtn]), rowStep, null, '/aware/manage/projects', 500, 500)?.left, 140);
  assert.equal(resolve(page([rowBtn]), rowStep, null, '/aware/projects/project/42/dashboard', 500, 500), undefined);

  const filterStep = forStep({ id: 'EXPORT-PROJECT-DATA-AUTO-015', steps: ['Open Device Filters'] }, 0);
  const filterSelect = control('project-export-data-device-filter-mode-select', 'Device Filters', 90);
  assert.ok(filterStep);
  assert.equal(resolve(page([filterSelect]), filterStep, null, '/aware/manage/projects', 500, 500)?.left, 90);
  assert.equal(resolve(page([filterSelect]), filterStep, null, '/aware/home', 500, 500), undefined);
});

test('NOT REACHABLE, compound, mutating, and manual Export Project Data steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['EXPORT-PROJECT-DATA-AUTO-001', 'Sign in as Workspace Admin Test', 0],
    ['EXPORT-PROJECT-DATA-AUTO-001', 'Open Spaces > Projects > AI_QA_TEST project', 1],
    ['EXPORT-PROJECT-DATA-AUTO-001', 'Find the export icon', 2],
    ['EXPORT-PROJECT-DATA-AUTO-002', 'Click Export Project Data (icon left of the project quick actions)', 2],
    ['EXPORT-PROJECT-DATA-AUTO-003', 'Open Settings > Security Policies > Security Roles', 0],
    ['EXPORT-PROJECT-DATA-AUTO-005', 'Open the project and the Projects list', 1],
    ['EXPORT-PROJECT-DATA-AUTO-006', 'Open the project and list', 1],
    ['EXPORT-PROJECT-DATA-AUTO-013', 'Save as Template with a new name', 5],
    ['EXPORT-PROJECT-DATA-AUTO-021', 'Open Preview directly', 3],
    ['EXPORT-PROJECT-DATA-AUTO-022', 'Export', 4],
    ['EXPORT-PROJECT-DATA-AUTO-024', 'Open it with the password if protected', 1],
    ['EXPORT-PROJECT-DATA-AUTO-024', 'Inspect manifest.json and the folders', 2],
    ['EXPORT-PROJECT-DATA-AUTO-025', 'Open manifest.json', 3],
    ['EXPORT-PROJECT-DATA-AUTO-030', 'Open CSV, Excel and JSON', 1],
    ['EXPORT-PROJECT-DATA-AUTO-044', 'Open Settings > Templates > Export Templates', 1],
    ['EXPORT-PROJECT-DATA-AUTO-047', 'Reopen', 5]
  ];
  for (const [id, text, index] of manualSteps) {
    const steps = Array(index).fill('');
    steps.push(text);
    assert.equal(forStep({ id, steps }, index), undefined, `${id} step ${index + 1}: ${text} should stay manual`);
  }
});
