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

test('project row Quick Actions resolves only on the Projects list', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'EXPORT-PROJECT-DATA-AUTO-001', steps: ['Open Projects list > row Quick Actions'] }, 0);
  assert.ok(step);
  const hidden = control('project-list-row-actions-button', '', 80, { visible: false });
  const target = control('project-list-row-actions-button', '', 120);
  const second = control('project-list-row-actions-button', '', 180);
  assert.equal(resolve(page([hidden, target, second]), step, null, '/aware/manage/projects', 500, 500)?.left, 120);
  assert.equal(resolve(page([target]), step, null, '/aware/manage/projects/', 500, 500)?.left, 120);
  assert.equal(resolve(page([]), step, null, '/aware/manage/projects', 500, 500), undefined);
  assert.equal(resolve(page([hidden]), step, null, '/aware/manage/projects', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/projects/project/17240/dashboard', 500, 500), undefined);
  assert.equal(resolve(page([target]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: ['Open Projects list > row Quick Actions'] }, 0), undefined);
});

test('unreachable and compound project export steps stay manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Open Spaces > Projects > AI_QA_TEST project',
    'Open the project and the Projects list',
    'Open the project and list',
    'Open Device Filters',
    'Open Preview',
    'Open Preview directly',
    'Open manifest.json',
    'Open Settings > Templates > Export Templates',
    'Click Export Project Data (icon left of the project quick actions)',
    'Save as Template with a new name',
    'Inspect manifest.json and the folders'
  ]) assert.equal(forStep({ id: 'EXPORT-PROJECT-DATA-AUTO-001', steps: [text] }, 0), undefined, text);
});
