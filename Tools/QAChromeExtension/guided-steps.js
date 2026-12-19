(() => {
  const case001 = 'RULES-NOTE-SUBMITTED-AUTO-001';
  const case002 = 'RULES-NOTE-SUBMITTED-AUTO-002';
  const case003 = 'RULES-NOTE-SUBMITTED-AUTO-003';
  const devicesCase = 'MANAGE-DEVICES-AUTO-006';
  const devicesStep = {
    instruction: 'Open filters and New Device', path: '/aware/manage/devices',
    target: { kind: 'buttonLabel', value: 'New Device' }
  };
  const navigation = 'Open Spaces > Projects > AI_QA_TEST project > Rules';
  const buttons = 'button, [role="button"], [role="tab"], a[href]';
  const controls = `${buttons}, input:not([type="hidden"]), select, textarea, [role="menuitem"], [role="option"], [role="checkbox"], [role="radio"], [role="switch"], [role="combobox"]`;
  const dialogContainers = 'mat-mdc-dialog-container, [role="dialog"]';
  const nameField = { selector: 'input[data-testid="create-new-rule-input-name"]', dialog: true };
  const noteSubmitted = { selector: 'mat-radio-button, [role="radio"]', name: /^Note Submitted(?:\s+NEW)?$/i, dialog: true };
  const noteTemplates = { selector: 'mat-select, [role="combobox"]', name: /^(?:Select )?Note Templates$/i, dialog: true, collapsed: true };
  const wizardNext = { selector: buttons, name: /^Next$/i, tab: 'Details', dialog: true };

  const rulesNavigation = {
    targets: [
      { selector: '[data-testid^="sidebar-item-link-"][data-testid$="_rules"]', name: /^Rules$/i, project: true },
      { selector: '[data-testid="project-list-name-cell"]', name: /^AI_QA_TEST(?:_|$)/i, projectList: true, requireUnique: true },
      { selector: 'input[data-testid="project-list-search-input"]', projectList: true },
      { selector: 'mat-sidenav [data-testid="sidebar-item-link-_aware_manage_projects"]', outsideProject: true },
      { selector: '[data-testid="sidebar-item-dropdown-manage"]', outsideProject: true }
    ]
  };
  const ruleSteps = new Map([
    [navigation, rulesNavigation],
    ['Click New Rule', {
      path: '/aware/projects/project/:id/rules',
      // Observed 2026-12-12 (build 5.1.0.1294): an icon button with only a tooltip, so the label alone never matches.
      targets: [{ selector: buttons, exactName: 'New Rule' }, { selector: '[data-testid="projects-rules-add-rule-to-project-button"]' }]
    }]
  ]);
  const steps = {
    3: { text: 'Enter Rule Name AI_QA_TEST_NS_<run ID>', targets: [nameField] },
    4: {
      text: 'Select the Note Submitted trigger',
      targets: [{ ...noteSubmitted, unchecked: true }, wizardNext]
    },
    5: {
      text: 'Select both templates',
      targets: [noteTemplates]
    },
    6: {
      text: 'Save',
      targets: [
        { selector: buttons, name: /^Save but Don['’]t Activate$/i, dialog: true },
        { selector: buttons, name: /^Next$/i, tab: /^(Trigger|Alert)$/, dialog: true }
      ]
    }
  };
  const readTriggers = {
    text: 'Read the Trigger Type options',
    allowNoTarget: true,
    targets: [wizardNext, { ...nameField, empty: true, tab: 'Details' }]
  };
  const inspectTemplates = { ...steps[4], targets: [...steps[4].targets, { ...noteTemplates, tab: 'Trigger' }] };
  for (const step of [steps[3], steps[4], steps[5], readTriggers]) {
    ruleSteps.set(step.text, step);
  }
  ruleSteps.set('Open Note Templates again', { targets: [noteTemplates] });
  ruleSteps.set('Inspect Note Submitted', { allowNoTarget: true, targets: [noteSubmitted] });
  ruleSteps.set('Open the Rules list', { targets: [rulesNavigation.targets[0]] });
  ruleSteps.set('Open Rules', { targets: [rulesNavigation.targets[0]] });
  ruleSteps.set('Next to Alert', { targets: [{ ...wizardNext, tab: 'Trigger' }] });

  // Alert Center and Project Notes targets observed on QA build 5.1.0.1294, 2026-12-12.
  const alertCenterPath = /^\/aware\/alerts-center(?:\/|$)/;
  const alertLists = /^\/aware\/alerts-center\/(?:info|action)-alerts$/;
  const alertCenterEntry = {
    selector: '[data-testid="sidebar-item-dropdown-alertCenter"], [data-testid="main-sidebar-item-alertCenter"]',
    outside: alertCenterPath
  };
  const alertLink = kind => ({
    selector: `[data-testid="sidebar-item-link-_aware_alerts-center_${kind}-alerts"]`,
    outside: new RegExp(`^/aware/alerts-center/${kind}-alerts$`)
  });
  ruleSteps.set('Open Alert Center > Info Alerts (or Action Alerts for an action rule)', { targets: [alertCenterEntry] });
  ruleSteps.set('Open Alert Center > Info Alerts', { targets: [alertLink('info'), alertCenterEntry] });
  ruleSteps.set('Open Alert Center > Action Alerts', { targets: [alertLink('action'), alertCenterEntry] });
  ruleSteps.set('Open Action Alerts', { targets: [alertLink('action'), alertCenterEntry] });
  ruleSteps.set('New Rule', ruleSteps.get('Click New Rule'));
  ruleSteps.set('Search the rule name', {
    targets: [{ selector: 'input[placeholder^="Search by device, rule name"]', within: alertLists }]
  });
  ruleSteps.set('Click the Note Submitted header filter', { targets: [{
    selector: '[data-testid="shared-ts-widget-table-toggle-quick-filter-status-action"]', name: /^\d+ Note Submitted$/i,
    within: /^\/aware\/alerts-center\/info-alerts$/
  }] });
  ruleSteps.set('Open the Alerts filter panel', {
    targets: [{ selector: '[data-testid="alerts-center-toolbar-filter-button"]', within: alertLists }]
  });
  ruleSteps.set('Open Spaces > Projects > AI_QA_TEST project > Notes', { targets: [
    { selector: '[data-testid^="sidebar-item-link-"][data-testid$="_notes"]', name: /^Notes$/i, project: true },
    ...rulesNavigation.targets.slice(1)
  ] });
  ruleSteps.set('Click New Note > Standard', {
    path: '/aware/projects/project/:id/notes',
    targets: [
      { selector: '[role="menuitem"][data-testid="project-detail-note-button-add-standard"]' },
      { selector: '[data-testid="project-detail-note-button-add"]' }
    ]
  });

  // Subsite Rules targets observed on QA build 5.1.0.1294, 2026-12-12.
  // Insights widget (project Overview) is not mapped: the probed Insights & KPIs page is a different surface.
  const subsitePath = /^\/aware\/subsites\/subsite\/\d+(?:\/|$)/;
  const subsiteRulesPath = /^\/aware\/subsites\/subsite\/\d+\/rules$/;
  const subsiteArea = /^\/aware\/(?:manage\/subsites(?:\/|$)|subsites\/subsite\/\d+(?:\/|$))/;
  ruleSteps.set('Open Spaces > Subsites > [Subsite] > Rules > New Rule', {
    targets: [
      { selector: 'button[data-testid="subsite-rules-button-addrulestosubsite"]', within: subsiteRulesPath },
      { selector: 'button[data-testid="no-data-action-button"]', name: /^New Rule$/i, within: subsiteRulesPath },
      { selector: 'a[data-testid="subsite-detail-link-tab-link"]', name: /^Rules$/i, within: subsitePath, outside: subsiteRulesPath },
      { selector: '[data-testid="sidebar-item-link-_aware_manage_subsites"]', outside: subsiteArea },
      { selector: '[data-testid="sidebar-item-dropdown-manage"]', outside: subsiteArea }
    ]
  });

  const normalize = value => value?.replace(/\s+/g, ' ').trim();
  const projectPath = /^\/aware\/projects\/project\/\d+(?:\/|$)/;
  const projectListPath = /^\/aware\/manage\/projects\/?$/;
  const isPilot = id => id === case001 || id === case002 || id === case003;
  const cleanPath = path => path.replace(/\/+$/, '') || '/';
  const devicesPath = '/aware/manage/devices';
  const deviceOverview = '/aware/devices/device/:id/overview';
  const sharedDeviceSteps = new Map([
    ['Open Manage > Devices', ['/aware/home', 'testId', 'sidebar-item-dropdown-manage']],
    ['Open the Config tab', [deviceOverview, 'controlLabel', 'Config']],
    ['Open the Command tab', [deviceOverview, 'controlLabel', 'Command']],
    ['Click New Device > Camera', [devicesPath, 'buttonLabel', 'New Device']],
    ['Choose RTMP Stream', [devicesPath, 'controlLabel', 'Stream Source Type']],
    ['Fill Serial Number', [devicesPath, 'controlLabel', 'Serial Number']],
    ['Click Display Attributes (tune icon)', [deviceOverview, 'testId', 'device-overview-map-display-attributes-btn']],
    ['Open Map', [devicesPath, 'testId', 'sidebar-item-link-_aware_map']]
  ]);

  // Improved Navigation targets probed on QA (nav_findings.md).
  const awarePath = /^\/aware(?:\/|$)/;
  const mapPath = /^\/aware\/map(?:\/|$)/;
  const manageDevicesPath = /^\/aware\/manage\/devices(?:\/|$)/;
  const reportsPath = /^\/aware\/reports-and-analytics(?:\/|$)/;
  const reportsHistoryPath = /^\/aware\/reports-and-analytics\/history-in-report(?:\/|$)/;
  const projectDevicesPath = /^\/aware\/projects\/project\/\d+\/devices(?:\/|$)/;
  const settingsPath = /^\/aware\/workspace-settings(?:\/|$)/;
  const settingsTemplatesRoute = /^\/aware\/workspace-settings\/templates(?:\/|$)/;
  const settingsCustomizeRoute = /^\/aware\/workspace-settings\/customize$/;
  const settingsCustomizeOrDocs = /^\/aware\/workspace-settings\/customize(?:-documents)?(?:\/|$)/;
  const railToggle = 'button[data-testid="primary-toolbar-toggle-compact-sidebar-button"]';
  const railExpand = { selector: railToggle, name: /^Expand$/i, within: awarePath };
  const railCollapse = { selector: railToggle, name: /^Collapse$/i, within: awarePath };
  const expandRail = (outside, within = awarePath) => outside ? { ...railExpand, within, outside } : { ...railExpand, within };
  const openManageRail = {
    visibleOnly: true,
    targets: [
      { selector: 'div[data-testid="sidebar-item-dropdown-manage"]', within: awarePath },
      expandRail()
    ]
  };
  const openAlertCenterRail = {
    visibleOnly: true,
    targets: [
      { selector: 'div[data-testid="sidebar-item-dropdown-alertCenter"]', within: awarePath, outside: alertCenterPath },
      expandRail(alertCenterPath)
    ]
  };
  const navSteps = new Map([
    ['Collapse the rail', { visibleOnly: true, targets: [railCollapse] }],
    ['Expand again', { visibleOnly: true, targets: [railExpand] }],
    ['Open the rail control', { visibleOnly: true, targets: [railExpand] }],
    ['Open Manage', openManageRail],
    ['Open a submenu', openManageRail],
    ['Open Alert Center for the first time', openAlertCenterRail],
    ['Return to Alert Center', openAlertCenterRail],
    ['Go to Map', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="sidebar-item-link-_aware_map"]', within: awarePath, outside: mapPath },
        expandRail(mapPath)
      ]
    }],
    ['Open Manage > Devices', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="sidebar-item-link-_aware_manage_devices"]', within: awarePath, outside: manageDevicesPath },
        { selector: 'div[data-testid="sidebar-item-dropdown-manage"]', within: awarePath, outside: manageDevicesPath },
        expandRail(manageDevicesPath)
      ]
    }],
    ['Open Reports on a large screen', {
      visibleOnly: true,
      targets: [
        { selector: 'div[data-testid="sidebar-item-dropdown-reportsAnalytics"]', within: awarePath, outside: reportsPath },
        expandRail(reportsPath)
      ]
    }],
    ['Open Reports > History with the submenu open', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="sidebar-item-link-_aware_reports-and-analytics_history-in-report"]', within: awarePath, outside: reportsHistoryPath },
        { selector: 'div[data-testid="sidebar-item-dropdown-reportsAnalytics"]', within: awarePath, outside: reportsHistoryPath },
        expandRail(reportsHistoryPath)
      ]
    }],
    ['Open Manage > Spaces > Projects', {
      visibleOnly: true,
      targets: [
        { selector: '[data-testid="main-layout-secondary-sidenav"] a[data-testid="sidebar-item-link-_aware_manage_projects"]', within: awarePath, outside: projectListPath },
        { selector: 'div[data-testid="sidebar-item-dropdown-manage"]', within: awarePath, outside: projectListPath },
        expandRail(projectListPath)
      ]
    }],
    ['Select Devices', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_devices"]', within: projectPath, outside: projectDevicesPath }
      ]
    }],
    ['Select Devices again', {
      path: '/aware/projects/project/:id/devices',
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_devices"]' }
      ]
    }],
    ['Open General > Date and Time', {
      path: '/aware/workspace-settings/general',
      visibleOnly: true,
      targets: [
        { selector: 'mat-expansion-panel[data-testid="workspace-settings-general-date-time-panel"]' }
      ]
    }],
    ['Open Security Policies > Security Roles', {
      path: '/aware/workspace-settings/security-policies',
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="workspace-settings-security-policies-security-roles-link"]' }
      ]
    }],
    ['Open Security Policies > Access Control', {
      path: '/aware/workspace-settings/security-policies',
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="workspace-settings-security-policies-access-control-link"]' }
      ]
    }],
    ['Open Templates', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="sidebar-item-link-_aware_workspace-settings_templates"]', within: settingsPath, outside: settingsTemplatesRoute },
        { selector: 'div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', within: settingsPath, outside: settingsTemplatesRoute },
        expandRail(settingsTemplatesRoute, settingsPath)
      ]
    }],
    ['Select Device Configs', {
      path: '/aware/workspace-settings/templates',
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="workspace-settings-templates-device-configs-link"]' }
      ]
    }],
    ['Open Documents', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="workspace-settings-customize-documents-link"]', within: settingsCustomizeRoute },
        { selector: 'a[data-testid="sidebar-item-link-_aware_workspace-settings_customize"]', within: settingsPath, outside: settingsCustomizeOrDocs },
        { selector: 'div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', within: settingsPath, outside: settingsCustomizeOrDocs },
        expandRail(settingsCustomizeOrDocs, settingsPath)
      ]
    }]
  ]);

  // Improved Navigation pass 2: single probed desktop-rail controls from findings.md.
  const navPass2Steps = new Map([
    ['Click Manage again twice', {
      path: '/aware/manage/devices',
      visibleOnly: true,
      targets: [
        { selector: 'div[data-testid="sidebar-item-dropdown-manage"]' }
      ]
    }],
    ['Open a project > Devices', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_devices"]', within: projectPath, outside: projectDevicesPath }
      ]
    }],
    ['Click the active Projects rail item twice', {
      path: '/aware/projects/project/:id/devices',
      visibleOnly: true,
      targets: [
        { selector: 'div[data-testid="sidebar-item-dropdown-_aware_manage_projects"]' }
      ]
    }]
  ]);

  // Workspace Settings workbook controls observed in findings.md.
  const workspaceControl = (path, id) => ({ path, visibleOnly: true, targets: [{ selector: `[data-testid="${id}"]` }] });
  const workspaceNav = (id, destination) => ({ visibleOnly: true, targets: [{
    selector: `[data-testid="${id}"]`, within: awarePath, outside: destination
  }] });
  const workspaceSettingsSteps = new Map([
    ['Expand Date & Time', workspaceControl('/aware/workspace-settings/general', 'workspace-settings-general-date-time-panel')],
    ['Open Access Control > Customize Bookmarks', workspaceControl('/aware/workspace-settings/project-management', 'workspace-settings-project-management-bookmarks-panel')],
    ['Open Account > Preferences > Date & Time', workspaceControl('/aware/users/user/:id/preferences', 'user-detail-preferences-date-time-panel')],
    ['Open Settings > General', workspaceNav('sidebar-item-link-_aware_workspace-settings_general', /^\/aware\/workspace-settings\/general\/?$/)],
    ['Open Date Format', workspaceControl('/aware/workspace-settings/general', 'workspace-settings-general-date-format-select')],
    ['Open Report Subscriptions start time', workspaceControl('/aware/reports-and-analytics/report-subscriptions', 'report-subscription-start-time-select')],
    ['Open Settings > Security Policies > Security Roles', workspaceControl('/aware/workspace-settings/security-policies', 'workspace-settings-security-policies-security-roles-link')],
    ['Open Settings > Access Control', workspaceControl('/aware/workspace-settings/security-policies', 'workspace-settings-security-policies-access-control-link')],
    ['Open Settings > Data Retention > Files', workspaceControl('/aware/workspace-settings/security-policies', 'workspace-settings-security-policies-data-retention-link')],
    ['Open History report', workspaceNav('sidebar-item-link-_aware_reports-and-analytics_history-in-report', /^\/aware\/reports-and-analytics\/history-in-report\/?$/)],
    ['Open Settings > 3rd Party Integrations', workspaceNav('sidebar-item-link-_aware_workspace-settings_3rd-party-integrations', /^\/aware\/workspace-settings\/3rd-party-integrations\/?$/)],
    ['Open Settings > Templates', workspaceNav('sidebar-item-link-_aware_workspace-settings_templates', /^\/aware\/workspace-settings\/templates(?:\/|$)/)],
    ['Open Device Forwards tab', workspaceControl('/aware/workspace-settings/templates', 'workspace-settings-templates-device-forward-link')],
    ['Open Home Screen', workspaceControl('/aware/workspace-settings/templates', 'workspace-settings-templates-home-screen-link')]
  ]);

  // Encryption Key workbook controls observed in findings.md.
  const encryptionKeySteps = new Map([
    ['Click "Settings" in the application navigation.', workspaceNav('sidebar-item-dropdown-_aware_workspace-settings')],
    ['Click "General" in the Settings menu.', workspaceNav('sidebar-item-link-_aware_workspace-settings_general', /^\/aware\/workspace-settings\/general\/?$/)],
    ['Click the "Encryption Key" panel header ("Manage encryption key for Device Forward") to expand it.', workspaceControl('/aware/workspace-settings/general', 'workspace-settings-general-encryption-key-panel')],
    ['Click the "Encryption Key" panel header.', workspaceControl('/aware/workspace-settings/general', 'workspace-settings-general-encryption-key-panel')],
    ['Click the "Media Player" panel header.', workspaceControl('/aware/workspace-settings/general', 'workspace-settings-general-media-player-panel')],
    ['Click "Customize" in the Settings menu.', workspaceNav('sidebar-item-link-_aware_workspace-settings_customize', /^\/aware\/workspace-settings\/customize\/?$/)],
    ['Click "Templates" in the Settings menu.', workspaceNav('sidebar-item-link-_aware_workspace-settings_templates', /^\/aware\/workspace-settings\/templates\/?$/)],
    ['Click "Device Forward" ("Manage templates for device forward").', workspaceControl('/aware/workspace-settings/templates', 'workspace-settings-templates-device-forward-link')],
    ['Click the "+" (New Device Forward Template) button.', { path: '/aware/workspace-settings/templates/device-forwarding', visibleOnly: true, targets: [{ selector: 'button[aria-label="New Config Template"]' }] }],
    ['Click "Manage" in the application navigation.', workspaceNav('sidebar-item-dropdown-manage')],
    ['Click "Cancel" in the template dialog.', workspaceControl('/aware/workspace-settings/templates/device-forwarding', 'workspace-settings-device-forwarding-dialog-details-cancel-button')]
  ]);

  // Additional Encryption Key workbook navigation observed in findings.md.
  const encryptionKeyPass3Steps = new Map([
    ['Click "Reports" in the application navigation.', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-dropdown-reportsAnalytics"]', within: awarePath }] }],
    ['Click "Record Management" under "Audit Logs".', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', within: awarePath, outside: /^\/aware\/reports-and-analytics\/record-management\/?$/ }] }],
    ['Click "Device Forward" in the Reports & Analytics menu.', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_reports-and-analytics_device-forwards"]', within: awarePath, outside: /^\/aware\/reports-and-analytics\/device-forwards\/?$/ }] }]
  ]);

  // Reports & Analytics workbook pass 5 (probed at 1536x728): single sidebar link from findings.md.
  const reportsAnalyticsPass5Steps = new Map([
    ['Open Reports & Analytics > History', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_reports-and-analytics_history-in-report"]',
      within: awarePath, outside: /^\/aware\/reports-and-analytics\/history-in-report\/?$/
    }] }]
  ]);

  // Alert Center workbook pass 2: single probed controls from findings.md.
  const alertCenterPass2Steps = new Map([
    ['Open Settings > General > Alerts', workspaceControl('/aware/workspace-settings/general', 'workspace-settings-general-alerts-panel')],
    ['Open column selection', workspaceControl('/aware/alerts-center/action-alerts', 'menu-columns-open-button')],
    ['Open Reports > Audit Logs > All Events', workspaceNav('sidebar-item-link-_aware_reports-and-analytics_all-events', /^\/aware\/reports-and-analytics\/all-events\/?$/)]
  ]);

  // Alerts Settings workbook: selectors observed in findings.md.
  const alsetNav = (selector, outside) => ({ visibleOnly: true, targets: [{ selector, within: awarePath, ...(outside ? { outside } : {}) }] });
  const alsetPanel = selector => ({ path: '/aware/workspace-settings/general', visibleOnly: true, targets: [{ selector }] });
  const alsetSteps = new Map([
    ['Click "Settings" in the application navigation.', alsetNav('div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]')],
    ['Click "Alert Center" in the application navigation.', alsetNav('div[data-testid="sidebar-item-dropdown-alertCenter"]')],
    ['Click "Home" in the application navigation.', alsetNav('a[data-testid="sidebar-item-link-_aware_home"]', /^\/aware\/home\/?$/)],
    ['Click the "Alerts" expansion panel.', alsetPanel('mat-expansion-panel[data-testid="workspace-settings-general-alerts-panel"]')],
    ['Open the "Alerts" panel.', alsetPanel('mat-expansion-panel[data-testid="workspace-settings-general-alerts-panel"]')],
    ['Open the "Alerts" panel again.', alsetPanel('mat-expansion-panel[data-testid="workspace-settings-general-alerts-panel"]')],
    ['Click the "Date & Time" expansion panel.', alsetPanel('mat-expansion-panel[data-testid="workspace-settings-general-date-time-panel"]')]
  ]);

  const alsetPass3sSteps = new Map([
    ['Click "Dashboards" in the application navigation.', alsetNav('[data-testid="sidebar-item-link-_aware_dashboards-list"]', /^\/aware\/dashboards-list\/?$/)],
    ['Click "Reports" in the application navigation.', alsetNav('[data-testid="sidebar-item-dropdown-reportsAnalytics"]')],
    ['Click the Projects item of the left navigation (labelled "Project Plural..." on the QA workspace).', alsetNav('[data-testid="sidebar-item-dropdown-_aware_manage_projects"]')],
    ['Open the "Filters" panel.', { path: '/aware/alerts-center/action-alerts', visibleOnly: true, targets: [{ selector: '[data-testid="alerts-center-toolbar-filter-button"]' }] }]
  ]);

  const alsetPass1Steps = new Map([
    ['Click "Customize" in Settings navigation.', alsetNav('[data-testid="sidebar-item-link-_aware_workspace-settings_customize"]', /^\/aware\/workspace-settings\/customize\/?$/)],
    ['Click "General" in Settings navigation.', alsetNav('[data-testid="sidebar-item-link-_aware_workspace-settings_general"]', /^\/aware\/workspace-settings\/general\/?$/)],
    ...['Unassigned', 'Assigned', 'All Statuses'].map(label => [`Click the "${label}" card.`, {
      path: '/aware/alerts-center/action-alerts', visibleOnly: true,
      targets: [{ selector: '[data-testid="shared-ts-widget-table-toggle-quick-filter-status-action"]', name: new RegExp('^\\s*' + label + '\\b', 'i'), requireUnique: true }]
    }])
  ]);

  // Operational Log controls probed on the project Notes route.
  const operationalLogControl = selector => ({
    path: '/aware/projects/project/:id/notes', visibleOnly: true, targets: [{ selector }]
  });
  const operationalLogSteps = new Map([
    ['Open New Note', operationalLogControl('button[data-testid="project-detail-note-button-add"]')],
    ['Open Show/Hide Columns', operationalLogControl('button[data-testid="menu-columns-open-button"]')],
    ['Open the Log tab', operationalLogControl('[data-testid="project-operational-log-log-tab"]')],
    ['Open the device filter', operationalLogControl('[data-testid="custom-select-input-trigger"]')],
    ['Open Revisions', operationalLogControl('[data-testid="project-operational-log-entry-revisions"]')]
  ]);

  // Sites Grid targets probed on QA (sites_findings.md).
  const sitesListPath = '/aware/manage/sites';
  const sitesRoute = /^\/aware\/manage\/sites(?:\/|$)/;
  const openSitesNav = {
    visibleOnly: true,
    targets: [
      { selector: '[data-testid="sidebar-item-link-_aware_manage_sites"]', within: awarePath, outside: sitesRoute },
      { selector: '[data-testid="sidebar-item-dropdown-manage"]', within: awarePath, outside: sitesRoute }
    ]
  };
  const sitesControl = (selector, extra = {}) => ({
    path: sitesListPath,
    visibleOnly: true,
    targets: [{ selector, ...extra }]
  });
  const sitesColumnMenu = sitesControl('[data-testid="menu-columns-open-button"]');
  const sitesFilterButton = sitesControl('[data-testid="main-layout-filter-button"]');
  const sitesNextPage = sitesControl('[data-testid="paginator-next"]');
  const sitesLastPage = sitesControl('[data-testid="paginator-last"]');
  const mapCesiumBookmarksSteps = new Map([
    ['Open Map', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_map"]', within: awarePath, outside: mapPath
    }] }],
    ['Open settings', { path: '/aware/playback-mode', visibleOnly: true, targets: [{
      selector: 'button[aria-label="Playback Settings"]'
    }] }]
  ]);
  // Push-to-Talk workbook: Chat control observed on the Projects list.
  const pushToTalkSteps = new Map([
    ['Open Chat', { path: '/aware/manage/projects', visibleOnly: true,
      targets: [{ selector: '[data-testid="primary-toolbar-chat-button"]' }] }]
  ]);
  // Main Map workbook controls verified in the offline DOM probe.
  const mainMapNavigation = { visibleOnly: true, targets: [{
    selector: '[data-testid="sidebar-item-link-_aware_map"]', within: awarePath, outside: mapPath
  }] };
  const mainMapSteps = new Map([
    ['Open Main Map', mainMapNavigation],
    ['Open Main Map.', mainMapNavigation],
    ['Open Main Map from workspace navigation', mainMapNavigation],
    ['Open List View', { path: '/aware/map', visibleOnly: true, targets: [{ selector: '[data-testid="map-list-view-toggle-button"]' }] }],
    ['Select Layers', { path: '/aware/map', visibleOnly: true, targets: [{ selector: '[data-testid="map-toolbar-layers-button"]' }] }]
  ]);
  // Device Log Archive R5.0 controls observed in findings.md.
  const dlaLogControl = (selector, extra = {}) => ({ path: '/aware/devices/device/:id/log', visibleOnly: true, targets: [{ selector, ...extra }] });
  const deviceLogArchiveR50Steps = new Map([
    ...['Click the device "Vu CP02 S25" in the Devices list.', 'Click the device "Vu CP02 S25".'].map(text => [text, {
      path: '/aware/manage/devices', visibleOnly: true,
      targets: [{ selector: '[data-testid="aware-device-list-cell-device-name"]', exactName: 'Vu CP02 S25', requireUnique: true }]
    }]),
    ['Click "Manage" in the application navigation.', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-dropdown-manage"]', within: awarePath }] }],
    ['Click "Reports" in the application navigation.', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-dropdown-reportsAnalytics"]', within: awarePath }] }],
    ...['Click the filter button above the grid ("1 filter applied" or "Filter") to open the Filters panel.', 'Click the filter button to open the Filters panel.'].map(text => [text, dlaLogControl('button', { exactName: '1 filter applied' })]),
    ['Click the "Archived" chip in the Status group.', dlaLogControl('[data-testid="device-logs-status-chip-archived"]')],
    ['Click the "Active" chip in the Status group.', dlaLogControl('[data-testid="device-logs-status-chip-active"]')],
    ['Click the "Incoming" chip in the Direction group.', dlaLogControl('button[role="option"]', { exactName: 'Incoming' })],
    ['Click the "Outgoing" chip in the Direction group.', dlaLogControl('button[role="option"]', { exactName: 'Outgoing' })],
    ...['Click the "Items per page" selector.', 'Click the "Items per page" selector again.'].map(text => [text, dlaLogControl('mat-select')])
  ]);
  // Device Log Archive full-screen probe: single controls only.
  const dlaFsSteps = new Map([
    ...['Click the device "00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset" in the Devices list.', 'Click the device "00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset".'].map(text => [text, {
      path: '/aware/manage/devices', visibleOnly: true, targets: [{ selector: 'tbody tr', name: /00 Vu Web Plus Project 02\/03\/23 &_Vu Target 2_Vu Fixed Asset(?! - (?:Archived|Deleted))/, requireUnique: true }]
    }]),
    ...['Click the row action button (more_vert, "Device logs action menu") on the first row.', 'Click the row action button (more_vert) on the first row.'].map(text => [text,
      dlaLogControl('button[data-testid="controls-device-logs-open-menu-button"]', { rowIndex: 0 })]),
    ['Click the "+" (Add) button.', { path: '/aware/workspace-settings/security-roles', visibleOnly: true,
      targets: [{ selector: 'button[data-testid="permission-roles-security-roles-btn-add-trigger"]' }] }],
    ['Click the team "New SVTeam".', { path: '/aware/manage/teams', visibleOnly: true,
      targets: [{ selector: 'tr[data-testid="manage-teams-list-row"]', name: /\bNew SVTeam\b/, requireUnique: true }] }]
  ]);
  // Device Log Archive R5.0 deep pass: further controls observed in findings.md (single control, route scoped).
  const dlaDeepNav = (selector, outside) => ({ visibleOnly: true, targets: [{ selector, within: awarePath, outside }] });
  const dlaDeepSteps = new Map([
    ['Click "Devices".', dlaDeepNav('[data-testid="sidebar-item-link-_aware_manage_devices"]', /^\/aware\/manage\/devices\/?$/)],
    ['Click "Record Management".', dlaDeepNav('a[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', /^\/aware\/reports-and-analytics\/record-management\/?$/)],
    ['Click the "Log" tab.', { path: '/aware/devices/device/:id/overview', visibleOnly: true, targets: [{ selector: 'a[data-testid="device-overview-tab-link"]', exactName: 'Log' }] }],
    ['Click the filter button.', dlaLogControl('button', { exactName: '1 filter applied' })],
    ...['Click the calendar icon of the Date Range field.', 'Click the Date Range calendar icon.'].map(text => [text, dlaLogControl('button[aria-label="Open calendar"]')]),
    ...['Click the first-page button.'].map(text => [text, dlaLogControl('[data-testid="paginator-first"]')]),
    ...['Click the previous-page button of the paginator.', 'Click the previous-page button.'].map(text => [text, dlaLogControl('[data-testid="paginator-prev"]')]),
    ['Click the next-page button of the paginator.', dlaLogControl('[data-testid="paginator-next"]')],
    ...['Click the last-page button of the paginator.', 'Click the last-page button.'].map(text => [text, dlaLogControl('[data-testid="paginator-last"]')])
  ]);
  // Device Log Archive pass 3: probed filter controls.
  const dlaPass3Steps = new Map([
    ...['Click "Clear" in the Status group of the Filters panel.', 'Click "Clear" in the Status group.']
      .map(text => [text, dlaLogControl('[data-testid="device-logs-status-clear-button"]')]),
    ['Click "Clear All" in the Filters panel.', dlaLogControl('[data-testid="controls-device-logs-clear-filter-table-button"]')]
  ]);
  const recipientListPath = '/aware/workspace-settings/customize-recipient-lists';
  const recipientListControl = selector => ({ path: recipientListPath, visibleOnly: true, targets: [{ selector }] });
  const recipientListSteps = new Map([
    ['Click the "Show/Hide Columns" button at the right end of the grid header.', recipientListControl('[data-testid="menu-columns-open-button"]')],
    ['Click "Settings" in the application navigation.', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]', within: awarePath }] }],
    ['Click the "Recipient Lists" card.', { path: '/aware/workspace-settings/customize', visibleOnly: true, targets: [{ selector: '[data-testid="workspace-settings-customize-customize-recipient-lists-link"]' }] }],
    ['Click the "Items per page" selector at the bottom of the grid.', recipientListControl('mat-paginator mat-select')],
    ['Click "+" (New Recipient List) at the top right of the list.', recipientListControl('[data-testid="recipient-list-new-button"]')],
    ['Click the "Description" field.', recipientListControl('[data-testid="workspace-settings-export-templates-dialog-description-textarea"]')]
  ]);

  // Full-screen recipient list probe: identify the requested Name cell by its visible text.
  const recipientListFsSteps = new Map([
    ['Click the Name cell of the row "Vu List".', { path: recipientListPath, visibleOnly: true, targets: [{ selector: '[data-testid="recipient-list-dynamic-column-cell"]', exactName: 'Vu List' }] }],
    ['Click the Name cell of "AI_QA_TEST_RL_EDT-001".', { path: recipientListPath, visibleOnly: true, targets: [{ selector: '[data-testid="recipient-list-dynamic-column-cell"]', exactName: 'AI_QA_TEST_RL_EDT-001' }] }],
    ['Click the Name cell of "AI_QA_TEST_RL_EDT-001b".', { path: recipientListPath, visibleOnly: true, targets: [{ selector: '[data-testid="recipient-list-dynamic-column-cell"]', exactName: 'AI_QA_TEST_RL_EDT-001b' }] }],
    ['Click the Name cell of "AI_QA_TEST_RL_EDT-002".', { path: recipientListPath, visibleOnly: true, targets: [{ selector: '[data-testid="recipient-list-dynamic-column-cell"]', exactName: 'AI_QA_TEST_RL_EDT-002' }] }],
    ['Click the Name cell of "AI_QA_TEST_RL_EDT-003".', { path: recipientListPath, visibleOnly: true, targets: [{ selector: '[data-testid="recipient-list-dynamic-column-cell"]', exactName: 'AI_QA_TEST_RL_EDT-003' }] }]
  ]);

  // All Dashboard workbook controls observed in the offline DOM probe.
  const allDashboardInteractive = selector => ({ path: '/aware/dashboards/dashboard/:id/interactive-dashboard', visibleOnly: true, targets: [{ selector }] });
  const allDashboardNavigation = { visibleOnly: true, targets: [{ selector: 'a[data-testid="sidebar-item-link-_aware_dashboards-list"]', within: awarePath, outside: /^\/aware\/dashboards-list\/?$/ }] };
  const allDashboardSteps = new Map([
    ['Click "Dashboards" in the application navigation.', allDashboardNavigation],
    ['Click "Dashboards" in the main navigation.', allDashboardNavigation],
    ['Open "Scope".', allDashboardInteractive('button[data-testid="scope-selector-trigger-button"]')],
    ['Click "Scope" in the dashboard title area.', allDashboardInteractive('button[data-testid="scope-selector-trigger-button"]')],
    ['Open "View".', allDashboardInteractive('button[data-testid="interactive-dashboard-saved-view-trigger-button"]')],
    ['Open "Time".', allDashboardInteractive('button[data-testid="time-context-filter-trigger-button"]')],
    ...['Full Screen Map', 'Split Screen Map', 'Custom Grid'].map(name => [`Click "${name}" in Layout.`, { path: '/aware/dashboards-list', visibleOnly: true, targets: [{ selector: `//button[normalize-space()="${name}"]` }] }]),
    ['Click "Layers" on the map.', { path: '/aware/dashboards/dashboard/:id/split-view', visibleOnly: true, targets: [{ selector: 'button[data-testid="map-toolbar-layers-button"]' }] }],
    ['Click the "Dashboards" breadcrumb.', { visibleOnly: true, targets: [{ selector: 'a[data-testid="breadcrumbs-link-/aware/dashboards-list"]', within: /^\/aware\/dashboards\/dashboard\/\d+\/split-view\/?$/, outside: /^\/aware\/dashboards-list\/?$/ }] }]
  ]);
  const allDashboardPass1Steps = new Map([
    ['Open the column chooser.', { path: '/aware/dashboards-list', visibleOnly: true, targets: [{ selector: '[data-testid="menu-columns-open-button"]' }] }]
  ]);
  // Pass 2 (all-dashboard-ni-pass2-fs): single, state-independent widget menu controls probed in findings.md.
  const allDashboardNiPass2Route = /^\/aware\/(?:projects\/project\/\d+\/)?dashboards\/dashboard\/\d+\/[a-z-]+\/?$/;
  const allDashboardNiPass2Control = selector => ({ visibleOnly: true, targets: [{ selector, within: allDashboardNiPass2Route }] });
  const allDashboardNiPass2TrackerMenu = allDashboardNiPass2Control('button[data-testid="map-devices-device-actions-menu-button"]');
  const allDashboardNiPass2Steps = new Map([
    ['Click the three-dot menu in the "Device Tracker" widget header in View Mode.', allDashboardNiPass2TrackerMenu],
    ['Open the Device Tracker three-dot menu.', allDashboardNiPass2TrackerMenu],
    ['Open the Device Tracker action menu.', allDashboardNiPass2TrackerMenu],
    ['Open "More Options".', allDashboardNiPass2Control('button[data-testid="map-devices-more-options-menu-button"]')],
    ['Open "Reports".', allDashboardNiPass2Control('button[data-testid="map-devices-reports-menu-button"]')],
    ['Open the tracker C2 action menu.', allDashboardNiPass2Control('button[data-testid="project-detail-se-c2-control-button-openquickactions"]')]
  ]);
  // Full-screen probe (all-dashboard-fs P2): single, state-independent controls probed in findings.md.
  const allDashboardFsSteps = new Map([
    ['Open "Items per page".', { path: '/aware/dashboards-list', visibleOnly: true, targets: [{ selector: '[data-testid="paginator-page-size-trigger"]' }] }],
    ['Open "New Row Layout" in the dashboard layout controls.', allDashboardInteractive('[data-testid="new-row-layout-select"]')],
    ['Open "Customize Toolbar".', allDashboardInteractive('[data-testid$="-customize-toolbar-button"]')],
    ['Open the authoring three-dot menu on "Collects".', allDashboardInteractive('[data-testid="interactive-dashboard-latestCollects-more-actions-button"]')]
  ]);
  const sitesSteps = new Map([
    ['Navigate to Spaces > Sites.', openSitesNav],
    ['Open Sites.', openSitesNav],
    ['Open the column menu.', sitesColumnMenu],
    ['Click the Show/Hide Columns button.', sitesColumnMenu],
    ['Open the menu.', sitesControl('[data-testid="main-layout-quick-actions-button"]')],
    ['Open Filter.', sitesFilterButton],
    ['Reopen Filter.', sitesFilterButton],
    ['Close the panel.', sitesFilterButton],
    ['Open Quick Actions.', sitesControl('[data-testid="site-list-button-open-actions"]', { firstVisible: true })],
    ['From no-results state, click Clear or Clear All.', sitesControl('[data-testid="site-list-button-clear-filters-empty-state"]')],
    ['Navigate to page 2.', sitesNextPage],
    ['Navigate to next page.', sitesNextPage],
    ['Navigate to the next page.', sitesNextPage],
    ['Navigate to last page.', sitesLastPage],
    ['Open items-per-page.', sitesControl('[data-testid="paginator-page-size-trigger"]')],
    ['Return to page 1.', sitesControl('[data-testid="paginator-first"]')]
  ]);
  // Pass 3 Sites Grid: a generic row menu, using the first visible row.
  const sitesGridPass3Steps = new Map([
    ['Open a row menu.', sitesControl('[data-testid="site-list-button-open-actions"]', { firstVisible: true })]
  ]);
  // Pass 3 full-screen Sites Grid: row 1 menu (first visible row) and two Show/Hide Columns checkboxes (probed at 1536x730).
  const sitesGridPass3FsSteps = new Map([
    ['Open Quick Actions for row 1.', sitesControl('[data-testid="site-list-button-open-actions"]', { firstVisible: true })],
    ['Select Photo.', sitesControl('[data-testid="menu-columns-column-checkbox-photo"]')],
    ['Select Select All.', sitesControl('[data-testid="menu-columns-select-all-checkbox"]')]
  ]);
  // Pass 2c Sites Grid hints (route-scoped, SITE-AUTO- only; selectors from the offline DOM probe, no record ids).
  const sitesPass2cSteps = new Map([
    ['Click the Create button.', sitesControl('[data-testid="site-list-button-add-site-mini"]')],
    ['Click Filter.', sitesFilterButton],
    ['Click the Home breadcrumb link.', sitesControl('[data-testid="breadcrumbs-home-link"]')],
    ['Click the header select-all checkbox.', sitesControl('[data-testid="site-list-checkbox-select-all"]')],
    ['Click Cancel.', { path: sitesListPath, visibleOnly: true, targets: [
      { selector: '[data-testid="create-site-button-cancel"]' },
      { selector: '[data-testid="menu-columns-cancel-button"]' }
    ] }]
  ]);

  const kmlNetworkLinksSteps = new Map([
    ['Click 1 filter applied to collapse Filters; click it again.', { path: '/aware/manage/kml-network-links', visibleOnly: true, targets: [{ selector: 'button[data-testid="main-layout-filter-button"]' }] }],
    ['Click the eye in Password twice.', { path: '/aware/manage/kml-network-links', visibleOnly: true, targets: [{ selector: '[data-testid="manage-dialogs-kml-network-link-info-password-input"] + mat-icon' }] }]
  ]);

  // User detail controls measured in findings.md.
  const userDetailRoute = /^\/aware\/users\/user\/\d+\/(?:overview|preferences|security)\/?$/;
  const userDetailControl = (path, selector, extra = {}) => ({ path, visibleOnly: true, targets: [{ selector, ...extra }] });
  const userDetailSteps = new Map([
    ['Navigate to Manage > Users.', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_manage_users"]', within: awarePath, outside: /^\/aware\/manage\/users\/?$/ }] }],
    ['Click "Profile" in Account dropdown.', { visibleOnly: true, targets: [{ selector: '[data-testid="toolbar-account-menu-profile-button"]', within: awarePath, outside: /^\/aware\/users\/user\/\d+\/overview\/?$/ }] }],
    ['Click "Preferences" in Account dropdown.', { visibleOnly: true, targets: [{ selector: '[data-testid="toolbar-account-menu-preferences-button"]', within: awarePath, outside: /^\/aware\/users\/user\/\d+\/preferences\/?$/ }] }],
    ...['Click "Users" in breadcrumb.', 'Click "Users" in Breadcrumb.'].map(text => [text, { visibleOnly: true, targets: [{ selector: '[data-testid="breadcrumbs-link-/aware/manage/users"]', exactName: 'Users', within: userDetailRoute }] }]),
    ['Click top-right vertical ellipsis ("...").', { visibleOnly: true, targets: [{ selector: '[data-testid="main-layout-quick-actions-button"]', within: userDetailRoute }] }],
    ['Click "Close" button in Update Avatar modal.', userDetailControl('/aware/users/user/:id/overview', '[data-testid="controls-update-avatar-close-dialog-button"]')],
    ...['Expand Preferences > Appearance.', 'Collapse "Appearance" accordion.'].map(text => [text, userDetailControl('/aware/users/user/:id/preferences', '[data-testid="user-detail-preferences-appearance-panel"] > mat-expansion-panel-header')]),
    ...['Click top-right "+" button (or center "+ Add Role(s) to User").', 'Open "Add Role(s) to User" modal.', 'Re-open "Add Role(s) to User" modal.'].map(text => [text, userDetailControl('/aware/users/user/:id/security', '[data-testid="user-detail-security-add-role-button"]')]),
    ['Open Show/Hide Columns menu (grid column icon).', userDetailControl('/aware/users/user/:id/security', '[data-testid="menu-columns-open-button"]')],
    ['Click Icon column header (between Checkbox and first data column).', userDetailControl('/aware/users/user/:id/security', 'table[data-testid="user-detail-security-table"] th:nth-child(2)')]
  ]);
  // Shell / Help / Search / Dashboards controls observed in findings.md.
  const shellSteps = new Map([
    ['Open Home', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_home"]', within: awarePath, outside: /^\/aware\/home\/?$/ }] }],
    ['Open Dashboards', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_dashboards-list"]', within: awarePath, outside: /^\/aware\/dashboards-list\/?$/ }] }],
    ['Open Map', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_map"]', within: awarePath, outside: /^\/aware\/map\/?$/ }] }],
    ['Open the main menu', { path: '/aware/home', visibleOnly: true, targets: [{ selector: '[data-testid="primary-toolbar-toggle-compact-sidebar-button"]', name: /^Expand$/i }] }],
    ['Open dialog', { path: '/aware/manage/users', visibleOnly: true, targets: [{ selector: '[data-testid="manage-user-list-reset-pass-word-button"]' }] }],
    ['Open device quick actions', { path: '/aware/dashboards/dashboard/:id/split-view', visibleOnly: true, targets: [{ selector: '[data-testid="map-devices-device-actions-menu-button"]' }] }]
  ]);

  // Shell / Help / Search / Dashboards pass 3: Manage menu links and Users row quick actions probed in findings.md.
  const shellPass3ManageNav = (linkTestId, route) => ({ visibleOnly: true, targets: [
    { selector: `[data-testid="${linkTestId}"]`, within: awarePath, outside: route },
    { selector: '[data-testid="sidebar-item-dropdown-manage"]', within: awarePath, outside: route }
  ] });
  const shellPass3Steps = new Map([
    ['Open Manage > Users', shellPass3ManageNav('sidebar-item-link-_aware_manage_users', /^\/aware\/manage\/users\/?$/)],
    ['Open Manage > Map Elements', shellPass3ManageNav('sidebar-item-link-_aware_manage_map-elements', /^\/aware\/manage\/map-elements\/?$/)]
  ]);
  const shellPass3UsersQuickActions = { path: '/aware/manage/users', visibleOnly: true, targets: [
    { selector: '[data-testid="manage-user-list-actions-menu-menu-button"]', firstVisible: true }
  ] };

  // Archive Device Log controls observed in findings.md.
  const archiveDeviceLogSteps = new Map([
    ['Open Filter', { path: '/aware/devices/device/:id/log', visibleOnly: true, targets: [{ selector: 'button', exactName: '1 filter applied' }] }],
    ['Open the device Log', { path: '/aware/devices/device/:id/overview', visibleOnly: true, targets: [{ selector: 'a[data-testid="device-overview-tab-link"]', exactName: 'Log' }] }],
    ['Open Record Management', { visibleOnly: true, targets: [{ selector: 'a[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', within: awarePath, outside: /^\/aware\/reports-and-analytics\/record-management\/?$/ }] }]
  ]);

  const portalGlobalSettingsSteps = new Map([
    ['Open the workspace Map', { visibleOnly: true, targets: [{
      selector: 'a[data-testid="sidebar-item-link-_aware_map"]', within: awarePath, outside: mapPath
    }] }]
  ]);

  // Interactive Dashboards controls observed in findings.md.
  const interactiveDashboardRoute = /^\/aware\/(?:projects\/project\/\d+\/)?dashboards\/dashboard\/\d+\/interactive-dashboard\/?$/;
  const dashboardControl = selector => ({ visibleOnly: true, targets: [{ selector, within: interactiveDashboardRoute }] });
  const interactiveDashboardSteps = new Map([
    ['Click New Dashboard (+)', { path: '/aware/dashboards-list', visibleOnly: true, targets: [{ selector: 'button[aria-label="New Dashboard"]' }] }],
    ['Open Home', { visibleOnly: true, targets: [{ selector: 'a[data-testid="breadcrumbs-home-link"]', within: interactiveDashboardRoute, outside: /^\/aware\/home\/?$/ }] }],
    ['Open Scope', dashboardControl('button[data-testid="scope-selector-trigger-button"]')],
    ['Open Time', dashboardControl('button[data-testid="time-context-filter-trigger-button"]')],
    ['Open Locations', dashboardControl('button[data-testid="locations-filter-trigger-button"]')],
    ['Open View', dashboardControl('button[data-testid="interactive-dashboard-saved-view-trigger-button"]')],
    ["Open the project's Dashboards", { visibleOnly: true, targets: [{ selector: 'a[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_dashboards"]', within: /^\/aware\/projects\/project\/\d+(?:\/|$)/, outside: /^\/aware\/projects\/project\/\d+\/dashboards\/?$/ }] }],
    ['Open Dashboards list', { visibleOnly: true, targets: [{ selector: 'a[data-testid="sidebar-item-link-_aware_dashboards-list"]', within: /^\/aware(?:\/|$)/, outside: /^\/aware\/dashboards-list\/?$/ }] }],
    ['Open Dashboards', { visibleOnly: true, targets: [{ selector: 'a[data-testid="sidebar-item-link-_aware_dashboards-list"]', within: /^\/aware(?:\/|$)/, outside: /^\/aware\/dashboards-list\/?$/ }] }]
  ]);
  // R5.0 workbook (TC-INTERACTIVE-DASHBOARD-NNN) step wording: same probed controls as above, instruction text ends with a period.
  const interactiveDashboardWorkbookSteps = new Map([
    ['Click New Dashboard (+).', interactiveDashboardSteps.get('Click New Dashboard (+)')],
    ['Open Scope.', interactiveDashboardSteps.get('Open Scope')],
    ['Select Layout > Interactive Dashboard.', { path: '/aware/dashboards-list', visibleOnly: true, targets: [{ selector: 'button', exactName: 'Interactive Dashboard' }] }],
    ['Select Default in View.', { path: '/aware/dashboards/dashboard/:id/interactive-dashboard', visibleOnly: true, targets: [{ selector: '[data-testid^="interactive-dashboard-saved-view-option-"]', exactName: 'Default' }] }]
  ]);
  // Deep pass (P2): list summary cards (4 share one test id; the card name picks one) and the Dashboards breadcrumb, selectors from findings.md.
  const dashboardSummaryCard = label => ({ path: '/aware/dashboards-list', visibleOnly: true, targets: [{ selector: '[data-testid="shared-ts-widget-table-toggle-quick-filter-status-action"]', name: new RegExp('^\\s*' + label + '\\b', 'i') }] });
  for (const label of ['All', 'Personal', 'Global']) interactiveDashboardWorkbookSteps.set('Click the ' + label + ' summary card.', dashboardSummaryCard(label));
  interactiveDashboardWorkbookSteps.set('Click Dashboards in breadcrumb.', { visibleOnly: true, targets: [{ selector: 'a[data-testid="breadcrumbs-link-/aware/dashboards-list"]', within: /^\/aware\/(?:projects\/project\/\d+\/)?dashboards\/dashboard\/\d+\/[a-z-]+\/?$/, outside: /^\/aware\/dashboards-list\/?$/ }] });

  // Pass 3: single controls probed in findings.md (sidebar Dashboards link, New Dashboard step 1 Next, Scope trigger); separate map, existing hints untouched.
  const interactiveDashboardPass3Steps = new Map([
    ['Open main list.', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_dashboards-list"]', within: /^\/aware(?:\/|$)/, outside: /^\/aware\/dashboards-list\/?$/ }] }],
    ['Click Next to open Layout.', { path: '/aware/dashboards-list', visibleOnly: true, targets: [{ selector: '[data-testid="create-dashboard-step1-next-button"]' }] }],
    ['Open Scope in constrained Project/Subsite.', dashboardControl('button[data-testid="scope-selector-trigger-button"]')]
  ]);

  // Pass 5 (interactive-dashboards-pass5-fs, full screen 1536x730): the sidebar Dashboards link, probed in findings.md section 1; same selector and route gating as 'Open Dashboards'. Separate map, existing hints untouched.
  const interactiveDashboardPass5Steps = new Map([
    ['Open Dashboards from the main menu and wait for the list to load', { visibleOnly: true, targets: [{ selector: 'a[data-testid="sidebar-item-link-_aware_dashboards-list"]', within: /^\/aware(?:\/|$)/, outside: /^\/aware\/dashboards-list\/?$/ }] }]
  ]);

  // vu-interactive2-ah4 P2: single controls probed in findings.md (New Dashboard wizard Next, edit-mode widget overflow/settings, Collects row).
  const vuInteractive2Ah4WizardNext = { path: '/aware/dashboards-list', visibleOnly: true, targets: [{ selector: 'button[data-testid="create-dashboard-step1-next-button"]' }] };
  const vuInteractive2Ah4Steps = new Map([
    ['Go to Layout', vuInteractive2Ah4WizardNext],
    ['Next to Layout', vuInteractive2Ah4WizardNext],
    ['Open the widget overflow menu', { visibleOnly: true, targets: [{
      selector: 'button[data-testid^="interactive-dashboard-"][data-testid$="-more-actions-button"]',
      within: interactiveDashboardRoute, firstVisible: true
    }] }],
    ['Open Widget Settings', { visibleOnly: true, targets: [
      { selector: 'button[data-testid="interactive-dashboard-more-actions-widget-settings-button"]', within: interactiveDashboardRoute },
      { selector: 'button[data-testid="interactive-dashboard-history-more-actions-button"]', within: interactiveDashboardRoute }
    ] }],
    ['Open a collect', { visibleOnly: true, targets: [{
      selector: '[data-testid="latest-collects-row"]', within: interactiveDashboardRoute, firstVisible: true
    }] }]
  ]);
  const vuInteractive2Ah4Cases = {
    'Go to Layout': 'INTERACTIVE-DASHBOARDS-AUTO-001',
    'Next to Layout': 'INTERACTIVE-DASHBOARDS-AUTO-004',
    'Open the widget overflow menu': 'INTERACTIVE-DASHBOARDS-AUTO-024',
    'Open Widget Settings': 'INTERACTIVE-DASHBOARDS-AUTO-026',
    'Open a collect': 'INTERACTIVE-DASHBOARDS-AUTO-144'
  };

  // Team list name cell observed in the probe; only the requested team is eligible.
  const teamDetailsBiFsSteps = new Map([
    ['Open the Team named Team Test.', { path: '/aware/manage/teams', visibleOnly: true,
      targets: [{ selector: '[data-testid="teams-list-name-cell"]', exactName: 'Team Test', requireUnique: true }] }]
  ]);
  // Pass 4: Open Projects follows selection of the Projects tab; its target is state-dependent and stays manual.
  // Team Details controls observed in findings.md.
  const teamDetailsSteps = new Map([
    ['Navigate to Spaces from the main menu.', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_manage_teams"]', within: awarePath,
      outside: /^\/aware\/manage\/teams\/?$/
    }] }],
    ...[['Select the Devices tab.', 'Devices'], ['Open the Devices tab.', 'Devices'],
      ['Navigate to the Devices tab.', 'Devices'], ['Select the Projects tab.', 'Project Plural Singu'],
      ['Select the AD Groups tab.', 'AD Groups'], ['Select the Members tab.', 'Members Plural']].map(([text, name]) => [text, {
        path: '/aware/teams/team/:id/overview', visibleOnly: true,
        targets: [{ selector: '[data-testid="teams-team-detail-tab-link"]', exactName: name }]
      }]),
    ...[['Select Camera.', 'Camera'], ['Open New Camera.', 'Camera'], ['Select Smartphone.', 'Smartphone'],
      ['Select Smartwatch.', 'Smartwatch'], ['Select Tracker.', 'Tracker / LBS'],
      ['Open Smartphone from the creation menu.', 'Smartphone'], ['Open New Smartphone.', 'Smartphone'],
      ['Open Smartwatch from the creation menu.', 'Smartwatch'], ['Open New Smartwatch.', 'Smartwatch'],
      ['Open Tracker from the creation menu.', 'Tracker / LBS'], ['Open New Tracker.', 'Tracker / LBS']].map(([text, name]) => [text, {
        path: '/aware/teams/team/:id/devices', visibleOnly: true,
        targets: [{ selector: '[data-testid="aware-device-list-on-add-device-button"]', exactName: name }]
      }])
  ]);

  // Second-pass Team Details observations, restricted to their observed routes.
  const teamPass2Control = (area, selector) => ({
    path: '/aware/teams/team/:id/' + area, visibleOnly: true, targets: [{ selector }]
  });
  const teamPass2Steps = new Map([
    ...[
      ['Select Less Than.', 'controls-last-reported-less-than-action'],
      ['Select More Than.', 'controls-last-reported-more-than-action'],
      ['Select Active.', 'controls-advanced-filter-active-action'],
      ['Select Inactive.', 'controls-advanced-filter-inactive-action'],
      ['Select Archived.', 'controls-advanced-filter-archived-action'],
      ['Select Deleted.', 'controls-advanced-filter-deleted-action'],
      ['Select Forwarded.', 'controls-shared-and-forwarded-filter-forwarded-action'],
      ['Select Shared.', 'controls-shared-and-forwarded-filter-shared-action'],
      ['Open Tracker Models.', 'custom-select-input-trigger'],
      ['Open Marker Icon.', 'marker-picker-select'],
      ['Open Model.', 'kmi-multi-select-text-input']
    ].map(([text, id]) => [text, teamPass2Control('devices', '[data-testid="' + id + '"]')]),
    ['Select Innova PR500/510.', teamPass2Control('devices', '[data-testid="kmi-multi-select-autocomplete-option"][val="Innova PR500/510"]')],
    ['Open New Project.', teamPass2Control('projects', '[data-testid="project-list-toolbar-create-project-button"]')],
    ['Open Role.', { visibleOnly: true, targets: [{ selector: '[data-testid="assigned-user-role-select"]',
      within: /^\/aware\/teams\/team\/\d+\/(?:ad_groups|security)\/?$/ }] }],
    ['Open autocomplete.', teamPass2Control('security', '[data-testid="controls-user-picker-add-user-input"]')],
    ['Open Show/Hide Columns.', teamPass2Control('security', '[data-testid="menu-columns-open-button"]')]
  ]);
  // Team Details deep pass 2: further single controls observed in findings.md (route scoped, no record ids), checked after teamPass2Steps.
  const teamDeepRoles = { visibleOnly: true, targets: [{ selector: '[data-testid="assigned-user-role-select"]',
    within: /^\/aware\/teams\/team\/\d+\/(?:ad_groups|security)\/?$/ }] };
  const teamDeepSteps = new Map([
    ['Open Filters.', teamPass2Control('devices', '[data-testid="aware-device-list-filter-toggle-button"]')],
    ['Open Role in a workspace with a custom role.', teamDeepRoles],
    ['Open Role in a workspace with custom roles.', teamDeepRoles]
  ]);
  // Team Details pass 3: single controls observed in findings.md, route scoped, no record ids. Checked after teamDeepSteps.
  const teamPass3Control = (area, selector, extra = {}) => ({
    path: '/aware/teams/team/:id/' + area, visibleOnly: true, targets: [{ selector, ...extra }]
  });
  const teamPass3Dialog = (selector, extra = {}) => ({
    visibleOnly: true, targets: [{ selector, within: /^\/aware\/teams\/team\/\d+\/devices\/?$/, ...extra }]
  });
  const teamPass3Card = label => teamPass3Control('devices', 'div[data-testid="aware-device-list-quick-filter-card"]',
    { name: new RegExp('^\\d[\\d,]*\\s+' + label + '$', 'i') });
  const teamPass3Steps = new Map([
    ...['Click the plus button.', 'Click the blue plus button.'].map(text => [text,
      teamPass3Control('devices', 'button[data-testid="aware-device-list-create-device-menu-button"]')]),
    ['Click Filter.', teamPass3Control('devices', 'button[data-testid="aware-device-list-filter-toggle-button"]')],
    ...[['Click All Devices.', 'All Devices'], ['Click Cameras.', 'Cameras'], ['Click Smartphones.', 'Smartphones'],
      ['Click Smartwatches.', 'Smartwatches'], ['Click Trackers.', 'Trackers']].map(([text, label]) => [text, teamPass3Card(label)]),
    ['Open Reports.', teamPass3Control('devices', '[data-testid="aware-device-list-reports-menu-menu-button"]')],
    ...['Select Move Device.', 'Open Move Device.'].map(text => [text,
      teamPass3Control('devices', '[data-testid="aware-device-list-move-device-or-map-button"]')]),
    ...['History', 'Stops', 'Events', 'Alerts', 'Logs', 'Location Based Services', 'Live Links'].map(label => ['Select ' + label + '.',
      teamPass3Control('devices', '[data-testid="aware-device-list-open-device-report-in-new-tab-button"]',
        { name: new RegExp('(?:^|\\s)' + label + '$', 'i') })]),
    ['Open the Frequency dropdown.', teamPass3Dialog('mat-select[data-testid="manage-dialogs-forward-device-frequency-select"]')],
    ['Open the Format dropdown.', teamPass3Dialog('mat-select[data-testid="manage-dialogs-forward-device-format-select"]')],
    ['Open the Device Forward Template dropdown.', teamPass3Dialog('mat-select[data-testid="manage-dialogs-forward-device-mat-select"]')],
    ...[1, 2, 3, 4, 5].flatMap(n => ['Click the Forward ' + n + ' tab.', 'Open Forward ' + n + '.'].map(text => [text,
      teamPass3Dialog('mat-dialog-container [role="tab"]', { exactName: 'Forward ' + n })])),
    ...['Remote Server', 'Web Service', 'XML', 'JSON', 'CSV', 'Cursor on Target TAK', 'Every Fix', '10 Seconds', '30 Seconds',
      '1 Minute', '5 Minutes', '10 Minutes', '30 Minutes', '1 Hour', '8 Hours', '1 Day', '1 Week'].map(label => ['Select ' + label + '.',
      teamPass3Dialog('mat-option', { exactName: label })]),
    ['Click New Project.', teamPass3Control('projects', 'button[data-testid="project-list-toolbar-create-project-button"]')],
    ['Click Add User.', teamPass3Control('security', 'button[data-testid="teams-team-detail-security-on-add-user-button"]')],
    ...['Click Spaces in the breadcrumb.', 'Click the configured plural breadcrumb segment.'].map(text => [text, { visibleOnly: true,
      targets: [{ selector: 'a[data-testid="breadcrumbs-link-/aware/manage/teams"]', within: /^\/aware\/teams\/team\/\d+(?:\/|$)/ }] }])
  ]);
  const teamWatchAppName = teamPass2Control('devices', 'mat-dialog-container mat-select[formcontrolname="phoneAppInvite"]');

  // Populated Team Details: controls observed on the Devices route.
  const teamPopulatedSteps = new Map([
    ...[
      ['Open the Unshare dialog.', 'aware-device-list-un-share-device-or-map-button'],
      ['Open Unshare.', 'aware-device-list-un-share-device-or-map-button'],
      ['Open the Delivery Method dropdown.', 'delivery-method-select'],
      ['Open Maintain Connection.', 'forward-maintain-connection-select'],
      ['Open Encryption.', 'forward-encryption-select']
    ].map(([text, id]) => [text, teamPass2Control('devices', '[data-testid="' + id + '"]')])
  ]);

  // Team Details pass 4 (probed at 1536x728, team 00sv): the Overview tab link; its test id differs per tab (Devices and Projects use their own list ids).
  const teamPass4Steps = new Map([
    ['Select the Overview tab.', { visibleOnly: true, targets: ['teams-team-detail-tab-link', 'aware-device-list-tab-link', 'project-list-tab'].map(id => ({
      selector: 'a[data-testid="' + id + '"]', exactName: 'Overview',
      within: /^\/aware\/teams\/team\/\d+(?:\/|$)/, outside: /^\/aware\/teams\/team\/\d+\/overview\/?$/
    })) }]
  ]);
  // Site Details controls observed in findings.md. Tab test IDs embed the site id: matched by prefix and suffix so any site works.
  const siteDetailsSteps = new Map([
    ['Navigate to Spaces from the main menu.', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_manage_sites"]', within: awarePath, outside: sitesRoute
    }] }],
    ...[['Open the Devices tab.', 'devices'], ['Navigate to the Devices tab.', 'devices'], ['Open Subsites.', 'subsites']].map(([text, route]) => [text, {
      path: '/aware/sites/site/:id/overview', visibleOnly: true,
      targets: [{ selector: '[data-testid^="site-detail-link-tab-/aware/sites/site/"][data-testid$="/' + route + '"]' }]
    }]),
    ...[['Select Camera.', 'Camera'], ['Select Smartphone.', 'Smartphone'], ['Select Smartwatch.', 'Smartwatch'], ['Select Tracker.', 'Tracker / LBS']].map(([text, name]) => [text, {
      path: '/aware/sites/site/:id/devices', visibleOnly: true,
      targets: [{ selector: '[data-testid="aware-device-list-on-add-device-button"]', exactName: name }]
    }]),
    ...[['Select Less Than.', 'Less than...'], ['Select More Than.', 'More than...'], ['Select Active.', 'Active'], ['Select Inactive.', 'Inactive'], ['Select Archived.', 'Archived'], ['Select Deleted.', 'Deleted'], ['Select Forwarded.', 'Forwarded'], ['Select Shared.', 'Shared']].map(([text, name]) => [text, {
      path: '/aware/sites/site/:id/devices', visibleOnly: true,
      targets: [{ selector: '[role="option"]', exactName: name }]
    }]),
    ['Open Tracker Models.', { path: '/aware/sites/site/:id/devices', visibleOnly: true,
      targets: [{ selector: '[data-testid="custom-select-input-trigger"]' }] }],
    ['Open Reports.', { path: '/aware/sites/site/:id/devices', visibleOnly: true,
      targets: [{ selector: '[data-testid="aware-device-list-reports-menu-menu-button"]' }] }],
    ...[['Devices', 'devices'], ['Subsites', 'subsites'], ['AD Groups', 'ad_groups'], ['Members', 'security']].map(([label, route]) => [
      'Select the ' + label + ' tab.', {
        path: '/aware/sites/site/:id/overview', visibleOnly: true,
        targets: [{ selector: '[data-testid^="site-detail-link-tab-/aware/sites/site/"][data-testid$="/' + route + '"]' }]
      }
    ]),
    ['Open Show/Hide Columns.', { visibleOnly: true, targets: [{
      selector: '[data-testid="menu-columns-open-button"]',
      within: /^\/aware\/sites\/site\/\d+\/(?:devices|subsites|ad_groups|security)$/
    }] }],
    ['Open New Subsite.', { path: '/aware/sites/site/:id/subsites', visibleOnly: true,
      targets: [{ selector: '[data-testid="subsite-list-button-new-subsite"]' }] }]
  ]);

  // Subsite Details controls observed in findings.md.
  const subsiteDetailsSteps = new Map([
    ['Open New Dashboard.', { path: '/aware/subsites/subsite/:id/dashboards', visibleOnly: true,
      targets: [{ selector: 'button[aria-label="New Dashboard"]' }] }],
    ...['Open Show/Hide Columns.', 'Reopen Show/Hide Columns.'].map(text => [text, {
      visibleOnly: true, targets: [{ selector: '[data-testid="menu-columns-open-button"]',
        within: /^\/aware\/subsites\/subsite\/\d+\/(?:dashboards|devices|security)\/?$/ }]
    }]),
    ['Open Items per page.', { path: '/aware/subsites/subsite/:id/devices', visibleOnly: true,
      targets: [{ selector: '[data-testid="paginator-page-size-trigger"]' }] }],
    ...['Click the circular Create (+) button on the Rules page.', 'Click the circular Create (+) button.', 'Click the circular Create (+) button again.'].map(text => [text, {
      path: '/aware/subsites/subsite/:id/rules', visibleOnly: true,
      targets: [{ selector: '[data-testid="subsite-rules-button-addrulestosubsite"]' }]
    }]),
    ['Open Role.', { path: '/aware/subsites/subsite/:id/ad_groups', visibleOnly: true,
      targets: [{ selector: '[data-testid="assigned-user-role-select"]' }] }],
    ['Navigate to Spaces > Subsites.', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_manage_subsites"]', within: awarePath,
      outside: /^\/aware\/manage\/subsites\/?$/
    }] }],
    ...[['Devices', 'devices', 'Devices'], ['Map Elements', 'map-elements', 'Map Elements'],
      ['Rules', 'rules', 'Rules'], ['Dashboards', 'dashboards', 'Dashboards'],
      ['AD Groups', 'ad_groups', 'AD Groups'], ['Members', 'security', 'Members Plural']].map(([label, route, name]) => [
      'Select the ' + label + ' tab.', { visibleOnly: true, targets: [{
        selector: '[data-testid="subsite-detail-link-tab-link"]', exactName: name,
        within: /^\/aware\/subsites\/subsite\/\d+\/overview\/?$/,
        outside: new RegExp('^/aware/subsites/subsite/\\d+/' + route + '/?$')
      }] }
    ])
  ]);

  // Subsite Details third pass: Map Elements, AD Groups and Subsites list controls observed in findings.md.
  // Checked after subsiteDetailsSteps, so existing hints never change. No record ids: :id paths and \d+ routes only.
  const subsiteListPath = /^\/aware\/manage\/subsites\/?$/;
  const subsiteMapElementsPath = /^\/aware\/subsites\/subsite\/\d+\/map-elements\/?$/;
  const subsiteMapOrAdGroupsPath = /^\/aware\/subsites\/subsite\/\d+\/(?:map-elements|ad_groups)\/?$/;
  const subsiteMapControl = (selector, fallback) => ({
    path: '/aware/subsites/subsite/:id/map-elements', visibleOnly: true,
    targets: [{ selector }, ...(fallback ? [{ selector: fallback }] : [])]
  });
  const subsiteNewMapElementButton = 'button[data-testid="manage-map-element-list-create-map-element-menu-button"]';
  const subsiteImportExportButton = 'button[data-testid="manage-map-element-list-menu-import-export-menu-button"]';
  const subsiteChooserControl = selector => ({ visibleOnly: true, targets: [{ selector, within: subsiteMapOrAdGroupsPath }] });
  const subsiteTabFromOverview = (name, route) => ({ visibleOnly: true, targets: [{
    selector: '[data-testid="subsite-detail-link-tab-link"]', exactName: name,
    within: /^\/aware\/subsites\/subsite\/\d+\/overview\/?$/,
    outside: new RegExp('^/aware/subsites/subsite/\\d+/' + route + '/?$')
  }] });
  const subsiteDetailsPass3Steps = new Map([
    ['Open Spaces from the primary navigation.', { visibleOnly: true, targets: [
      { selector: '[data-testid="sidebar-item-dropdown-manage"]', within: awarePath, outside: subsiteListPath },
      expandRail(subsiteListPath)
    ] }],
    ['Open Subsites.', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_manage_subsites"]', within: awarePath, outside: subsiteListPath
    }] }],
    ['Navigate to Subsite Test > Map Elements.', subsiteTabFromOverview('Map Elements', 'map-elements')],
    ['Navigate to Subsite Test > AD Groups.', subsiteTabFromOverview('AD Groups', 'ad_groups')],
    ['Open New Map Element.', subsiteMapControl(subsiteNewMapElementButton)],
    ['Open New Map Element > Geofence.', subsiteMapControl('[data-testid="manage-map-element-list-create-geofence-button"]', subsiteNewMapElementButton)],
    ['Open New Map Element > Point of Interest.', subsiteMapControl('[data-testid="manage-map-element-list-create-pointof-interest-button"]', subsiteNewMapElementButton)],
    ['Open New Map Element > Route.', subsiteMapControl('[data-testid="manage-map-element-list-create-route-button"]', subsiteNewMapElementButton)],
    ['Open New Map Element > Overlay.', subsiteMapControl('[data-testid="manage-map-element-list-create-overlay-button"]', subsiteNewMapElementButton)],
    ['Open Import KML.', subsiteMapControl('[data-testid="manage-map-element-list-import-kml-map-elements-button"]', subsiteImportExportButton)],
    ...['Open Filters.', 'Open the Filter panel.'].map(text => [text,
      subsiteMapControl('button[data-testid="manage-map-element-list-filter-toggle-button"]')]),
    ...['Open the column chooser.', 'Open the column chooser again.', 'Reopen the chooser.'].map(text => [text,
      subsiteChooserControl('button[data-testid="menu-columns-open-button"]')]),
    ['Select Select All.', subsiteChooserControl('[data-testid="menu-columns-select-all-checkbox"]')],
    ['Select Map Element Name.', { path: '/aware/subsites/subsite/:id/map-elements', visibleOnly: true,
      targets: [{ selector: '[data-testid="menu-columns-column-checkbox-areaName"]' }] }],
    ['Select Tags.', { path: '/aware/subsites/subsite/:id/map-elements', visibleOnly: true,
      targets: [{ selector: '[data-testid="menu-columns-column-checkbox-tags"]' }] }],
    ['Select the header checkbox.', subsiteMapControl('th mat-checkbox')],
    ['Click the plus or Add AD Group button.', { path: '/aware/subsites/subsite/:id/ad_groups', visibleOnly: true,
      targets: [{ selector: 'button[data-testid="ad-groups-subsite-button-onadduser-2"]' }] }]
  ]);

  // Additional single controls observed on the Subsite Devices route.
  const subsiteDetailsP2Steps = new Map([
    ['Open the New Device menu.', '[data-testid="aware-device-list-create-device-menu-button"]'],
    ['Open the Marker Color dropdown.', '[data-testid="kmi-color-picker-select"]'],
    ['Open the Marker Icon dropdown.', '[data-testid="marker-picker-select"]']
  ].map(([text, selector]) => [text, {
    path: '/aware/subsites/subsite/:id/devices', visibleOnly: true, targets: [{ selector }]
  }]));

  // Subsite Details pass 4 (probed at 1536x728, findings.md): tab links of the subsite detail page, same control and
  // scoping as subsiteTabFromOverview (testid subsite-detail-link-tab-link + exact tab name, from Overview only; no record ids).
  const subsiteDetailsPass4FsSteps = new Map([
    ['Navigate to Subsite Test > Devices.', subsiteTabFromOverview('Devices', 'devices')],
    ['Navigate to Subsite Test > Dashboards.', subsiteTabFromOverview('Dashboards', 'dashboards')],
    ['Navigate to Subsite Test > Members.', subsiteTabFromOverview('Members Plural', 'security')]
  ]);

  // Export Project Data row action observed on the Projects list in findings.md.
  const exportProjectDataSteps = new Map([
    ['Open Projects list > row Quick Actions', {
      path: '/aware/manage/projects', visibleOnly: true,
      targets: [{ selector: 'button[data-testid="project-list-row-actions-button"]', firstVisible: true }]
    }],
    ['Open Device Filters', {
      path: '/aware/manage/projects', visibleOnly: true,
      targets: [{ selector: '[data-testid="project-export-data-device-filter-mode-select"]' }]
    }]
  ]);
  // Export Project Data full-screen probe: Formats Next button opens Preview on any project dashboard.
  const exportProjectDataFsSteps = new Map([
    ['Open Preview', {
      path: '/aware/projects/project/:id/dashboard', visibleOnly: true,
      targets: [{ selector: '[data-testid="project-export-data-formats-next-button"]' }]
    }]
  ]);

  // Broadcast Events controls observed on the list route in findings.md.
  const broadcastControl = selector => ({
    path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true,
    targets: [{ selector }]
  });
  const broadcastSteps = new Map([
    ['Click New Broadcast Event (+)', broadcastControl('[data-testid="broadcast-list-new-button"]')],
    ['Open Filter', broadcastControl('[data-testid="alerts-center-toolbar-filter-button"]')],
    ['Open the Activity panel using the bell', broadcastControl('[data-testid="primary-toolbar-activity-button"]')],
    ['Open Alert Center', {
      visibleOnly: true,
      targets: [
        { selector: '[data-testid="sidebar-item-dropdown-alertCenter"]', within: awarePath, outside: alertCenterPath },
        expandRail(alertCenterPath)
      ]
    }],
    ['Open New Broadcast Event', broadcastControl('[data-testid="broadcast-list-new-button"]')],
    ['Open Broadcast Template', broadcastControl('[data-testid="settings-broadcast-event-dialog-details-broadcast-template-select"]')],
    ['Open the template selection', broadcastControl('[data-testid="settings-broadcast-event-dialog-details-broadcast-template-select"]')],
    ['Open the History', broadcastControl('[data-testid="broadcast-events-row-view-history-button"]')],
    ['Open Show/Hide Columns', {
      visibleOnly: true,
      targets: [{
        selector: '[data-testid="menu-columns-open-button"]',
        within: /^\/aware\/alerts-center\/broadcast-events\/(?:list|\d+\/(?:list|history))\/?$/
      }]
    }]
  ]);

  // Broadcast Events pass 3 (BROADCAST-EVENTS-AUTO- only): single controls observed in findings.md, route scoped, no record ids.
  // Checked after broadcastSteps, so existing hints never change.
  const broadcastPass3Steps = new Map([
    ['Open Activity', broadcastControl('[data-testid="primary-toolbar-activity-button"]')],
    ['Click Next to Recipients', broadcastControl('[data-testid="settings-broadcast-event-dialog-details-next-button"]')],
    ['Open the last page', { path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true,
      targets: [{ selector: 'button[aria-label="Last page"]', requireUnique: true }] }]
  ]);

  // Broadcast Events P2: require a single matching row so a named event is not guessed.
  const broadcastFsSteps = new Map([
    ['Click the row to open Broadcast Event Details', { path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true, targets: [{ selector: '[data-testid="broadcast-event-title-cell"]', requireUnique: true }] }],
    ['Open a row Details', { path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true, targets: [{ selector: '[data-testid="broadcast-event-title-cell"]', requireUnique: true }] }],
    ['Open its Quick Actions', { path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true, targets: [{ selector: '[data-testid="broadcast-events-row-actions-button"]', requireUnique: true }] }],
    ['Open Quick Actions', { path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true, targets: [{ selector: '[data-testid="broadcast-events-row-actions-button"]', requireUnique: true }] }]
  ]);

  // Broadcast Settings controls measured in findings.md.
  const broadcastSettingsControl = (selector, extra = {}) => ({
    path: '/aware/workspace-settings/templates/broadcasts', visibleOnly: true,
    targets: [{ selector, ...extra }]
  });
  const broadcastSettingsSteps = new Map([
    ['Open New Broadcast Event', broadcastControl('[data-testid="broadcast-list-new-button"]')],
    ['Open Alert Center > Broadcast Events', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_alerts-center_broadcast-events_list"]', within: awarePath,
      outside: /^\/aware\/alerts-center\/broadcast-events\/list\/?$/
    }] }],
    ...['Open the Broadcast Template dropdown', 'Open the Broadcast Template field'].map(text => [text,
      broadcastControl('[data-testid="settings-broadcast-event-dialog-details-broadcast-template-select"]')]),
    ['Select No Template Selected', { path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true,
      targets: [{ selector: '[role="option"]', exactName: 'No Template Selected' }] }],
    ['Open Reports > Audit Logs > Record Management', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', within: awarePath,
      outside: /^\/aware\/reports-and-analytics\/record-management\/?$/
    }] }],
    ['Open Entity Types', { path: '/aware/reports-and-analytics/record-management', visibleOnly: true,
      targets: [{ selector: '[data-testid="controls-entity-types-filter-selection-select"]' }] }],
    ['Open Settings', { path: '/aware/workspace-settings/security-policies', visibleOnly: true,
      targets: [{ selector: 'div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]' }] }],
    ['Open Alert Center', { path: '/aware/alerts-center/action-alerts', visibleOnly: true,
      targets: [{ selector: 'div[data-testid="sidebar-item-dropdown-alertCenter"]' }] }],
    ['Click New Broadcast Template (+)', broadcastSettingsControl('button[data-testid="broadcast-list-new-button"]')],
    ['Open New Broadcast Template', broadcastSettingsControl('button[data-testid="broadcast-list-new-button"]')],
    ['Open Filter', broadcastSettingsControl('button[data-testid="main-layout-filter-button"]')],
    ['Open Show/Hide Columns', broadcastSettingsControl('button[data-testid="menu-columns-open-button"]')],
    ['Click the row (not the checkbox)', broadcastSettingsControl('tr[data-testid="broadcast-list-row"]', { firstVisible: true })],
    ['Open the row Quick Actions menu', broadcastSettingsControl('button[data-testid="broadcast-list-quick-actions-button"]', { firstVisible: true })],
    ['Open the row Quick Actions', broadcastSettingsControl('button[data-testid="broadcast-list-quick-actions-button"]', { firstVisible: true })],
    ['Click New Broadcast Event (+)', { path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true,
      targets: [{ selector: 'button[data-testid="broadcast-list-new-button"]' }] }]
  ]);

  // Additional single controls measured for the Broadcast Settings workbook.
  const broadcastSettingsPass2Steps = new Map([
    ['Open Settings > Templates > Broadcasts and wait for the grid to load', {
      path: '/aware/workspace-settings/templates', visibleOnly: true,
      targets: [{ selector: '[data-testid="workspace-settings-templates-broadcasts-link"]' }]
    }],
    ['Open Settings > Customize > Recipient Lists and wait for the grid to load', {
      path: '/aware/workspace-settings/customize', visibleOnly: true,
      targets: [{ selector: '[data-testid="workspace-settings-customize-customize-recipient-lists-link"]' }]
    }],
    ['Open Response Mode', broadcastSettingsControl('[data-testid="settings-broadcast-event-dialog-details-response-mode-select"]')],
    ['Open Recipient List', broadcastSettingsControl('[data-testid="settings-broadcast-event-template-recipients-search-input"]')],
    ['Open New', { path: '/aware/workspace-settings/customize-recipient-lists', visibleOnly: true,
      targets: [{ selector: '[data-testid="recipient-list-new-button"]' }] }]
  ]);

  // Reports & Analytics controls observed in findings.md.
  const reportsAnalyticsSteps = new Map([
    ['Open Reports & Analytics', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-dropdown-reportsAnalytics"]', within: awarePath
    }] }],
    ['Open Chat', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_reports-and-analytics_chat-report"]',
      within: awarePath, outside: /^\/aware\/reports-and-analytics\/chat-report(?:\/|$)/
    }] }],
    ['Open Collects Split View', { path: '/aware/collects', visibleOnly: true, targets: [{
      selector: 'button[aria-label="Split"]'
    }] }],
    ['Open filters', { path: '/aware/reports-and-analytics/history-in-report', visibleOnly: true, targets: [{
      selector: '[data-testid="reports-and-analytics-filter-toggle-button"]'
    }] }]
  ]);

  // Projects workbook: controls recorded in findings.md on a sample project (generic over project ids).
  const project17240 = /^\/aware\/projects\/project\/\d+(?:\/|$)/;
  const projectNav17240 = (selector, destination) => ({ visibleOnly: true, targets: [{
    selector, within: project17240, outside: new RegExp(`^/aware/projects/project/\\d+/${destination}/?$`)
  }] });
  const projectWorkbookControl = (area, selector, extra = {}) => ({
    path: `/aware/projects/project/:id/${area}`, visibleOnly: true, targets: [{ selector, ...extra }]
  });
  const projectWorkbookSteps = new Map([
    ['Open Project Overview', projectNav17240('[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_dashboard"]', 'dashboard')],
    ['Open Reports > Audit Logs > Record Management', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', within: awarePath, outside: /^\/aware\/reports-and-analytics\/record-management\/?$/ }] }],
    ['New Warrant', projectWorkbookControl('warrants', 'button[data-testid="warrant-toolbar-new-button"]')],
    ['Open New Warrant', projectWorkbookControl('warrants', 'button[data-testid="warrant-toolbar-new-button"]')],
    ['Open column selector', projectWorkbookControl('warrants', 'button[data-testid="menu-columns-open-button"]')],
    ['Click Create from Template (left of Upload file)', projectWorkbookControl('files', 'button[data-testid="project-detail-file-button-create-from-template"]')],
    ['Open quick actions', projectWorkbookControl('files', 'button[data-testid="project-detail-file-button-open-actions"]', { firstVisible: true })],
    ['New Target', projectWorkbookControl('targets', 'button[data-testid="projects-target-create-target-new-button"]')],
    ['Vehicle tab', projectWorkbookControl('targets', '[role="tab"]', { exactName: 'Vehicle' })],
    ['Supporting tab', projectWorkbookControl('targets', '[role="tab"]', { exactName: 'Supporting' })],
    ['All Files', projectWorkbookControl('targets', '[role="tab"]', { exactName: 'All Files' })]
  ]);

  // Projects pass 2c: project sidebar links probed in findings.md (Warrants, Targets); arrow only inside a project, hidden on the destination route.
  const projectPass2cNav = area => ({ visibleOnly: true, targets: [{
    selector: `a[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_${area}"]`,
    within: project17240, outside: new RegExp(`^/aware/projects/project/\\d+/${area}/?$`)
  }] });
  const projectsPass2cSteps = new Map([
    ['Open Spaces > Projects > AI_QA_TEST project > Warrants', projectPass2cNav('warrants')],
    ['Open Spaces > Projects > AI_QA_TEST project > Targets', projectPass2cNav('targets')]
  ]);

  // Projects pass 4 fs: Workspace Settings navigation and panel hints from findings.md (1536x730).
  const settingsDropdown = 'div[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]';
  const projectsPass4FsNav = (linkId, destination) => ({ visibleOnly: true, targets: [
    { selector: `a[data-testid="${linkId}"]`, within: awarePath, outside: destination },
    { selector: settingsDropdown, within: awarePath, outside: destination }
  ] });
  const projectsPass4FsSteps = new Map([
    ['Open Workspace Settings > General', projectsPass4FsNav(
      'sidebar-item-link-_aware_workspace-settings_general',
      /^\/aware\/workspace-settings\/general\/?$/
    )],
    ['Open Settings > General > Date & Time', { visibleOnly: true, targets: [
      { selector: 'mat-expansion-panel[data-testid="workspace-settings-general-date-time-panel"] mat-expansion-panel-header', within: /^\/aware\/workspace-settings\/general\/?$/ },
      { selector: 'a[data-testid="sidebar-item-link-_aware_workspace-settings_general"]', within: awarePath, outside: /^\/aware\/workspace-settings\/general\/?$/ },
      { selector: settingsDropdown, within: awarePath, outside: /^\/aware\/workspace-settings\/general\/?$/ }
    ] }],
    ['Open Workspace Settings > Templates > File Templates', { visibleOnly: true, targets: [
      { selector: 'a[data-testid="workspace-settings-templates-file-templates-link"]', within: /^\/aware\/workspace-settings\/templates\/?$/ },
      { selector: 'a[data-testid="sidebar-item-link-_aware_workspace-settings_templates"]', within: awarePath, outside: /^\/aware\/workspace-settings\/templates(?:\/|$)/ },
      { selector: settingsDropdown, within: awarePath, outside: /^\/aware\/workspace-settings\/templates\/file-templates\/?$/ }
    ] }],
    ['Open Settings > Templates', projectsPass4FsNav(
      'sidebar-item-link-_aware_workspace-settings_templates',
      /^\/aware\/workspace-settings\/templates(?:\/|$)/
    )],
    ['Open Workspace Settings > Tags > File Tags', { visibleOnly: true, targets: [
      { selector: 'a[data-testid="workspace-settings-tags-file-tags-link"]', within: /^\/aware\/workspace-settings\/tags\/?$/ },
      { selector: 'a[data-testid="sidebar-item-link-_aware_workspace-settings_tags"]', within: awarePath, outside: /^\/aware\/workspace-settings\/(?:tags|file-tags)(?:\/|$)/ },
      { selector: settingsDropdown, within: awarePath, outside: /^\/aware\/workspace-settings\/file-tags\/?$/ }
    ] }],
    ['Open Settings > Access Control > Customize Targets', { visibleOnly: true, targets: [
      { selector: 'mat-expansion-panel[data-testid="workspace-settings-project-management-targets-panel"]', within: /^\/aware\/workspace-settings\/project-management\/?$/ },
      { selector: 'a[data-testid="workspace-settings-security-policies-access-control-link"]', within: /^\/aware\/workspace-settings\/security-policies\/?$/ },
      { selector: 'a[data-testid="sidebar-item-link-_aware_workspace-settings_security-policies"]', within: awarePath, outside: /^\/aware\/workspace-settings\/(?:security-policies|project-management)(?:\/|$)/ },
      { selector: settingsDropdown, within: awarePath, outside: /^\/aware\/workspace-settings\/project-management\/?$/ }
    ] }],
    ['Open Settings > Forms > Target Details', { visibleOnly: true, targets: [
      { selector: 'mat-expansion-panel[data-testid="workspace-settings-customize-forms-target-panel"]', within: /^\/aware\/workspace-settings\/customize-forms\/?$/ },
      { selector: 'a[data-testid="workspace-settings-customize-forms-link"]', within: /^\/aware\/workspace-settings\/customize\/?$/ },
      { selector: 'a[data-testid="sidebar-item-link-_aware_workspace-settings_customize"]', within: awarePath, outside: /^\/aware\/workspace-settings\/(?:customize|customize-forms)(?:\/|$)/ },
      { selector: settingsDropdown, within: awarePath, outside: /^\/aware\/workspace-settings\/customize-forms\/?$/ }
    ] }]
  ]);

  // Subsite grid targets observed in findings.md; scoped to this workbook.
  const subsiteGridControl = selector => ({ path: '/aware/manage/subsites', visibleOnly: true, targets: [{ selector }] });
  const subsiteGridNavigation = { visibleOnly: true, targets: [{
    selector: '[data-testid="sidebar-item-link-_aware_manage_subsites"]',
    within: awarePath, outside: /^\/aware\/manage\/subsites\/?$/
  }, { selector: '[data-testid="sidebar-item-dropdown-manage"]', within: awarePath, outside: /^\/aware\/manage\/subsites\/?$/ }] };
  const subsiteGridSteps = new Map([
    ['Navigate to Spaces > Subsites.', subsiteGridNavigation],
    ['Return to Spaces > Subsites.', subsiteGridNavigation],
    ['Return to the Subsite grid.', subsiteGridNavigation],
    ['Click Show/Hide Columns.', subsiteGridControl('[data-testid="menu-columns-open-button"]')],
    ['Open Show/Hide Columns.', subsiteGridControl('[data-testid="menu-columns-open-button"]')],
    ['Open the menu.', subsiteGridControl('[data-testid="main-layout-quick-actions-button"]')],
    ['Open the New Subsite dialog.', subsiteGridControl('[data-testid="subsite-list-button-new-subsite"]')],
    ['Open Quick Actions.', { path: '/aware/manage/subsites', visibleOnly: true, targets: [{ selector: '[data-testid="subsite-list-button-quick-actions"]', firstVisible: true }] }],
    ['Open Quick Actions on a row.', { path: '/aware/manage/subsites', visibleOnly: true, targets: [{ selector: '[data-testid="subsite-list-button-quick-actions"]', firstVisible: true }] }],
    ['Open Filter.', subsiteGridControl('[data-testid="main-layout-filter-button"]')],
    ['Reopen the panel.', subsiteGridControl('[data-testid="main-layout-filter-button"]')],
    ['Close the panel.', subsiteGridControl('[data-testid="main-layout-filter-button"]')],
    ['Open the Site dropdown.', subsiteGridControl('[data-testid="create-subsite-select-siteid"]')],
    ['Open Items per page.', subsiteGridControl('[data-testid="paginator-page-size-trigger"]')],
    ['Navigate to first page.', subsiteGridControl('[data-testid="paginator-first"]')],
    ['Navigate to last page.', subsiteGridControl('[data-testid="paginator-last"]')],
    ['Navigate beyond page 1.', subsiteGridControl('button[data-testid="paginator-next"]')]
  ]);

  // Team Grid targets probed on QA (findings.md); scoped to TEAM-AUTO-* cases.
  const teamsListPath = '/aware/manage/teams';
  const teamsRoute = /^\/aware\/manage\/teams(?:\/|$)/;
  const openTeamsNav = {
    visibleOnly: true,
    targets: [
      { selector: '[data-testid="sidebar-item-link-_aware_manage_teams"]', within: awarePath, outside: teamsRoute },
      { selector: '[data-testid="sidebar-item-dropdown-manage"]', within: awarePath, outside: teamsRoute },
      expandRail(teamsRoute)
    ]
  };
  const teamsControl = (selector, extra = {}) => ({
    path: teamsListPath,
    visibleOnly: true,
    targets: [{ selector, ...extra }]
  });
  const teamsColumnMenu = teamsControl('[data-testid="menu-columns-open-button"]');
  const teamsCreateButton = teamsControl('[data-testid="manage-teams-list-toolbar-add-team-button"]');
  const teamsFilterButton = teamsControl('[data-testid="main-layout-filter-button"]');
  const teamsLastPage = teamsControl('[data-testid="paginator-last"]');
  const teamsPageSize = teamsControl('[data-testid="paginator-page-size-trigger"]');
  const teamGridSteps = new Map([
    ['Open Quick Actions for row 1.', teamsControl('[data-testid="manage-teams-list-row-actions-button"]', { rowIndex: 0 })],
    ['Open Quick Actions for row 2.', teamsControl('[data-testid="manage-teams-list-row-actions-button"]', { rowIndex: 1 })],
    ['Navigate to Spaces > Team Plural.', openTeamsNav],
    ['Open Team Plural.', openTeamsNav],
    ['Open the column menu.', teamsColumnMenu],
    ['Open Show/Hide Columns.', teamsColumnMenu],
    ['Click the Show/Hide Columns button.', teamsColumnMenu],
    ['Open the New Team Singular dialog.', teamsCreateButton],
    ['Click Create and wait for the New Team Singular dialog.', teamsCreateButton],
    ['Click the Create button and wait for the New Team Singular dialog.', teamsCreateButton],
    ['Click Cancel and wait for the dialog to close.', teamsControl('[data-testid="teams-create-team-back-navigate-button"]')],
    ['Open Filter.', teamsFilterButton],
    ['Reopen Filter.', teamsFilterButton],
    ['Close the panel.', teamsFilterButton],
    ['From no-results state, click Clear or Clear All.', teamsControl('[data-testid="manage-teams-list-no-results-clear-filters-button"]')],
    ['Open Quick Actions.', teamsControl('[data-testid="manage-teams-list-row-actions-button"]', { firstVisible: true })],
    ['Open the menu.', teamsControl('[data-testid="main-layout-quick-actions-button"]')],
    ['Navigate to next page.', teamsControl('[data-testid="paginator-next"]')],
    ['Navigate to last page.', teamsLastPage],
    ['Navigate to the last page.', teamsLastPage],
    ['Open Items per page.', teamsPageSize],
    ['Open items-per-page.', teamsPageSize]
  ]);

  // Map Annotate Pen controls observed in findings.md.
  const projectControllerPath = /^\/aware\/projects\/project\/\d+\/controller\/?$/;
  const mapElementsPath = /^\/aware\/manage\/map-elements\/?$/;
  const mapAnnotatePenSteps = new Map([
    ['Open Controller > Annotations', {
      visibleOnly: true,
      targets: [
        { selector: 'a[title="Annotate"]', within: projectControllerPath },
        {
          selector: '[data-testid^="sidebar-item-link-_aware_projects_project_"][data-testid$="_controller"]',
          within: projectPath, outside: projectControllerPath
        }
      ]
    }],
    ['Open Manage > Map Elements', {
      visibleOnly: true,
      targets: [
        { selector: '[data-testid="sidebar-item-link-_aware_manage_map-elements"]', within: awarePath, outside: mapElementsPath },
        { selector: '[data-testid="sidebar-item-dropdown-manage"]', within: awarePath, outside: mapElementsPath }
      ]
    }],
    ['Open the annotation details', {
      path: '/aware/manage/map-elements', visibleOnly: true,
      targets: [{ selector: '[data-testid="map-element-list-area-name-cell"]', firstVisible: true }]
    }]
  ]);

  // Route Enhancements navigation target observed in findings.md.
  const routeEnhancementsSteps = new Map([
    ['Open Manage > Map Elements', {
      visibleOnly: true,
      targets: [{ selector: '[data-testid="sidebar-item-link-_aware_manage_map-elements"]', within: awarePath, outside: mapElementsPath }]
    }]
  ]);

  // Audit Logs & Broadcast Events navigation controls observed in findings.md.
  const recordManagementPath = /^\/aware\/reports-and-analytics\/record-management\/?$/;
  const broadcastEventsListPath = /^\/aware\/alerts-center\/broadcast-events\/list\/?$/;
  const auditBroadcastSteps = new Map([
    ['Open Reports > Audit Logs > Record Management', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', within: awarePath, outside: recordManagementPath },
        { selector: 'div[data-testid="sidebar-item-dropdown-reportsAnalytics"]', within: awarePath, outside: recordManagementPath },
        expandRail(recordManagementPath)
      ]
    }],
    ['Open Alert Center > Broadcast Events', {
      visibleOnly: true,
      targets: [
        { selector: 'a[data-testid="sidebar-item-link-_aware_alerts-center_broadcast-events_list"]', within: awarePath, outside: broadcastEventsListPath },
        { selector: 'div[data-testid="sidebar-item-dropdown-alertCenter"]', within: awarePath, outside: broadcastEventsListPath },
        expandRail(broadcastEventsListPath)
      ]
    }]
  ]);

  // Audit Logs View Page navigation controls observed in findings.md.
  const allEventsPath = /^\/aware\/reports-and-analytics\/all-events\/?$/;
  const openAllEventsNav = {
    visibleOnly: true,
    targets: [
      { selector: 'a[data-testid="sidebar-item-link-_aware_reports-and-analytics_all-events"]', within: awarePath, outside: allEventsPath },
      { selector: 'div[data-testid="sidebar-item-dropdown-reportsAnalytics"]', within: awarePath, outside: allEventsPath },
      expandRail(allEventsPath)
    ]
  };
  const auditLogsViewPageSteps = new Map([
    ['Open Reports > Audit Logs > All Events', openAllEventsNav],
    ['Open All Events', openAllEventsNav]
  ]);

  // Broadcast Templates R5.0 workbook (TC-BTPL-): only the two sidebar steps probed in findings.md.
  // Other template list/detail steps were not reachable in the probe and stay without a hint.
  const btplSteps = new Map([
    ['Click "Alert Center" in the application navigation.', {
      visibleOnly: true,
      targets: [{ selector: '[data-testid="sidebar-item-dropdown-alertCenter"]', within: awarePath }]
    }],
    ['Click "Broadcast Events" in the application navigation.', {
      visibleOnly: true,
      targets: [
        { selector: '[data-testid="sidebar-item-link-_aware_alerts-center_broadcast-events_list"]', within: awarePath, outside: broadcastEventsListPath },
        { selector: '[data-testid="sidebar-item-dropdown-alertCenter"]', within: awarePath, outside: broadcastEventsListPath },
        expandRail(broadcastEventsListPath)
      ]
    }]
  ]);

  // R5.0 pass 4r: the probed event template selector is already covered below.
  // The event wizard Cancel probe was on Details; the remaining workbook step is on Questionnaire.
  // R5.0 pass 3b: controls verified in the offline probe, scoped to their source routes.
  const btplWizard = selector => ({ visibleOnly: true, targets: [{ selector,
    within: /^\/aware\/(?:workspace-settings\/templates\/broadcasts|alerts-center\/broadcast-events\/list)\/?$/ }] });
  const btplTemplate = selector => ({ path: '/aware/workspace-settings/templates/broadcasts', visibleOnly: true, targets: [{ selector }] });
  const btplEvent = selector => ({ path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true, targets: [{ selector }] });
  const btplPass3bSteps = new Map([
    ['Click "Workspace Settings" in the application navigation.', btplEvent('[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]')],
    ...['Click "Next" on the "Info" step.', 'Click "Next" on "Info".'].map(text => [text, btplTemplate('[data-testid="settings-broadcast-event-dialog-next-button"]')]),
    ...['Click "Next" on "Details".', 'Click "Next" on the "Details" step.'].map(text => [text, btplWizard('[data-testid="settings-broadcast-event-dialog-details-next-button"]')]),
    ...['Click "Next" on "Recipients".', 'Click "Next" on the "Recipients" step.'].map(text => [text, btplWizard('[data-testid="settings-broadcast-event-dialog-recipients-next-button"]')]),
    ['Click "Back" on "Details".', btplTemplate('[data-testid="settings-broadcast-event-dialog-details-back-button"]')],
    ...['Click "Back" on "Review".', 'Click "Back" to return to "Recipients".'].map(text => [text, btplWizard('[data-testid="settings-broadcast-event-dialog-review-back-button"]')]),
    ['Open the token-insert control for "Title".', btplWizard('[data-testid="settings-broadcast-event-dialog-details-title-token-button"]')],
    ['Open the token-insert control for "Subtitle".', btplWizard('[data-testid="settings-broadcast-event-dialog-details-subtitle-token-button"]')],
    ['Open the token-insert control for "Message".', btplWizard('[data-testid="settings-broadcast-event-dialog-details-message-token-button"]')],
    ['Open "Category".', btplWizard('[data-testid="settings-broadcast-event-dialog-details-category-select"]')],
    ['Open "Priority".', btplWizard('[data-testid="settings-broadcast-event-dialog-details-priority-select"]')],
    ['Open "Response Mode".', btplWizard('[data-testid="settings-broadcast-event-dialog-details-response-mode-select"]')],
    ['Open "Recipient List".', btplWizard('[data-testid="settings-broadcast-event-template-recipients-search-input"]')],
    ...['Open "Broadcast Template".', 'Open the "Broadcast Template" dropdown between "Recipients" and "Title".', 'Open the "Broadcast Template" selector.', 'Open "Broadcast Template" again.'].map(text => [text, btplEvent('[data-testid="settings-broadcast-event-dialog-details-broadcast-template-select"]')]),
    ['Click the "Start date" field', btplTemplate('[data-testid="date-filter-range-start-input"]')]
  ]);

  // Broadcast Events R5.0 workbook (TC-BROADCAST-EVENTS-NNN, a different gate from the older BROADCAST-EVENTS-AUTO-).
  // Only steps PROBED in findings.md with one unambiguous control. Row-specific, date-range, activity, wizard-step,
  // typing, save/send and judging steps stay without a hint.
  const broadcastEventsR50Steps = new Map([
    ['Click "Alert Center" in the application navigation.', btplSteps.get('Click "Alert Center" in the application navigation.')],
    ['Open Alert Center > Broadcast Events', auditBroadcastSteps.get('Open Alert Center > Broadcast Events')],
    ['Click New Broadcast Event (+)', broadcastControl('[data-testid="broadcast-list-new-button"]')],
    ['Open New Broadcast Event', broadcastControl('[data-testid="broadcast-list-new-button"]')],
    ['Open Filter', broadcastControl('[data-testid="alerts-center-toolbar-filter-button"]')],
    ...['Open Broadcast Template', 'Open the template selection'].map(text => [text,
      broadcastControl('[data-testid="settings-broadcast-event-dialog-details-broadcast-template-select"]')]),
    ...['Open History', 'Open the History'].map(text => [text,
      broadcastControl('[data-testid="broadcast-events-row-view-history-button"]')])
  ]);

  // Additional single-control steps verified in the R5.0 probe.
  const broadcastEventsR50Pass3rSteps = new Map([
    ...['Click Next to open Review', 'Next to Review', 'Click "Next" to open "Review".', 'Click "Next" to reach "Review".']
      .map(text => [text, broadcastControl('[data-testid="settings-broadcast-event-dialog-recipients-next-button"]')]),
    ...['Click "Next" to open "Recipients".', 'Click "Next" to reach "Recipients".', 'Click Next to Recipients']
      .map(text => [text, broadcastControl('[data-testid="settings-broadcast-event-dialog-details-next-button"]')]),
    ...['Select the "All" range.', 'Select "All" range.'].map(text => [text, broadcastControl('button[aria-label="All"]')]),
    ['Select Week', broadcastControl('button[aria-label="Week"]')],
    ['Open More Actions', broadcastControl('button[aria-label="More Actions"]')],
    ['Open the More menu at the top right', broadcastControl('button[aria-label="More Actions"]')]
  ]);

  function inferredTarget(instruction) {
    const action = normalize(instruction)?.match(/^(?:click(?: on)?|tap(?: on)?|bấm|nhấn)\s+(?:the\s+)?(.+?)\s*[.!]?$/iu);
    if (!action) return;
    const label = action[1];
    const quoted = label.match(/^(?:"([^"\n]+)"|“([^”\n]+)”|`([^`\n]+)`)(?:\s+(?:button|link|tab))?$/i);
    if (quoted) return normalize(quoted[1] ?? quoted[2] ?? quoted[3]);
    if (label.length > 80 || !/^[\p{L}\p{N}][\p{L}\p{N}\s'_–-]*$/u.test(label) ||
        /\b(?:and|then|or|twice|after|before|to|until|if)\b|(?:^|\s)(?:và|rồi|hoặc)(?:\s|$)/iu.test(label)) return;
    return label;
  }

  function configuredStep(entry) {
    if (!entry || typeof entry.instruction !== 'string' || !entry.instruction.trim() || entry.instruction.length > 1000 ||
        typeof entry.path !== 'string' || entry.path.length > 240 || !/^\/aware(?:\/(?:[A-Za-z0-9._~-]+|:id))*\/?$/.test(entry.path) ||
        entry.path.split('/').some(part => part === '.' || part === '..')) return;
    const target = entry.target;
    if (target?.kind === 'testId' && typeof target.value === 'string' && /^[A-Za-z0-9_.:-]{1,160}$/.test(target.value)) {
      return { path: cleanPath(entry.path), visibleOnly: true, targets: [{ selector: `[data-testid="${target.value}"]` }] };
    }
    if (['buttonLabel', 'controlLabel'].includes(target?.kind) && typeof target.value === 'string' && target.value.trim() && target.value.length <= 160) {
      const selector = target.kind === 'buttonLabel' ? 'button, [role="button"]' : controls;
      return { path: cleanPath(entry.path), visibleOnly: true, targets: [{ selector, exactName: normalize(target.value) }] };
    }
  }

  function readConfig(text, cases) {
    let config;
    try { config = JSON.parse(text); }
    catch { throw new Error('Guidance file is not valid JSON.'); }
    if (config?.version !== 1 || !Array.isArray(config.steps) || !config.steps.length || config.steps.length > 500) {
      throw new Error('Use guidance version 1 with 1–500 steps.');
    }
    return matchEntries(config.steps.map((entry, index) => ({ entry, row: index + 1 })), cases);
  }

  function matchEntries(rows, cases) {
    const casesById = new Map(cases.map(item => [item.id.toUpperCase(), item]));
    const matches = new Map();
    const issues = [];
    for (const { row, entry, issue } of rows) {
      if (typeof entry?.caseId !== 'string' || !Number.isSafeInteger(entry.step) || entry.step < 1 || !configuredStep(entry)) {
        issues.push({ row, issue: issue ?? 'Invalid case, step, path or target.' });
        continue;
      }
      const item = casesById.get(entry.caseId.toUpperCase());
      if (!item || normalize(item.steps[entry.step - 1]) !== normalize(entry.instruction)) {
        issues.push({ row, issue: 'Case, step or instruction does not match the workbook.' });
        continue;
      }
      const key = `${item.id}:${entry.step}`;
      if (!matches.has(key)) matches.set(key, []);
      matches.get(key).push({ row, entry, caseId: item.id });
    }
    const guidance = new Map();
    for (const group of matches.values()) {
      if (group.length > 1) {
        for (const { row } of group) issues.push({ row, issue: 'Duplicate case and step. All duplicates were ignored.' });
        continue;
      }
      const { entry, caseId } = group[0];
      if (!guidance.has(caseId)) guidance.set(caseId, {});
      guidance.get(caseId)[entry.step - 1] = { instruction: normalize(entry.instruction), path: cleanPath(entry.path),
        target: { kind: entry.target.kind, value: entry.target.value } };
    }
    return { guidance, issues: issues.sort((a, b) => a.row - b.row) };
  }

  // Media Player workbook: single controls observed in the DOM probe.
  const mediaNav = (selector, outside) => ({ visibleOnly: true, targets: [{ selector, within: awarePath, ...(outside ? { outside } : {}) }] });
  const mediaSteps = new Map([
    ...['Click "Settings" in the application navigation.', 'Click "Settings" in the application navigation (if shown).'].map(text => [text, mediaNav('[data-testid="sidebar-item-dropdown-_aware_workspace-settings"]')]),
    ...['Click "General" in the Settings menu.', 'Click "General" in the Settings menu (if shown).'].map(text => [text, mediaNav('[data-testid="sidebar-item-link-_aware_workspace-settings_general"]', /^\/aware\/workspace-settings\/general\/?$/)]),
    ['Click the "Naming Convention" panel header.', { path: '/aware/workspace-settings/general', visibleOnly: true, targets: [{ selector: '[data-testid="workspace-settings-general-naming-convention-panel"] mat-expansion-panel-header' }] }],
    ['Click "Customize" in the Settings menu.', mediaNav('[data-testid="sidebar-item-link-_aware_workspace-settings_customize"]', /^\/aware\/workspace-settings\/customize\/?$/)],
    ['Click "Reports" in the application navigation.', mediaNav('[data-testid="sidebar-item-dropdown-reportsAnalytics"]')],
    ['Click "Record Management" under "Audit Logs".', mediaNav('[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', /^\/aware\/reports-and-analytics\/record-management\/?$/)],
    ['Click the "Previous 30 Days" date chip.', { path: '/aware/reports-and-analytics/record-management', visibleOnly: true, targets: [{ selector: '[data-testid="controls-collect-date-range-previous30-days-action"]' }] }]
  ]);

  // Media Player pass 4 (full screen 1536x730): the panel header is one control on the General page.
  const mediaPass4FsHeader = { path: '/aware/workspace-settings/general', visibleOnly: true, targets: [{ selector: '[data-testid="workspace-settings-general-media-player-panel"] mat-expansion-panel-header' }] };
  const mediaPass4FsSteps = new Map([
    'Click the "Media Player" panel header ("Optimize streaming during live sessions") to expand it.',
    'Click the "Media Player" panel header.',
    'Click the "Media Player" panel header again.',
    'Click the "Media Player" panel header (if shown).'
  ].map(text => [text, mediaPass4FsHeader]));

  const homePageSteps = new Map([
    ...[
      ['Click "[Project Plural]" tab (e.g., "Project Plural...") in Left Navigation Rail.', 'sidebar-item-link-_aware_manage_projects'],
      ['Click "Alert Center" tab in Left Navigation Rail.', 'sidebar-item-dropdown-alertCenter'],
      ['Click "Collects" tab in Left Navigation Rail.', 'sidebar-item-link-_aware_collects'],
      ['Click "Dashboards" tab in Left Navigation Rail.', 'sidebar-item-link-_aware_dashboards-list'],
      ['Click "Map" tab in Left Navigation Rail.', 'sidebar-item-link-_aware_map'],
      ['Click "Reports" tab in Left Navigation Rail.', 'sidebar-item-dropdown-reportsAnalytics'],
      ['Click "Manage" tab in Left Navigation Rail.', 'sidebar-item-dropdown-manage'],
      ['Click "Settings" icon/tab at bottom-left of Left Navigation Rail.', 'sidebar-item-dropdown-_aware_workspace-settings'],
      ['Click "X" on top-right of Chat Panel.', 'chat-panel-close-button'],
      ['Close Chat Panel.', 'chat-panel-close-button'],
      ['Close Activity Panel.', 'activity-panel-close-button']
    ].map(([text, id]) => [text, { path: '/aware/home', visibleOnly: true, targets: [{ selector: `[data-testid="${id}"]` }] }]),
    ['Click top-right "Customize" button.', { path: '/aware/home', visibleOnly: true, targets: [{ selector: 'button[aria-label="Customize Dashboard"]' }] }],
    ['Click top-right "..." icon on "Snapshot" widget.', { path: '/aware/home', visibleOnly: true, targets: [{ selector: 'button[aria-label="Show/Hide Options"]' }] }],
    ...['Click "Home" icon/tab on Left Navigation Rail.', 'Click "Home" in Left Navigation Rail.', 'Click "Home" to return.'].map(text => [text, {
      visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_home"]', within: awarePath, outside: /^\/aware\/home\/?$/ }]
    }])
  ]);

  // Controls observed for the ANZCTC icon set workbook.
  const anzctcIconSteps = new Map([
    ['Open Annotations', { visibleOnly: true, targets: [{
      selector: 'a[title="Annotate"]', within: /^\/aware\/(?:map|projects\/project\/\d+\/controller)\/?$/
    }] }],
    ['Open New Stamp', { path: '/aware/projects/project/:id/controller', visibleOnly: true, targets: [{
      selector: '.ctrl-panel-tools-item:has(mat-icon[data-mat-icon-name="ic_approval"])'
    }] }],
    ['Open the map on web', { visibleOnly: true, targets: [{
      selector: '[data-testid="sidebar-item-link-_aware_map"]', within: /^\/aware(?:\/|$)/, outside: /^\/aware\/map\/?$/
    }] }]
  ]);

  // ANZCTC icon set P2 (full-screen probe): additional single controls from findings.md.
  const anzctcAnnotationRoute = /^\/aware\/(?:map|projects\/project\/\d+\/controller)\/?$/;
  const anzctcMarkerIconSelect = { visibleOnly: true, targets: [{
    selector: 'mat-select[data-testid="sticky-note-marker-icon-select"]', within: anzctcAnnotationRoute
  }] };
  const anzctcIconFsSteps = new Map([
    ['Open Main Menu > Map and wait for the map to load', { visibleOnly: true, targets: [{
      selector: 'a[data-testid="sidebar-item-link-_aware_map"]', within: awarePath, outside: /^\/aware\/map\/?$/
    }] }],
    ['Open the Marker Icon field', anzctcMarkerIconSelect],
    ['Open Marker Icon', anzctcMarkerIconSelect]
  ]);

  // Home Page R5.0 deep pass: further single controls observed in findings.md (route scoped, no record ids).
  const homeDeepControl = (selector, extra) => ({ path: '/aware/home', visibleOnly: true, targets: [{ selector, requireUnique: true, ...(extra || {}) }] });
  const homePageDeepSteps = new Map([
    ['Click "New Features Video" button.', homeDeepControl('button', { exactName: 'New Features Video' })],
    ['Click "User Manual" button.', homeDeepControl('button', { exactName: 'User Manual' })],
    ['Click "Release Notes" button.', homeDeepControl('button', { exactName: 'Release Notes' })],
    ['Click "New Chat" button.', homeDeepControl('button[aria-label="New Chat"]')],
    ['Click "New Device" button.', homeDeepControl('button[aria-label="New Device"]')],
    ['Click Activity Bell icon in top-right Primary Toolbar.', homeDeepControl('[data-testid="primary-toolbar-activity-button"]')],
    ['Click Chat icon in top-right Primary Toolbar.', homeDeepControl('[data-testid="primary-toolbar-chat-button"]')],
    ['Click Account Avatar icon at far top-right of Primary Toolbar.', homeDeepControl('[data-testid="toolbar-avatar-button"]')]
  ]);

  // Main Map pass 3: single toolbar/zoom/basemap controls PROBED in findings.md. Route scoped to /aware/map,
  // consulted after the existing Main Map map (existing hints win); selectors are copied from the probe.
  const mainMapPass3Control = selector => ({ path: '/aware/map', visibleOnly: true, targets: [{ selector, requireUnique: true }] });
  const mainMapBasemapOption = name => mainMapPass3Control(`mat-option[data-testid="map-toolbar-layers-map-source-option-${name}"]`);
  const mainMapPass3Steps = new Map([
    ['Open Chat From Map', mainMapPass3Control('div[data-testid="map-leaflet-chat-from-map-button"]')],
    ['Open Annotate', mainMapPass3Control('a[title="Annotate"].leaflet-custom-control')],
    ['Open Import KML Data', mainMapPass3Control('a.kmlupload-btn[title="Import KML"]')],
    ['Open Playback from the map toolbar', mainMapPass3Control('a[data-testid="map-leaflet-playback-mode-button"]')],
    ['Select Create Polygon Geofence', mainMapPass3Control('a[data-testid="map-draw-leaflet-draw-polygon-button"]')],
    ['Select Create Rectangular Geofence', mainMapPass3Control('a[data-testid="map-draw-leaflet-draw-rectangle-button"]')],
    ['Select Create Circular Geofence', mainMapPass3Control('a[data-testid="map-draw-leaflet-draw-circle-button"]')],
    ['Select Create Point of Interest', mainMapPass3Control('a[data-testid="map-draw-leaflet-draw-marker-button"]')],
    ['Select Zoom In', mainMapPass3Control('button[data-testid="map-zoom-in-button"]')],
    ['Select Zoom Out', mainMapPass3Control('button[data-testid="map-zoom-out-button"]')],
    ['Select User Location', mainMapPass3Control('button[data-testid="map-user-location-button"]')],
    ...['Esri Dark Gray', 'Esri Light Gray', 'Esri Navigation', 'Esri Navigation Night', 'Esri Satellite', 'Esri Satellite Hybrid',
      'Esri Streets', 'Google Roadmap', 'Google Satellite Hybrid', 'Google Terrain', 'OpenStreetMap Dark Gray',
      'OpenStreetMap Light Gray', 'OpenStreetMap Standard'].map(name => [`Select ${name}`, mainMapBasemapOption(name)])
  ]);

  // Main Map P2: single controls observed on the map.
  const mainMapFs2Steps = new Map([
    ['Open the map Control Panel', mainMapPass3Control('[data-testid="map-control-panel-toggle-button"]')],
    ['Reopen List View', mainMapPass3Control('[data-testid="map-list-view-toggle-button"]')],
    ['Open the map', { visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_map"]', within: /^\/aware(?:\/|$)/, outside: /^\/aware\/map\/?$/ }] }]
  ]);

  const manageDevicesPass3Steps = new Map([
    ['Open device Config', { path: '/aware/devices/device/:id/overview', visibleOnly: true,
      targets: [{ selector: 'a[data-testid="device-overview-tab-link"]', exactName: 'Config' }] }]
  ]);

  // Main Map pass 4: controls observed in the offline probe.
  const mainMapPass4Steps = new Map([
    ['Collapse Control Panel', ['/aware/map', '[data-testid="map-toolbar-close-control-panel-button"]']],
    ['Collapse List View', ['/aware/map', '[data-testid="map-list-view-btn-close"]']],
    ['Expand Bookmarks', ['/aware/map', '[data-testid="map-bookmark-panel-toggle-button"]']],
    ['Open the Bookmarks list', ['/aware/map', '[data-testid="map-bookmark-panel-toggle-button"]']],
    ['Open Bookmarks', ['/aware/map', '[data-testid="map-bookmark-panel-toggle-button"]']],
    ['Open View Options', ['/aware/map', '[data-testid="map-list-view-btn-view-options"]']],
    ['Open Playback Settings', ['/aware/playback-mode', 'button[aria-label="Playback Settings"]']],
    ['Open scrubber timeframe selector', ['/aware/playback-mode', 'button[aria-label="Select Timeframe"]']],
    ['Click the date/time value inside From*', ['/aware/playback-mode', 'input[aria-label="From"]']],
    ['Click the date/time value inside To*', ['/aware/playback-mode', 'input[aria-label="To"]']]
  ]);

  const siteDetailsPass3Steps = new Map([
    ['Open New Camera.', { path: '/aware/sites/site/:id/devices', visibleOnly: true, targets: [{ selector: '[data-testid="aware-device-list-on-add-device-button"]', exactName: 'Camera' }] }],
    ['Open Marker Icon.', { path: '/aware/sites/site/:id/devices', visibleOnly: true, targets: [{ selector: '[data-testid="marker-picker-select"]' }] }],
    ['Open Role.', { path: '/aware/sites/site/:id/ad_groups', visibleOnly: true, targets: [{ selector: '[data-testid="assigned-user-role-select"]' }] }],
    ['Open Filters.', { path: '/aware/sites/site/:id/devices', visibleOnly: true, targets: [{ selector: '[data-testid="aware-device-list-filter-toggle-button"]' }] }]
  ]);

  // Populated Site Details: Overview tab as observed on the device and site-detail pages.
  const siteDetailsPopulatedSteps = new Map([
    ['Select the Overview tab.', { visibleOnly: true, targets: [
      { selector: '[data-testid="aware-device-list-tab-link"]', exactName: 'Overview', within: /^\/aware\/sites\/site\/\d+\/devices\/?$/ },
      { selector: '[data-testid^="site-detail-link-tab-/aware/sites/site/"][data-testid$="/overview"]', within: /^\/aware\/sites\/site\/\d+\/(?:ad_groups|security)\/?$/ }
    ] }]
  ]);

  const wsGeneralDevicesPass2Steps = new Map([
    ['Click "Devices" to expand the panel.', { path: '/aware/workspace-settings/general', visibleOnly: true, targets: [{ selector: '[data-testid="workspace-settings-general-devices-panel"] mat-expansion-panel-header' }] }],
    ['Open the "New Device" menu.', { visibleOnly: true, targets: [{ selector: '[data-testid="aware-device-list-create-device-menu-button"]', within: /^\/aware\/(?:manage\/devices|(?:sites\/site|teams\/team|subsites\/subsite|projects\/project)\/\d+\/devices)\/?$/ }] }]
  ]);

  const broadcastTemplatesFsControl = (path, selector, extra = {}) => ({
    path, visibleOnly: true, targets: [{ selector, ...extra }]
  });
  const broadcastTemplatesFsSteps = new Map([
    ['Open "Show/Hide Columns".', broadcastTemplatesFsControl('/aware/workspace-settings/templates/broadcasts', '[data-testid="menu-columns-open-button"]')],
    ['Click the Show/Hide Columns icon', broadcastTemplatesFsControl('/aware/workspace-settings/templates/broadcasts', '[data-testid="menu-columns-open-button"]')],
    ['Click the "Broadcasts" tab again.', broadcastTemplatesFsControl('/aware/workspace-settings/templates', '[data-testid="workspace-settings-templates-broadcasts-link"]')],
    ['Click "Quick Actions" on the first row', broadcastTemplatesFsControl('/aware/workspace-settings/templates/broadcasts', '[data-testid="broadcast-list-quick-actions-button"]', { rowIndex: 0 })]
  ]);

  function forStep(item, index) {
    const instruction = normalize(item?.steps?.[index]);
    const entry = item?.guidance?.[index];
    const configured = entry && configuredStep(entry);
    if (configured && instruction === normalize(entry.instruction)) return configured;
    const broadcastTemplatesFsStep = item?.id?.startsWith('TC-BTPL-') && broadcastTemplatesFsSteps.get(instruction);
    if (broadcastTemplatesFsStep) return broadcastTemplatesFsStep;
    const wsGeneralDevicesPass2Step = item?.id?.startsWith('TC-DEVSET-') && wsGeneralDevicesPass2Steps.get(instruction);
    if (wsGeneralDevicesPass2Step) return wsGeneralDevicesPass2Step;
    const anzctcIconStep = item?.id?.startsWith('ANZCTC-ICONS-AUTO-') && anzctcIconSteps.get(instruction);
    if (anzctcIconStep) return anzctcIconStep;
    const anzctcIconFsStep = item?.id?.startsWith('ANZCTC-ICONS-AUTO-') &&
      !(item.id === 'ANZCTC-ICONS-AUTO-017' && instruction === 'Open the Marker Icon field') &&
      anzctcIconFsSteps.get(instruction);
    if (anzctcIconFsStep) return anzctcIconFsStep;
    const kmlStep = item?.id?.startsWith('TC-KML-') && kmlNetworkLinksSteps.get(instruction);
    if (kmlStep) return kmlStep;
    const dlaFsStep = item?.id?.startsWith('TC-DLA-') && dlaFsSteps.get(instruction);
    if (dlaFsStep) return dlaFsStep;
    const deviceLogArchiveR50Step = item?.id?.startsWith('TC-DLA-') && deviceLogArchiveR50Steps.get(instruction);
    if (deviceLogArchiveR50Step) return deviceLogArchiveR50Step;
    const deviceLogArchiveDeepStep = item?.id?.startsWith('TC-DLA-') && dlaDeepSteps.get(instruction);
    if (deviceLogArchiveDeepStep) return deviceLogArchiveDeepStep;
    const deviceLogArchivePass3Step = item?.id?.startsWith('TC-DLA-') && dlaPass3Steps.get(instruction);
    if (deviceLogArchivePass3Step) return deviceLogArchivePass3Step;
    const recipientListFsStep = ['TC-RECIP-027', 'TC-RECIP-066', 'TC-RECIP-067', 'TC-RECIP-068'].includes(item?.id) && recipientListFsSteps.get(instruction);
    if (recipientListFsStep) return recipientListFsStep;
    const recipientListStep = item?.id?.startsWith('TC-RECIP-') && recipientListSteps.get(instruction);
    if (recipientListStep) return recipientListStep;
    const allDashboardStep = item?.id?.startsWith('TC-ALL-DASHBOARD-') && allDashboardSteps.get(instruction);
    if (allDashboardStep) return allDashboardStep;
    const mainMapStep = item?.id?.startsWith('TC-MAP-') && mainMapSteps.get(instruction);
    if (mainMapStep) return mainMapStep;
    const mainMapPass4Entry = item?.id?.startsWith('TC-MAP-') &&
      (instruction !== 'Expand Bookmarks' || ['TC-MAP-599', 'TC-MAP-600', 'TC-MAP-601', 'TC-MAP-602', 'TC-MAP-603'].includes(item.id)) && mainMapPass4Steps.get(instruction);
    if (mainMapPass4Entry) return { path: mainMapPass4Entry[0], visibleOnly: true, targets: [{ selector: mainMapPass4Entry[1] }] };
    if (item?.id === 'TC-MAP-937' && instruction === 'Open Playback') return {
      path: '/aware/map', visibleOnly: true, targets: [{ selector: '[data-testid="map-leaflet-playback-mode-button"]' }]
    };
    const mainMapPass3Step = item?.id?.startsWith('TC-MAP-') && mainMapPass3Steps.get(instruction);
    if (mainMapPass3Step) return mainMapPass3Step;
    const mainMapFs2Step = ['TC-MAP-298', 'TC-MAP-530', 'TC-MAP-531', 'TC-MAP-532', 'TC-MAP-533', 'TC-MAP-534', 'TC-MAP-535', 'TC-MAP-536', 'TC-MAP-537', 'TC-MAP-599', 'TC-MAP-600', 'TC-MAP-601', 'TC-MAP-602', 'TC-MAP-603'].includes(item?.id) && mainMapFs2Steps.get(instruction);
    if (mainMapFs2Step) return mainMapFs2Step;
    const homePageStep = item?.id?.startsWith('TC-HP-') && homePageSteps.get(instruction);
    if (homePageStep) return homePageStep;
    const homePageDeepStep = item?.id?.startsWith('TC-HP-') && homePageDeepSteps.get(instruction);
    if (homePageDeepStep) return homePageDeepStep;
    if (item?.id === 'TC-UD-086' && instruction === 'Navigate to Manage > Live Links.') return {
      visibleOnly: true, targets: [{ selector: '[data-testid="sidebar-item-link-_aware_manage_live-links"]', within: awarePath, outside: /^\/aware\/manage\/live-links\/?$/ }]
    };
    const userDetailStep = item?.id?.startsWith('TC-UD-') && userDetailSteps.get(instruction);
    if (userDetailStep) return userDetailStep;
    const mediaStep = item?.id?.startsWith('TC-MEDIA-') && mediaSteps.get(instruction);
    if (mediaStep) return mediaStep;
    const mediaPass4FsStep = item?.id?.startsWith('TC-MEDIA-') && mediaPass4FsSteps.get(instruction);
    if (mediaPass4FsStep) return mediaPass4FsStep;
    const pushToTalkStep = item?.id?.startsWith('PTT-AUTO-') && pushToTalkSteps.get(instruction);
    if (pushToTalkStep) return pushToTalkStep;
    const shellStep = item?.id?.startsWith('SHELL-UI-AUTO-') && shellSteps.get(instruction);
    if (shellStep) return shellStep;
    const shellPass3Step = item?.id?.startsWith('SHELL-UI-AUTO-') && (shellPass3Steps.get(instruction) ??
      (item.id === 'SHELL-UI-AUTO-028' && instruction === 'Open quick actions' ? shellPass3UsersQuickActions : undefined));
    if (shellPass3Step) return shellPass3Step;
    const routeEnhancementsStep = item?.id?.startsWith('ROUTE-ENH-AUTO-') && routeEnhancementsSteps.get(instruction);
    if (routeEnhancementsStep) return routeEnhancementsStep;
    const mapCesiumBookmarksStep = item?.id?.startsWith('MAP-AUTO-') && mapCesiumBookmarksSteps.get(instruction);
    if (mapCesiumBookmarksStep) return mapCesiumBookmarksStep;
    const archiveDeviceLogStep = item?.id?.startsWith('ARCHIVE-DEVICE-LOG-AUTO-') && archiveDeviceLogSteps.get(instruction);
    if (archiveDeviceLogStep) return archiveDeviceLogStep;
    const portalGlobalSettingsStep = item?.id?.startsWith('PORTAL-AUTO-') && portalGlobalSettingsSteps.get(instruction);
    if (portalGlobalSettingsStep) return portalGlobalSettingsStep;
    const operationalLogStep = item?.id?.startsWith('OPERATIONAL-LOG-AUTO-') && operationalLogSteps.get(instruction);
    if (operationalLogStep) return operationalLogStep;
    if (item?.id === case002 && index === 4 && instruction === inspectTemplates.text) return inspectTemplates;
    const ruleStep = ruleSteps.get(instruction);
    if (ruleStep) return ruleStep;
    if (item?.id === devicesCase && index === 2 && instruction === devicesStep.instruction) return configuredStep(devicesStep);
    if (isPilot(item?.id)) {
      if ((item.id === case001 && index > 3) || (item.id === case002 && index > 4)) return;
      let step = steps[index];
      if (item.id === case001 && index === 3) step = readTriggers;
      if (step && instruction === step.text) return step;
      return;
    }
    const manageDevicesPass3Step = item?.id?.startsWith('MANAGE-DEVICES-AUTO-') && manageDevicesPass3Steps.get(instruction);
    if (manageDevicesPass3Step) return manageDevicesPass3Step;
    const shared = item?.id?.startsWith('MANAGE-DEVICES-AUTO-') && sharedDeviceSteps.get(instruction);
    if (shared) {
      const [path, kind, value] = shared;
      return configuredStep({ instruction, path, target: { kind, value } });
    }
    const encryptionKeyStep = item?.id?.startsWith('TC-ENCKEY-') && encryptionKeySteps.get(instruction);
    if (encryptionKeyStep) return encryptionKeyStep;
    const alertCenterPass2Step = item?.id?.startsWith('ALERT-CENTER-AUTO-') && alertCenterPass2Steps.get(instruction);
    if (alertCenterPass2Step) return alertCenterPass2Step;
    const encryptionKeyPass3Step = item?.id?.startsWith('TC-ENCKEY-') && encryptionKeyPass3Steps.get(instruction);
    if (encryptionKeyPass3Step) return encryptionKeyPass3Step;
    const workspaceStep = item?.id?.startsWith('WORKSPACE-SETTINGS-AUTO-') && workspaceSettingsSteps.get(instruction);
    if (workspaceStep) return workspaceStep;
    const navStep = navSteps.get(instruction);
    if (navStep) return navStep;
    const navPass2Step = item?.id?.startsWith('IMPROVED-NAV-AUTO-') && navPass2Steps.get(instruction);
    if (navPass2Step) return navPass2Step;
    const reportsAnalyticsPass5Step = item?.id?.startsWith('REPORTS-ANALYTICS-AUTO-') && reportsAnalyticsPass5Steps.get(instruction);
    if (reportsAnalyticsPass5Step) return reportsAnalyticsPass5Step;
    const reportsAnalyticsStep = item?.id?.startsWith('REPORTS-ANALYTICS-AUTO-') && reportsAnalyticsSteps.get(instruction);
    if (reportsAnalyticsStep) return reportsAnalyticsStep;
    if (['REPORTS-ANALYTICS-AUTO-014', 'REPORTS-ANALYTICS-AUTO-015'].includes(item?.id) && instruction === 'Open the Split View tab') {
      return { path: '/aware/reports-and-analytics/history-in-report', visibleOnly: true,
        targets: [{ selector: 'button[role="radio"]:has(span[transloco="collects.txtSplit"])' }] };
    }
    if (item?.id === 'REPORTS-ANALYTICS-AUTO-028' && instruction === 'Open History map') {
      return { path: '/aware/reports-and-analytics/history-in-report', visibleOnly: true,
        targets: [{ selector: 'button[role="radio"]:has(span[transloco="collects.txtMap"])' }] };
    }
    const subsiteGridStep = item?.id?.startsWith('SUBSITE-AUTO-') && subsiteGridSteps.get(instruction);
    if (subsiteGridStep) return subsiteGridStep;
    const alsetStep = item?.id?.startsWith('TC-ALSET-') && alsetSteps.get(instruction);
    if (alsetStep) return alsetStep;
    const alsetPass3sStep = item?.id?.startsWith('TC-ALSET-') && alsetPass3sSteps.get(instruction);
    if (alsetPass3sStep) return alsetPass3sStep;
    const alsetPass1Step = (item?.id === 'TC-ALSET-025' || item?.id === 'TC-ALSET-082') && alsetPass1Steps.get(instruction);
    if (alsetPass1Step) return alsetPass1Step;
    const teamDetailsBiFsStep = item?.id?.startsWith('TEAM-DETAILS-AUTO-') && teamDetailsBiFsSteps.get(instruction);
    if (teamDetailsBiFsStep) return teamDetailsBiFsStep;
    const teamDetailsStep = item?.id?.startsWith('TEAM-DETAILS-AUTO-') && teamDetailsSteps.get(instruction);
    if (teamDetailsStep) return teamDetailsStep;
    if (item?.id === 'TEAM-DETAILS-AUTO-176' && instruction === 'Open App Name.') return teamWatchAppName;
    const teamPass2Step = item?.id?.startsWith('TEAM-DETAILS-AUTO-') && teamPass2Steps.get(instruction);
    if (teamPass2Step && !(instruction === 'Select Innova PR500/510.' && index !== 5)) return teamPass2Step;
    const teamDeepStep = item?.id?.startsWith('TEAM-DETAILS-AUTO-') && teamDeepSteps.get(instruction);
    if (teamDeepStep) return teamDeepStep;
    const teamPass3Step = item?.id?.startsWith('TEAM-DETAILS-AUTO-') && teamPass3Steps.get(instruction);
    if (teamPass3Step) return teamPass3Step;
    const teamPopulatedCases = {
      'Open the Unshare dialog.': ['583', '584', '585'], 'Open Unshare.': ['586', '587'],
      'Open the Delivery Method dropdown.': ['601'], 'Open Maintain Connection.': ['634', '635'],
      'Open Encryption.': ['636', '637', '638']
    };
    const teamPopulatedStep = teamPopulatedCases[instruction]?.some(id => item?.id === 'TEAM-DETAILS-AUTO-' + id) && teamPopulatedSteps.get(instruction);
    if (teamPopulatedStep) return teamPopulatedStep;
    const teamPass4Step = item?.id?.startsWith('TEAM-DETAILS-AUTO-') && teamPass4Steps.get(instruction);
    if (teamPass4Step) return teamPass4Step;
    const siteDetailsStep = item?.id?.startsWith('SITE-DETAILS-AUTO-') && siteDetailsSteps.get(instruction);
    if (siteDetailsStep) return siteDetailsStep;
    const siteDetailsPass3Step = item?.id?.startsWith('SITE-DETAILS-AUTO-') &&
      !(item.id === 'SITE-DETAILS-AUTO-085' && instruction === 'Open New Camera.') &&
      !(item.id === 'SITE-DETAILS-AUTO-545' && instruction === 'Open Role.') && siteDetailsPass3Steps.get(instruction);
    if (siteDetailsPass3Step) return siteDetailsPass3Step;
    const siteDetailsPopulatedStep = item?.id?.startsWith('SITE-DETAILS-AUTO-') && siteDetailsPopulatedSteps.get(instruction);
    if (siteDetailsPopulatedStep) return siteDetailsPopulatedStep;
    const subsiteDetailsStep = item?.id?.startsWith('SUBSITE-DETAILS-AUTO-') && subsiteDetailsSteps.get(instruction);
    if (subsiteDetailsStep) return subsiteDetailsStep;
    const subsiteDetailsPass3Step = item?.id?.startsWith('SUBSITE-DETAILS-AUTO-') && subsiteDetailsPass3Steps.get(instruction);
    if (subsiteDetailsPass3Step) return subsiteDetailsPass3Step;
    const subsiteDetailsP2Step = item?.id?.startsWith('SUBSITE-DETAILS-AUTO-') && subsiteDetailsP2Steps.get(instruction);
    if (subsiteDetailsP2Step) return subsiteDetailsP2Step;
    const subsiteDetailsPass4FsStep = item?.id?.startsWith('SUBSITE-DETAILS-AUTO-') && subsiteDetailsPass4FsSteps.get(instruction);
    if (subsiteDetailsPass4FsStep) return subsiteDetailsPass4FsStep;
    const teamGridStep = item?.id?.startsWith('TEAM-AUTO-') && teamGridSteps.get(instruction);
    if (teamGridStep) return teamGridStep;
    const allDashboardPass1Step = item?.id?.startsWith('TC-ALL-DASHBOARD-') && allDashboardPass1Steps.get(instruction);
    if (allDashboardPass1Step) return allDashboardPass1Step;
    const allDashboardNiPass2Step = item?.id?.startsWith('TC-ALL-DASHBOARD-') && allDashboardNiPass2Steps.get(instruction);
    if (allDashboardNiPass2Step) return allDashboardNiPass2Step;
    const allDashboardFsStep = item?.id?.startsWith('TC-ALL-DASHBOARD-') && allDashboardFsSteps.get(instruction);
    if (allDashboardFsStep) return allDashboardFsStep;
    const sitesStep = sitesSteps.get(instruction);
    if (sitesStep) return sitesStep;
    const sitesPass2cStep = item?.id?.startsWith('SITE-AUTO-') && sitesPass2cSteps.get(instruction);
    if (sitesPass2cStep) return sitesPass2cStep;
    const sitesGridPass3Step = item?.id?.startsWith('SITE-AUTO-') && sitesGridPass3Steps.get(instruction);
    if (sitesGridPass3Step) return sitesGridPass3Step;
    const sitesGridPass3FsStep = item?.id?.startsWith('SITE-AUTO-') && sitesGridPass3FsSteps.get(instruction);
    if (sitesGridPass3FsStep) return sitesGridPass3FsStep;
    const exportProjectDataStep = item?.id?.startsWith('EXPORT-PROJECT-DATA-AUTO-') &&
      (instruction !== 'Open Device Filters' || item.id === 'EXPORT-PROJECT-DATA-AUTO-015') && exportProjectDataSteps.get(instruction);
    if (exportProjectDataStep) return exportProjectDataStep;
    const exportProjectDataFsStep = item?.id === 'EXPORT-PROJECT-DATA-AUTO-020' && index === 4 &&
      exportProjectDataFsSteps.get(instruction);
    if (exportProjectDataFsStep) return exportProjectDataFsStep;
    const broadcastStep = item?.id?.startsWith('BROADCAST-EVENTS-AUTO-') &&
      (instruction !== 'Open New Broadcast Event' || item.id === 'BROADCAST-EVENTS-AUTO-006') && broadcastSteps.get(instruction);
    if (broadcastStep) return broadcastStep;
    // Pass 4: list-row actions only when a single row control is present.
    if (['BROADCAST-EVENTS-AUTO-046', 'BROADCAST-EVENTS-AUTO-512', 'BROADCAST-EVENTS-AUTO-513', 'BROADCAST-EVENTS-AUTO-514'].includes(item?.id) && instruction === 'Open Quick Actions') return {
      path: '/aware/alerts-center/broadcast-events/list', visibleOnly: true,
      targets: [{ selector: '[data-testid="broadcast-events-row-actions-button"]', requireUnique: true }]
    };
    if (item?.id === 'BROADCAST-EVENTS-AUTO-319' && instruction === 'Open More Actions') return {
      path: '/aware/alerts-center/broadcast-events/:id/history', visibleOnly: true,
      targets: [{ selector: 'button[aria-label="More Actions"]', requireUnique: true }]
    };
    const broadcastPass3Step = item?.id?.startsWith('BROADCAST-EVENTS-AUTO-') && broadcastPass3Steps.get(instruction);
    if (broadcastPass3Step) return broadcastPass3Step;
    const broadcastFsStep = item?.id?.startsWith('BROADCAST-EVENTS-AUTO-') &&
      !['BROADCAST-EVENTS-AUTO-005', 'BROADCAST-EVENTS-AUTO-041', 'BROADCAST-EVENTS-AUTO-113'].includes(item.id) && broadcastFsSteps.get(instruction);
    if (broadcastFsStep) return broadcastFsStep;
    const broadcastSettingsStep = item?.id?.startsWith('BROADCAST-SETTINGS-AUTO-') &&
      !(item.id === 'BROADCAST-SETTINGS-AUTO-172' && instruction === 'Open Filter') && broadcastSettingsSteps.get(instruction);
    if (broadcastSettingsStep) return broadcastSettingsStep;
    const broadcastSettingsPass2Step = item?.id?.startsWith('BROADCAST-SETTINGS-AUTO-') && broadcastSettingsPass2Steps.get(instruction);
    if (broadcastSettingsPass2Step) return broadcastSettingsPass2Step;
    const projectWorkbookStep = item?.id?.startsWith('PROJECTS-TABS-AUTO-') && projectWorkbookSteps.get(instruction);
    if (projectWorkbookStep) return projectWorkbookStep;
    const projectsPass2cStep = item?.id?.startsWith('PROJECTS-TABS-AUTO-') && projectsPass2cSteps.get(instruction);
    if (projectsPass2cStep) return projectsPass2cStep;
    const projectsPass4FsStep = item?.id?.startsWith('PROJECTS-TABS-AUTO-') && projectsPass4FsSteps.get(instruction);
    if (projectsPass4FsStep) return projectsPass4FsStep;
    if (item?.id === 'INTERACTIVE-DASHBOARDS-AUTO-097' && instruction === 'Open a Saved View') return {
      path: '/aware/projects/project/:id/dashboards/dashboard/:id/interactive-dashboard', visibleOnly: true,
      targets: [{ selector: '[data-testid^="interactive-dashboard-saved-view-option-"]', exactName: 'Default' }]
    };
    const interactiveDashboardStep = item?.id?.startsWith('INTERACTIVE-DASHBOARDS-AUTO-') && interactiveDashboardSteps.get(instruction);
    if (interactiveDashboardStep) return interactiveDashboardStep;
    const interactiveDashboardPass5Step = item?.id?.startsWith('INTERACTIVE-DASHBOARDS-AUTO-') && interactiveDashboardPass5Steps.get(instruction);
    if (interactiveDashboardPass5Step) return interactiveDashboardPass5Step;
    const vuInteractive2Ah4Step = vuInteractive2Ah4Cases[instruction] === item?.id &&
      (instruction !== 'Go to Layout' || index === 3) && vuInteractive2Ah4Steps.get(instruction);
    if (vuInteractive2Ah4Step) return vuInteractive2Ah4Step;
    const interactiveDashboardWorkbookStep = item?.id?.startsWith('TC-INTERACTIVE-DASHBOARD-') && interactiveDashboardWorkbookSteps.get(instruction);
    if (interactiveDashboardWorkbookStep) return interactiveDashboardWorkbookStep;
    const interactiveDashboardPass3Step = item?.id?.startsWith('TC-INTERACTIVE-DASHBOARD-') && interactiveDashboardPass3Steps.get(instruction);
    if (interactiveDashboardPass3Step) return interactiveDashboardPass3Step;
    const mapAnnotatePenStep = item?.id?.startsWith('PEN-ANNOTATE-AUTO-') && mapAnnotatePenSteps.get(instruction);
    if (mapAnnotatePenStep) return mapAnnotatePenStep;
    const auditBroadcastStep = item?.id?.startsWith('AUDIT-BROADCAST-AUTO-') && auditBroadcastSteps.get(instruction);
    if (auditBroadcastStep) return auditBroadcastStep;
    const auditLogsViewPageStep = item?.id?.startsWith('AUDIT-VIEW-PAGE-AUTO-') && auditLogsViewPageSteps.get(instruction);
    if (auditLogsViewPageStep) return auditLogsViewPageStep;
    const btplStep = item?.id?.startsWith('TC-BTPL-') && btplSteps.get(instruction);
    if (btplStep) return btplStep;
    const btplPass3bStep = item?.id?.startsWith('TC-BTPL-') && btplPass3bSteps.get(instruction);
    if (btplPass3bStep) return btplPass3bStep;
    const broadcastEventsR50Step = item?.id?.startsWith('TC-BROADCAST-EVENTS-') && broadcastEventsR50Steps.get(instruction);
    if (broadcastEventsR50Step) return broadcastEventsR50Step;
    const broadcastEventsR50Pass3rStep = item?.id?.startsWith('TC-BROADCAST-EVENTS-') && broadcastEventsR50Pass3rSteps.get(instruction);
    if (broadcastEventsR50Pass3rStep) return broadcastEventsR50Pass3rStep;
    const label = inferredTarget(instruction);
    if (label) return { visibleOnly: true, targets: [{ selector: controls, exactName: label, ignoreCase: true }] };
  }

  function dialogSurface(doc) {
    const dialogs = [...doc.querySelectorAll(dialogContainers)].filter(node =>
      node.getClientRects().length && node.getAttribute('aria-hidden') !== 'true');
    const dialog = dialogs.at(-1);
    if (!dialog || normalize(dialog.querySelector('h1, h2, [role="heading"]')?.textContent) !== 'New Rule') return;
    return dialog.querySelector('.mat-mdc-dialog-surface') ?? dialog;
  }

  function names(doc, node) {
    const referenced = node.getAttribute('aria-labelledby')?.split(/\s+/).map(id => doc.getElementById(id)?.textContent).join(' ');
    const formLabel = node.closest('mat-form-field')?.querySelector('mat-label, label')?.textContent;
    const nativeLabel = node.labels && Array.from(node.labels, label => label.textContent).join(' ');
    return [node.getAttribute('aria-label'), referenced, nativeLabel, formLabel, node.innerText].map(normalize).filter(Boolean);
  }

  function targetPosition(doc, node, width, height) {
    if (node.closest('[hidden], [inert], [aria-hidden="true"], [aria-disabled="true"], [disabled]') ||
        node.matches(':disabled, .mat-mdc-radio-disabled, .mat-mdc-select-disabled') ||
        node.querySelector('input[type="radio"]:disabled') ||
        !node.checkVisibility({ opacityProperty: true, visibilityProperty: true })) return;
    const bounds = node.getBoundingClientRect();
    if (bounds.right <= bounds.left || bounds.bottom <= bounds.top) return;
    let left = Math.max(0, bounds.left);
    let top = Math.max(0, bounds.top);
    let right = Math.min(width, bounds.right);
    let bottom = Math.min(height, bounds.bottom);
    for (let parent = node.parentElement; parent; parent = parent.parentElement) {
      const style = doc.defaultView.getComputedStyle(parent);
      const clips = /^(auto|scroll|hidden|clip)$/;
      if (!clips.test(style.overflowX) && !clips.test(style.overflowY)) continue;
      const area = parent.getBoundingClientRect();
      if (clips.test(style.overflowX)) {
        left = Math.max(left, area.left);
        right = Math.min(right, area.right);
      }
      if (clips.test(style.overflowY)) {
        top = Math.max(top, area.top);
        bottom = Math.min(bottom, area.bottom);
      }
    }
    if (right <= left || bottom <= top) return { scrollTo: node };
    const hit = doc.elementFromPoint((left + right) / 2, (top + bottom) / 2);
    if (!node.contains(hit)) return;
    return { left, top, right, bottom, popover: node.closest(':popover-open') };
  }

  function resolve(doc, step, dialog, pathname, width, height, forClick = false) {
    if (!step) return;
    const candidates = forClick ? new Set() : null;
    if (step.path) {
      const pattern = step.path.split('/');
      const actual = cleanPath(pathname).split('/');
      if (pattern.length !== actual.length || !pattern.every((part, index) =>
        part === ':id' ? /^\d+$/.test(actual[index]) : part === actual[index])) return;
    }
    for (const target of step.targets) {
      if (target.project && (!projectPath.test(pathname) || dialog)) continue;
      if (target.projectList && (!projectListPath.test(pathname) || dialog)) continue;
      if (target.outsideProject && (projectPath.test(pathname) || projectListPath.test(pathname) || dialog)) continue;
      if (target.within && !target.within.test(cleanPath(pathname))) continue;
      if (target.outside && target.outside.test(cleanPath(pathname))) continue;
      const scope = target.dialog ? dialog : doc;
      if (!scope) continue;
      if (target.tab) {
        const selected = scope.querySelector('[role="tab"][aria-selected="true"]');
        const activeTab = normalize(selected?.querySelector('.mat-step-label')?.textContent ?? selected?.textContent);
        if (typeof target.tab === 'string' ? activeTab !== target.tab : !target.tab.test(activeTab ?? '')) continue;
      }
      const nodes = target.selector.startsWith('//')
        ? (() => { const result = doc.evaluate(target.selector, scope, null, 7, null); return Array.from({ length: result.snapshotLength }, (_, index) => result.snapshotItem(index)); })()
        : [...scope.querySelectorAll(target.selector)];
      const matches = nodes.filter(node =>
        (!target.collapsed || node.getAttribute('aria-expanded') !== 'true') &&
        (!target.unchecked || (node.getAttribute('aria-checked') !== 'true' && !node.querySelector('input[type="radio"]:checked'))) &&
        (!target.empty || !node.value?.trim()) &&
        (!target.name || names(doc, node).some(name => target.name.test(name))) &&
        (!target.exactName || names(doc, node).some(name => target.ignoreCase
          ? name.toLowerCase() === target.exactName.toLowerCase() : name === target.exactName)));
      if (target.requireUnique && matches.length !== 1) continue;
      if (candidates) {
        const selected = target.rowIndex === undefined ? matches : [matches[target.rowIndex]].filter(Boolean);
        for (const match of selected) {
          const node = match.matches('mat-expansion-panel') ? match.querySelector('mat-expansion-panel-header') : match;
          if (!node || node.matches('textarea, [contenteditable], input:not([type="button"], [type="submit"], [type="reset"], [type="checkbox"], [type="radio"])')) continue;
          const position = targetPosition(doc, node, width, height);
          if (position && !position.scrollTo) candidates.add(node);
        }
        continue;
      }
      if (target.rowIndex !== undefined) {
        const location = matches[target.rowIndex] && targetPosition(doc, matches[target.rowIndex], width, height);
        if (location && (!step.visibleOnly || !location.scrollTo)) return location;
        continue;
      }
      const locations = matches.map(node => targetPosition(doc, node, width, height))
        .filter(location => location && (!step.visibleOnly || !location.scrollTo));
      if (locations.length) return locations.length === 1 || target.firstVisible ? locations[0] : undefined;
    }
    if (candidates?.size === 1) return candidates.values().next().value;
  }

  function stepAfterClick(doc, item, index, clickPath, dialog, pathname, width, height) {
    const matchesClick = stepIndex => {
      const instruction = normalize(item.steps[stepIndex]);
      const entry = item.guidance?.[stepIndex];
      const configured = entry && instruction === normalize(entry.instruction) && configuredStep(entry);
      // An explicit mapping can identify the click that completes a bundled step.
      const action = instruction?.replace(/"[^"]+"|“[^”]+”|\x60[^\x60]+\x60/g, 'label');
      if (!configured && (!/^(?:click|tap|open|expand|collapse|select|choose|bấm|nhấn|mở|chọn)\s/i.test(action ?? '') ||
          /[>;]|[.!?]\s|\b(?:and|then|or|twice|after|before|until|if|verify|confirm|ensure|type|enter|once|check)\b|(?:^|\s)(?:và|rồi|hoặc)(?:\s|$)/i.test(action))) return false;

      let step = configured || forStep(item, stepIndex);
      if (!step && /^(?:click|tap|bấm|nhấn)\s/i.test(action ?? '')) {
        const label = inferredTarget(instruction.replace(/\s+in (?:the )?(?:application |left |main )?navigation(?=[.!]?$)/i, ''));
        if (label) step = { targets: [{ selector: controls, exactName: label, ignoreCase: true }] };
      }
      const target = resolve(doc, step, dialog, pathname, width, height, true);
      return Boolean(target && clickPath.includes(target));
    };

    if (index >= item.steps.length) return;
    if (matchesClick(index)) return Math.min(index + 1, item.steps.length - 1);
    let match;
    for (let later = index + 1; later < item.steps.length; later++) {
      if (!matchesClick(later)) continue;
      if (match !== undefined) return;
      match = later;
    }
    return match;
  }

  function cameraProgress(doc, item, index, pathname, width, height) {
    if (item?.id !== 'MANAGE-DEVICES-AUTO-035' || index > 2 || cleanPath(pathname) !== devicesPath ||
        normalize(item.steps[0]) !== 'Sign in as Workspace Admin Test' || normalize(item.steps[1]) !== 'Open Manage > Devices' ||
        normalize(item.steps[2]) !== 'Click New Device > Camera' || normalize(item.steps[3]) !== 'Choose RTMP Stream') return;
    const dialog = [...doc.querySelectorAll(dialogContainers)].find(node =>
      normalize(node.querySelector('h1, h2, [role="heading"]')?.textContent) === 'New Camera');
    const field = forStep(item, 3);
    if (dialog && resolve(doc, { ...field, targets: field.targets.map(target => ({ ...target, dialog: true })) },
      dialog, pathname, width, height)) return { advance: true };
    const menu = { path: devicesPath, visibleOnly: true, targets: [{ selector: '[role="menuitem"]', exactName: 'Camera' }] };
    const target = resolve(doc, menu, null, pathname, width, height) ??
      resolve(doc, forStep(item, 2), null, pathname, width, height);
    if (target) return { advance: index < 2, target };
  }

  globalThis.qaRunnerGuidedSteps = { isPilot, forStep, dialogSurface, resolve, readConfig, matchEntries, cameraProgress, stepAfterClick };
})();
