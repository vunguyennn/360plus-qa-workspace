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
  const { aria = null, visible = true, top = 10, inSecondarySidenav = false } = options;
  return {
    innerText: text,
    inSecondarySidenav,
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
  let part = rawPart.trim();
  const secondaryPrefix = '[data-testid="main-layout-secondary-sidenav"] ';
  if (part.startsWith(secondaryPrefix)) {
    if (!node.inSecondarySidenav) return false;
    part = part.slice(secondaryPrefix.length);
  }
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

test('rail collapse and expand steps resolve toggle control with matching aria-label on /aware/* pages', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const collapseBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Collapse' });
  const expandBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Expand' });

  const collapseStep = forStep({ id: 'IMPROVED-NAV-AUTO-006', steps: ['Collapse the rail'] }, 0);
  assert.ok(collapseStep);
  assert.equal(resolve(page([collapseBtn]), collapseStep, null, '/aware/home', 500, 500)?.left, 8);
  assert.equal(resolve(page([expandBtn]), collapseStep, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([]), collapseStep, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([collapseBtn]), collapseStep, null, '/login', 500, 500), undefined);

  for (const [id, text] of [
    ['IMPROVED-NAV-AUTO-003', 'Expand again'],
    ['IMPROVED-NAV-AUTO-041', 'Open the rail control']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);
    assert.equal(resolve(page([expandBtn]), step, null, '/aware/manage/projects', 500, 500)?.left, 8);
    assert.equal(resolve(page([collapseBtn]), step, null, '/aware/manage/projects', 500, 500), undefined);
    assert.equal(resolve(page([]), step, null, '/aware/manage/projects', 500, 500), undefined);
    assert.equal(resolve(page([expandBtn]), step, null, '/login', 500, 500), undefined);
  }
});

test('global rail steps resolve visible rail items, guide toggle when collapsed, and hide on destination routes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const expandBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Expand' });
  const collapseBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Collapse' });

  // Open Manage & Open a submenu
  const manageVisible = control('sidebar-item-dropdown-manage', 'Manage', 60);
  const manageCollapsed = control('sidebar-item-dropdown-manage', 'Manage', 60, { visible: false });
  const manageOffscreen = control('sidebar-item-dropdown-manage', 'Manage', 60, { top: 600 });
  for (const [id, text] of [
    ['IMPROVED-NAV-AUTO-012', 'Open Manage'],
    ['IMPROVED-NAV-AUTO-022', 'Open Manage'],
    ['IMPROVED-NAV-AUTO-040', 'Open Manage'],
    ['IMPROVED-NAV-AUTO-020', 'Open a submenu']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, `${id}: ${text} should have a hint`);
    assert.equal(resolve(page([collapseBtn, manageVisible]), step, null, '/aware/home', 500, 500)?.left, 60);
    assert.equal(resolve(page([expandBtn, manageCollapsed]), step, null, '/aware/home', 500, 500)?.left, 8);
    assert.equal(resolve(page([collapseBtn, manageOffscreen]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([collapseBtn]), step, null, '/aware/home', 500, 500), undefined);
    assert.equal(resolve(page([collapseBtn, manageVisible]), step, null, '/login', 500, 500), undefined);
  }

  // Open Alert Center for the first time & Return to Alert Center
  const alertVisible = control('sidebar-item-dropdown-alertCenter', 'Alert Center', 60);
  const alertCollapsed = control('sidebar-item-dropdown-alertCenter', 'Alert Center', 60, { visible: false });
  for (const [id, text, startPath] of [
    ['IMPROVED-NAV-AUTO-013', 'Open Alert Center for the first time', '/aware/home'],
    ['IMPROVED-NAV-AUTO-014', 'Return to Alert Center', '/aware/map']
  ]) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step);
    assert.equal(resolve(page([collapseBtn, alertVisible]), step, null, startPath, 500, 500)?.left, 60);
    assert.equal(resolve(page([expandBtn, alertCollapsed]), step, null, startPath, 500, 500)?.left, 8);
    assert.equal(resolve(page([collapseBtn, alertVisible]), step, null, '/aware/alerts-center/insights-and-kpis', 500, 500), undefined);
    assert.equal(resolve(page([expandBtn, alertCollapsed]), step, null, '/aware/alerts-center/action-alerts', 500, 500), undefined);
    assert.equal(resolve(page([collapseBtn]), step, null, startPath, 500, 500), undefined);
  }

  // Go to Map
  const mapVisible = control('sidebar-item-link-_aware_map', 'Map', 60);
  const mapCollapsed = control('sidebar-item-link-_aware_map', 'Map', 60, { visible: false });
  const goMap = forStep({ id: 'IMPROVED-NAV-AUTO-014', steps: ['Go to Map'] }, 0);
  assert.ok(goMap);
  assert.equal(resolve(page([collapseBtn, mapVisible]), goMap, null, '/aware/alerts-center/action-alerts', 500, 500)?.left, 60);
  assert.equal(resolve(page([expandBtn, mapCollapsed]), goMap, null, '/aware/alerts-center/action-alerts', 500, 500)?.left, 8);
  assert.equal(resolve(page([collapseBtn, mapVisible]), goMap, null, '/aware/map', 500, 500), undefined);
  assert.equal(resolve(page([expandBtn, mapCollapsed]), goMap, null, '/aware/map', 500, 500), undefined);
  assert.equal(resolve(page([collapseBtn]), goMap, null, '/aware/home', 500, 500), undefined);

  // Open Reports on a large screen
  const reportsVisible = control('sidebar-item-dropdown-reportsAnalytics', 'Reports', 60);
  const reportsCollapsed = control('sidebar-item-dropdown-reportsAnalytics', 'Reports', 60, { visible: false });
  const openReports = forStep({ id: 'IMPROVED-NAV-AUTO-021', steps: ['Open Reports on a large screen'] }, 0);
  assert.ok(openReports);
  assert.equal(resolve(page([collapseBtn, reportsVisible]), openReports, null, '/aware/home', 500, 500)?.left, 60);
  assert.equal(resolve(page([expandBtn, reportsCollapsed]), openReports, null, '/aware/home', 500, 500)?.left, 8);
  assert.equal(resolve(page([collapseBtn, reportsVisible]), openReports, null, '/aware/reports-and-analytics/report-subscriptions', 500, 500), undefined);
  assert.equal(resolve(page([collapseBtn]), openReports, null, '/aware/home', 500, 500), undefined);
});

