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

function control({ testId = null, title = null, text = '', left = 10, top = 10, visible = true, disabled = false } = {}) {
  return {
    innerText: text,
    getAttribute(name) {
      if (name === 'data-testid') return testId;
      if (name === 'title') return title;
      if (name === 'aria-disabled' && disabled) return 'true';
      return null;
    },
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
  const titleMatch = part.match(/\[title="([^"]+)"\]/);
  if (titleMatch && node.getAttribute('title') !== titleMatch[1]) return false;
  const constraints = [...part.matchAll(/data-testid(\^|\$)?="([^"]+)"/g)];
  if (!constraints.length) return Boolean(titleMatch);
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

test('Open Controller > Annotations resolves Annotate on controller and Controller link on other project routes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'PEN-ANNOTATE-AUTO-008', steps: ['Create AI_QA_TEST project', 'Open Controller > Annotations'] }, 1);
  assert.ok(step);

  const annotate = control({ title: 'Annotate', left: 10, top: 240 });
  const controllerLink = control({ testId: 'sidebar-item-link-_aware_projects_project_999_controller', text: 'Controller', left: 78, top: 229 });

  assert.equal(resolve(page([annotate]), step, null, '/aware/projects/project/17240/controller', 1000, 700)?.left, 10);
  assert.equal(resolve(page([annotate]), step, null, '/aware/projects/project/999/controller/', 1000, 700)?.left, 10);
  assert.equal(resolve(page([]), step, null, '/aware/projects/project/17240/controller', 1000, 700), undefined);

  assert.equal(resolve(page([controllerLink]), step, null, '/aware/projects/project/999/dashboard', 1000, 700)?.left, 78);
  assert.equal(resolve(page([annotate, controllerLink]), step, null, '/aware/map', 1000, 700), undefined);
  assert.equal(resolve(page([annotate, controllerLink]), step, null, '/aware/home', 1000, 700), undefined);
  assert.equal(resolve(page([annotate, controllerLink]), step, null, '/login', 1000, 700), undefined);
});

test('Open Manage > Map Elements guides sidebar link or Manage dropdown and hides on destination route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'PEN-ANNOTATE-AUTO-021', steps: ['Open Manage > Map Elements'] }, 0);
  assert.ok(step);

  const manage = control({ testId: 'sidebar-item-dropdown-manage', text: 'Manage', left: 20, top: 100 });
  const mapElementsLink = control({ testId: 'sidebar-item-link-_aware_manage_map-elements', text: 'Map Elements', left: 78, top: 351 });

  assert.equal(resolve(page([manage, mapElementsLink]), step, null, '/aware/home', 1000, 700)?.left, 78);
  assert.equal(resolve(page([manage]), step, null, '/aware/map', 1000, 700)?.left, 20);
  assert.equal(resolve(page([]), step, null, '/aware/home', 1000, 700), undefined);
  assert.equal(resolve(page([manage, mapElementsLink]), step, null, '/aware/manage/map-elements', 1000, 700), undefined);
  assert.equal(resolve(page([manage, mapElementsLink]), step, null, '/aware/manage/map-elements/', 1000, 700), undefined);
  assert.equal(resolve(page([manage, mapElementsLink]), step, null, '/login', 1000, 700), undefined);
});

test('Open the annotation details guides first visible row name cell only on /aware/manage/map-elements', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'PEN-ANNOTATE-AUTO-021', steps: ['Open Manage > Map Elements', 'Open the annotation details'] }, 1);
  assert.ok(step);

  const offscreen = control({ testId: 'map-element-list-area-name-cell', text: 'Offscreen', left: 100, top: -40 });
  const hidden = control({ testId: 'map-element-list-area-name-cell', text: 'Hidden', left: 100, top: 50, visible: false });
  const firstVisible = control({ testId: 'map-element-list-area-name-cell', text: 'Annotations-685', left: 120, top: 412 });
  const secondVisible = control({ testId: 'map-element-list-area-name-cell', text: 'Annotations-686', left: 120, top: 460 });

  const resolved = resolve(page([offscreen, hidden, firstVisible, secondVisible]), step, null, '/aware/manage/map-elements', 1000, 700);
  assert.equal(resolved?.left, 120);
  assert.equal(resolved?.top, 412);
  assert.equal(resolve(page([firstVisible]), step, null, '/aware/manage/map-elements/', 1000, 700)?.left, 120);
  assert.equal(resolve(page([offscreen, hidden]), step, null, '/aware/manage/map-elements', 1000, 700), undefined);
  assert.equal(resolve(page([]), step, null, '/aware/manage/map-elements', 1000, 700), undefined);
  assert.equal(resolve(page([firstVisible]), step, null, '/aware/map-elements/map-element/4128/annotation/overview', 1000, 700), undefined);
  assert.equal(resolve(page([firstVisible]), step, null, '/aware/home', 1000, 700), undefined);
});

test('unprobed, compound, unreachable, and manual Map Annotate Pen steps stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const noHintSteps = [
    ['PEN-ANNOTATE-AUTO-001', 'Sign in as Workspace Admin Test'],
    ['PEN-ANNOTATE-AUTO-001', 'Open Main Menu > Map and wait for the map'],
    ['PEN-ANNOTATE-AUTO-001', 'Open Annotations and select Pen'],
    ['PEN-ANNOTATE-AUTO-003', 'Read the slider'],
    ['PEN-ANNOTATE-AUTO-003', 'Move to both ends'],
    ['PEN-ANNOTATE-AUTO-004', 'Open the colors'],
    ['PEN-ANNOTATE-AUTO-006', 'Select each style'],
    ['PEN-ANNOTATE-AUTO-007', 'Switch to Dark theme'],
    ['PEN-ANNOTATE-AUTO-008', 'Create AI_QA_TEST project'],
    ['PEN-ANNOTATE-AUTO-009', 'Draw a line'],
    ['PEN-ANNOTATE-AUTO-017', 'Set all four'],
    ['PEN-ANNOTATE-AUTO-018', 'Change the color'],
    ['PEN-ANNOTATE-AUTO-018', 'Drag the map'],
    ['PEN-ANNOTATE-AUTO-019', 'Save'],
    ['PEN-ANNOTATE-AUTO-019', 'Reload the map'],
    ['PEN-ANNOTATE-AUTO-022', 'Open Spaces > Projects > AI_QA_TEST project > Controller'],
    ['PEN-ANNOTATE-AUTO-023', 'Select the drawing'],
    ['PEN-ANNOTATE-AUTO-023', 'Change thickness and transparency'],
    ['PEN-ANNOTATE-AUTO-024', 'Open a map with an older drawing'],
    ['PEN-ANNOTATE-AUTO-025', 'Open the map as user B'],
    ['PEN-ANNOTATE-AUTO-026', 'Zoom the map']
  ];
  for (const [id, text] of noHintSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should stay without a hint`);
  }
});
