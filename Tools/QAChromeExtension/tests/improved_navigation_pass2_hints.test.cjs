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
  const { aria = null, visible = true, top = 10 } = options;
  return {
    innerText: text,
    getAttribute: name => name === 'data-testid' ? testId : name === 'aria-label' ? aria : null,
    closest: () => null,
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
  if (!constraints.length) return false;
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

test('Improved Navigation pass 2: Click Manage again twice resolves on /aware/manage/devices only', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const step = forStep({ id: 'IMPROVED-NAV-AUTO-017', steps: ['Click Manage again twice'] }, 0);
  assert.ok(step);

  const manage = control('sidebar-item-dropdown-manage', 'Manage', 12, { top: 200 });
  const manageHidden = control('sidebar-item-dropdown-manage', 'Manage', 12, { top: 200, visible: false });
  const manageOffscreen = control('sidebar-item-dropdown-manage', 'Manage', 12, { top: 600 });

  assert.equal(resolve(page([manage]), step, null, '/aware/manage/devices', 500, 500)?.left, 12);
  assert.equal(resolve(page([manage]), step, null, '/aware/manage/devices/', 500, 500)?.left, 12);
  assert.equal(resolve(page([]), step, null, '/aware/manage/devices', 500, 500), undefined);
  assert.equal(resolve(page([manageHidden]), step, null, '/aware/manage/devices', 500, 500), undefined);
  assert.equal(resolve(page([manageOffscreen]), step, null, '/aware/manage/devices', 500, 500), undefined);
  assert.equal(resolve(page([manage]), step, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([manage]), step, null, '/aware/manage/projects', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: ['Click Manage again twice'] }, 0), undefined);
});

test('Improved Navigation pass 2: project Devices and active Projects rail item resolve on any project id and hide elsewhere', () => {
  const { forStep, resolve } = loadGuidedSteps();

  const openProjDevices = forStep({
    id: 'IMPROVED-NAV-AUTO-026',
    steps: ['Open a project > Devices', 'Click the active Projects rail item twice']
  }, 0);
  assert.ok(openProjDevices);

  const projDevices17240 = control('sidebar-item-link-_aware_projects_project_17240_devices', 'Devices', 90, { top: 260 });
  const projDevices99999 = control('sidebar-item-link-_aware_projects_project_99999_devices', 'Devices', 90, { top: 260 });
  const projDevicesOffscreen = control('sidebar-item-link-_aware_projects_project_99999_devices', 'Devices', 90, { top: 600 });

  assert.equal(resolve(page([projDevices17240]), openProjDevices, null, '/aware/projects/project/17240/dashboard', 500, 500)?.left, 90);
  assert.equal(resolve(page([projDevices99999]), openProjDevices, null, '/aware/projects/project/99999/overview', 500, 500)?.left, 90);
  assert.equal(resolve(page([projDevices17240]), openProjDevices, null, '/aware/projects/project/17240/devices', 500, 500), undefined);
  assert.equal(resolve(page([projDevices17240]), openProjDevices, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([projDevices17240]), openProjDevices, null, '/aware/manage/projects', 500, 500), undefined);
  assert.equal(resolve(page([]), openProjDevices, null, '/aware/projects/project/17240/dashboard', 500, 500), undefined);
  assert.equal(resolve(page([projDevicesOffscreen]), openProjDevices, null, '/aware/projects/project/99999/overview', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: ['Open a project > Devices'] }, 0), undefined);

  const activeProjectsRail = forStep({
    id: 'IMPROVED-NAV-AUTO-026',
    steps: ['Open a project > Devices', 'Click the active Projects rail item twice']
  }, 1);
  assert.ok(activeProjectsRail);

  const projectsDropdown = control('sidebar-item-dropdown-_aware_manage_projects', 'Project Plural Singu', 12, { top: 161 });
  const projectsDropdownOffscreen = control('sidebar-item-dropdown-_aware_manage_projects', 'Project Plural Singu', 12, { top: 600 });

  assert.equal(resolve(page([projectsDropdown]), activeProjectsRail, null, '/aware/projects/project/17240/devices', 500, 500)?.left, 12);
  assert.equal(resolve(page([projectsDropdown]), activeProjectsRail, null, '/aware/projects/project/99999/devices', 500, 500)?.left, 12);
  assert.equal(resolve(page([projectsDropdown]), activeProjectsRail, null, '/aware/projects/project/17240/dashboard', 500, 500), undefined);
  assert.equal(resolve(page([projectsDropdown]), activeProjectsRail, null, '/aware/manage/projects', 500, 500), undefined);
  assert.equal(resolve(page([projectsDropdown]), activeProjectsRail, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([]), activeProjectsRail, null, '/aware/projects/project/17240/devices', 500, 500), undefined);
  assert.equal(resolve(page([projectsDropdownOffscreen]), activeProjectsRail, null, '/aware/projects/project/17240/devices', 500, 500), undefined);
  assert.equal(forStep({ id: 'OTHER-AUTO-001', steps: ['Click the active Projects rail item twice'] }, 0), undefined);
});

test('Improved Navigation pass 2: unreachable, row-shared, and compound guide candidates stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['IMPROVED-NAV-AUTO-007', 'Open More'],
    ['IMPROVED-NAV-AUTO-012', 'Click Home, then Collects, then Map'],
    ['IMPROVED-NAV-AUTO-015', 'Open the URL directly'],
    ['IMPROVED-NAV-AUTO-018', 'Open each submenu'],
    ['IMPROVED-NAV-AUTO-021', 'Open a device in full screen'],
    ['IMPROVED-NAV-AUTO-025', 'Open a project'],
    ['IMPROVED-NAV-AUTO-027', 'Open a project > Alerts > an alert'],
    ['IMPROVED-NAV-AUTO-027', 'Open Manage > Sites > a Subsite'],
    ['IMPROVED-NAV-AUTO-028', 'Open each page'],
    ['IMPROVED-NAV-AUTO-038', 'Open Manage, Reports and Settings'],
    ['IMPROVED-NAV-AUTO-039', 'Open Settings and Projects'],
    ['IMPROVED-NAV-AUTO-042', 'Open Reports split view and an Alerts filter at 1024 px'],
    ['IMPROVED-NAV-AUTO-043', 'Open Settings and Customize > Form'],
    ['IMPROVED-NAV-AUTO-044', 'Open the rail, submenus and Settings'],
    ['IMPROVED-NAV-AUTO-045', 'Open several pages']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should remain without a hint`);
  }
});