test('submenu navigation steps guide submenu item, rail dropdown, or rail toggle and stop on destination route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const expandBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Expand' });
  const collapseBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Collapse' });

  // Open Manage > Devices
  const manageVisible = control('sidebar-item-dropdown-manage', 'Manage', 60);
  const manageCollapsed = control('sidebar-item-dropdown-manage', 'Manage', 60, { visible: false });
  const devicesLink = control('sidebar-item-link-_aware_manage_devices', 'Devices', 120);
  const manageDevices = forStep({ id: 'IMPROVED-NAV-AUTO-017', steps: ['Open Manage > Devices'] }, 0);
  assert.ok(manageDevices);
  assert.equal(resolve(page([collapseBtn, manageVisible, devicesLink]), manageDevices, null, '/aware/home', 500, 500)?.left, 120);
  assert.equal(resolve(page([collapseBtn, manageVisible]), manageDevices, null, '/aware/home', 500, 500)?.left, 60);
  assert.equal(resolve(page([expandBtn, manageCollapsed]), manageDevices, null, '/aware/home', 500, 500)?.left, 8);
  assert.equal(resolve(page([collapseBtn, manageVisible, devicesLink]), manageDevices, null, '/aware/manage/devices', 500, 500), undefined);
  assert.equal(resolve(page([collapseBtn]), manageDevices, null, '/aware/home', 500, 500), undefined);

  // Open Reports > History with the submenu open
  const reportsVisible = control('sidebar-item-dropdown-reportsAnalytics', 'Reports', 60);
  const reportsCollapsed = control('sidebar-item-dropdown-reportsAnalytics', 'Reports', 60, { visible: false });
  const historyLink = control('sidebar-item-link-_aware_reports-and-analytics_history-in-report', 'History', 120);
  const reportsHistory = forStep({ id: 'IMPROVED-NAV-AUTO-019', steps: ['Open Reports > History with the submenu open'] }, 0);
  assert.ok(reportsHistory);
  assert.equal(resolve(page([collapseBtn, reportsVisible, historyLink]), reportsHistory, null, '/aware/home', 500, 500)?.left, 120);
  assert.equal(resolve(page([collapseBtn, reportsVisible]), reportsHistory, null, '/aware/home', 500, 500)?.left, 60);
  assert.equal(resolve(page([expandBtn, reportsCollapsed]), reportsHistory, null, '/aware/home', 500, 500)?.left, 8);
  assert.equal(resolve(page([collapseBtn, reportsVisible, historyLink]), reportsHistory, null, '/aware/reports-and-analytics/history-in-report', 500, 500), undefined);

  // Open Manage > Spaces > Projects (disambiguated inside secondary sidenav)
  const railProjects = control('sidebar-item-link-_aware_manage_projects', 'Project Plural Singu', 120, { inSecondarySidenav: false });
  const submenuProjects = control('sidebar-item-link-_aware_manage_projects', 'Project Plural Singu', 180, { inSecondarySidenav: true });
  const manageProjects = forStep({ id: 'IMPROVED-NAV-AUTO-024', steps: ['Open Manage > Spaces > Projects'] }, 0);
  assert.ok(manageProjects);
  assert.equal(resolve(page([collapseBtn, manageVisible, railProjects, submenuProjects]), manageProjects, null, '/aware/home', 500, 500)?.left, 180);
  assert.equal(resolve(page([collapseBtn, manageVisible, railProjects]), manageProjects, null, '/aware/home', 500, 500)?.left, 60);
  assert.equal(resolve(page([expandBtn, manageCollapsed]), manageProjects, null, '/aware/home', 500, 500)?.left, 8);
  assert.equal(resolve(page([collapseBtn, manageVisible, submenuProjects]), manageProjects, null, '/aware/manage/projects', 500, 500), undefined);
});

test('project detail Devices steps resolve within project route scopes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const projectDevicesLink = control('sidebar-item-link-_aware_projects_project_17240_devices', 'Devices', 80);

  const selectDevices = forStep({ id: 'IMPROVED-NAV-AUTO-025', steps: ['Open a project', 'Select Devices', 'Select Devices again'] }, 1);
  assert.ok(selectDevices);
  assert.equal(resolve(page([projectDevicesLink]), selectDevices, null, '/aware/projects/project/17240/dashboard', 500, 500)?.left, 80);
  assert.equal(resolve(page([projectDevicesLink]), selectDevices, null, '/aware/projects/project/17240/devices', 500, 500), undefined);
  assert.equal(resolve(page([projectDevicesLink]), selectDevices, null, '/aware/home', 500, 500), undefined);
  assert.equal(resolve(page([]), selectDevices, null, '/aware/projects/project/17240/dashboard', 500, 500), undefined);

  const selectDevicesAgain = forStep({ id: 'IMPROVED-NAV-AUTO-025', steps: ['Open a project', 'Select Devices', 'Select Devices again'] }, 2);
  assert.ok(selectDevicesAgain);
  assert.equal(resolve(page([projectDevicesLink]), selectDevicesAgain, null, '/aware/projects/project/17240/devices', 500, 500)?.left, 80);
  assert.equal(resolve(page([projectDevicesLink]), selectDevicesAgain, null, '/aware/projects/project/17240/dashboard', 500, 500), undefined);
  assert.equal(resolve(page([]), selectDevicesAgain, null, '/aware/projects/project/17240/devices', 500, 500), undefined);
});

test('workspace settings steps resolve probed controls within their path scopes', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const expandBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Expand' });
  const collapseBtn = control('primary-toolbar-toggle-compact-sidebar-button', '', 8, { aria: 'Collapse' });
  const settingsRail = control('sidebar-item-dropdown-_aware_workspace-settings', 'Settings', 60);
  const settingsRailCollapsed = control('sidebar-item-dropdown-_aware_workspace-settings', 'Settings', 60, { visible: false });

  // Open General > Date and Time
  const dateTimePanel = control('workspace-settings-general-date-time-panel', 'Date & Time', 180);
  const dateTimeStep = forStep({ id: 'IMPROVED-NAV-AUTO-031', steps: ['Open General > Date and Time'] }, 0);
  assert.ok(dateTimeStep);
  assert.equal(resolve(page([dateTimePanel]), dateTimeStep, null, '/aware/workspace-settings/general', 500, 500)?.left, 180);
  assert.equal(resolve(page([dateTimePanel]), dateTimeStep, null, '/aware/workspace-settings/security-policies', 500, 500), undefined);
  assert.equal(resolve(page([]), dateTimeStep, null, '/aware/workspace-settings/general', 500, 500), undefined);

  // Open Security Policies > Security Roles
  const rolesLink = control('workspace-settings-security-policies-security-roles-link', 'Security Roles', 180);
  const rolesStep = forStep({ id: 'IMPROVED-NAV-AUTO-031', steps: ['Open Security Policies > Security Roles'] }, 0);
  assert.ok(rolesStep);
  assert.equal(resolve(page([rolesLink]), rolesStep, null, '/aware/workspace-settings/security-policies', 500, 500)?.left, 180);
  assert.equal(resolve(page([rolesLink]), rolesStep, null, '/aware/workspace-settings/general', 500, 500), undefined);
  assert.equal(resolve(page([]), rolesStep, null, '/aware/workspace-settings/security-policies', 500, 500), undefined);

  // Open Security Policies > Access Control
  const accessLink = control('workspace-settings-security-policies-access-control-link', 'Access Control', 180);
  const accessStep = forStep({ id: 'IMPROVED-NAV-AUTO-034', steps: ['Open Security Policies > Access Control'] }, 0);
  assert.ok(accessStep);
  assert.equal(resolve(page([accessLink]), accessStep, null, '/aware/workspace-settings/security-policies', 500, 500)?.left, 180);
  assert.equal(resolve(page([accessLink]), accessStep, null, '/aware/workspace-settings/project-management', 500, 500), undefined);
  assert.equal(resolve(page([]), accessStep, null, '/aware/workspace-settings/security-policies', 500, 500), undefined);

  // Open Templates
  const templatesLink = control('sidebar-item-link-_aware_workspace-settings_templates', 'Templates', 120);
  const templatesStep = forStep({ id: 'IMPROVED-NAV-AUTO-033', steps: ['Open Templates'] }, 0);
  assert.ok(templatesStep);
  assert.equal(resolve(page([collapseBtn, settingsRail, templatesLink]), templatesStep, null, '/aware/workspace-settings/general', 500, 500)?.left, 120);
  assert.equal(resolve(page([collapseBtn, settingsRail]), templatesStep, null, '/aware/workspace-settings/general', 500, 500)?.left, 60);
  assert.equal(resolve(page([expandBtn, settingsRailCollapsed]), templatesStep, null, '/aware/workspace-settings/general', 500, 500)?.left, 8);
  assert.equal(resolve(page([collapseBtn, settingsRail, templatesLink]), templatesStep, null, '/aware/workspace-settings/templates', 500, 500), undefined);
  assert.equal(resolve(page([collapseBtn, settingsRail, templatesLink]), templatesStep, null, '/aware/home', 500, 500), undefined);

  // Select Device Configs
  const deviceConfigsLink = control('workspace-settings-templates-device-configs-link', 'Device Configs', 180);
  const deviceConfigsStep = forStep({ id: 'IMPROVED-NAV-AUTO-033', steps: ['Select Device Configs'] }, 0);
  assert.ok(deviceConfigsStep);
  assert.equal(resolve(page([deviceConfigsLink]), deviceConfigsStep, null, '/aware/workspace-settings/templates', 500, 500)?.left, 180);
  assert.equal(resolve(page([deviceConfigsLink]), deviceConfigsStep, null, '/aware/workspace-settings/templates/device-configs', 500, 500), undefined);
  assert.equal(resolve(page([]), deviceConfigsStep, null, '/aware/workspace-settings/templates', 500, 500), undefined);

  // Open Documents
  const customizeLink = control('sidebar-item-link-_aware_workspace-settings_customize', 'Customize', 120);
  const documentsLink = control('workspace-settings-customize-documents-link', 'Documents', 180);
  const documentsStep = forStep({ id: 'IMPROVED-NAV-AUTO-035', steps: ['Open Documents'] }, 0);
  assert.ok(documentsStep);
  assert.equal(resolve(page([collapseBtn, settingsRail, customizeLink]), documentsStep, null, '/aware/workspace-settings/general', 500, 500)?.left, 120);
  assert.equal(resolve(page([collapseBtn, settingsRail]), documentsStep, null, '/aware/workspace-settings/general', 500, 500)?.left, 60);
  assert.equal(resolve(page([expandBtn, settingsRailCollapsed]), documentsStep, null, '/aware/workspace-settings/general', 500, 500)?.left, 8);
  assert.equal(resolve(page([documentsLink]), documentsStep, null, '/aware/workspace-settings/customize', 500, 500)?.left, 180);
  assert.equal(resolve(page([collapseBtn, settingsRail, customizeLink, documentsLink]), documentsStep, null, '/aware/workspace-settings/customize-documents', 500, 500), undefined);
  assert.equal(resolve(page([collapseBtn, settingsRail, customizeLink]), documentsStep, null, '/aware/home', 500, 500), undefined);
});

test('unreachable, compound, hover/keyboard/zoom/resize, favorite, mutating, and judging steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  const manualSteps = [
    ['IMPROVED-NAV-AUTO-001', 'Sign in as Workspace Admin Test in the Plus QA workspace (desktop 1440 px)'],
    ['IMPROVED-NAV-AUTO-001', 'Wait for Home to load'],
    ['IMPROVED-NAV-AUTO-002', 'Favorite a page'],
    ['IMPROVED-NAV-AUTO-002', 'Inspect the rail and the top bar'],
    ['IMPROVED-NAV-AUTO-004', 'Hover, tab with the keyboard and select items'],
    ['IMPROVED-NAV-AUTO-005', 'Visit Map, then Projects, then Settings'],
    ['IMPROVED-NAV-AUTO-006', 'Hover and tab to items'],
    ['IMPROVED-NAV-AUTO-007', 'Reduce the window height'],
    ['IMPROVED-NAV-AUTO-007', 'Open More'],
    ['IMPROVED-NAV-AUTO-008', 'Use Tab and Enter'],
    ['IMPROVED-NAV-AUTO-009', 'Zoom the browser'],
    ['IMPROVED-NAV-AUTO-010', 'Read rail and submenu labels'],
    ['IMPROVED-NAV-AUTO-011', 'Select each of the four items'],
    ['IMPROVED-NAV-AUTO-012', 'Click Home, then Collects, then Map'],
    ['IMPROVED-NAV-AUTO-017', 'Click Manage again twice'],
    ['IMPROVED-NAV-AUTO-020', 'Inspect the close button'],
    ['IMPROVED-NAV-AUTO-022', 'Use Smart Search and hotkeys'],
    ['IMPROVED-NAV-AUTO-026', 'Click the active Projects rail item twice'],
    ['IMPROVED-NAV-AUTO-029', 'Use Duplicate on a project'],
    ['IMPROVED-NAV-AUTO-032', 'Check each category'],
    ['IMPROVED-NAV-AUTO-035', 'Save Email settings'],
    ['IMPROVED-NAV-AUTO-035', 'Change Startup Page'],
    ['IMPROVED-NAV-AUTO-037', 'Favorite several Settings pages including Access Control'],
    ['IMPROVED-NAV-AUTO-038', 'Open Manage, Reports and Settings'],
    ['IMPROVED-NAV-AUTO-039', 'Open Settings and Projects'],
    ['IMPROVED-NAV-AUTO-041', 'Resize to 1279 px'],
    ['IMPROVED-NAV-AUTO-042', 'Open Reports split view and an Alerts filter at 1024 px'],
    ['IMPROVED-NAV-AUTO-043', 'Switch to Dark theme'],
    ['IMPROVED-NAV-AUTO-043', 'Hover rail child items'],
    ['IMPROVED-NAV-AUTO-043', 'Open Settings and Customize > Form'],
    ['IMPROVED-NAV-AUTO-044', 'Switch language'],
    ['IMPROVED-NAV-AUTO-044', 'Open the rail, submenus and Settings'],
    ['IMPROVED-NAV-AUTO-045', 'Open Smart Search and Home Recent Visits']
  ];
  for (const [id, text] of manualSteps) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, `${id}: ${text} should be manual`);
  }
});
