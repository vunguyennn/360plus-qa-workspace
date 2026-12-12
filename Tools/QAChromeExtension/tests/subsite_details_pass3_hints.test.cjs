const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const context = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
const { forStep, resolve } = context.qaRunnerGuidedSteps;

// A node answers the exact selector strings it is given; names come from innerText.
const control = (selector, text = '') => ({
  selector, innerText: text, getAttribute: () => null,
  closest: () => null, matches: () => false, querySelector: () => null,
  checkVisibility: () => true, getBoundingClientRect: () => ({ left: 10, top: 10, right: 50, bottom: 40 }),
  contains(hit) { return hit === this; }
});
const page = nodes => ({
  querySelectorAll: selector => nodes.filter(node => node.selector === selector),
  elementFromPoint: () => nodes[0], getElementById: () => null
});
const ID = 'SUBSITE-DETAILS-AUTO-900';
const step = text => forStep({ id: ID, steps: [text] }, 0);
const at = (text, nodes, path) => resolve(page(nodes), step(text), null, path, 500, 500);
const mapPath = '/aware/subsites/subsite/4242/map-elements';
const adPath = '/aware/subsites/subsite/4242/ad_groups';

const NEW_BTN = 'button[data-testid="manage-map-element-list-create-map-element-menu-button"]';
const IMPORT_BTN = 'button[data-testid="manage-map-element-list-menu-import-export-menu-button"]';
const CHOOSER = 'button[data-testid="menu-columns-open-button"]';

test('single Map Elements controls resolve on any subsite and not on other routes', () => {
  const cases = [
    ['Open New Map Element.', NEW_BTN],
    ['Open Filters.', 'button[data-testid="manage-map-element-list-filter-toggle-button"]'],
    ['Open the Filter panel.', 'button[data-testid="manage-map-element-list-filter-toggle-button"]'],
    ['Select the header checkbox.', 'th mat-checkbox'],
    ['Select Map Element Name.', '[data-testid="menu-columns-column-checkbox-areaName"]'],
    ['Select Tags.', '[data-testid="menu-columns-column-checkbox-tags"]']
  ];
  for (const [text, selector] of cases) {
    assert.ok(step(text), text);
    assert.equal(at(text, [control(selector)], mapPath)?.left, 10, text);
    assert.equal(at(text, [control(selector)], '/aware/subsites/subsite/7/map-elements')?.left, 10, text);
    assert.equal(at(text, [], mapPath), undefined, text + ' absent');
    assert.equal(at(text, [control(selector)], '/aware/subsites/subsite/4242/rules'), undefined, text + ' other tab');
    assert.equal(at(text, [control(selector)], '/aware/subsites/subsite/4242/map-elements/extra'), undefined, text);
  }
});

test('New Map Element menu items and Import KML fall back to the menu button when the menu is closed', () => {
  const items = {
    'Open New Map Element > Geofence.': ['[data-testid="manage-map-element-list-create-geofence-button"]', NEW_BTN],
    'Open New Map Element > Point of Interest.': ['[data-testid="manage-map-element-list-create-pointof-interest-button"]', NEW_BTN],
    'Open New Map Element > Route.': ['[data-testid="manage-map-element-list-create-route-button"]', NEW_BTN],
    'Open New Map Element > Overlay.': ['[data-testid="manage-map-element-list-create-overlay-button"]', NEW_BTN],
    'Open Import KML.': ['[data-testid="manage-map-element-list-import-kml-map-elements-button"]', IMPORT_BTN]
  };
  for (const [text, [item, button]] of Object.entries(items)) {
    assert.ok(step(text), text);
    assert.equal(at(text, [control(item), control(button)], mapPath)?.left, 10, text + ' menu open');
    assert.equal(at(text, [control(button)], mapPath)?.left, 10, text + ' menu closed');
    assert.equal(at(text, [], mapPath), undefined, text + ' absent');
    assert.equal(at(text, [control(item), control(button)], adPath), undefined, text + ' other route');
  }
});

test('column chooser steps resolve on Map Elements and AD Groups only', () => {
  for (const text of ['Open the column chooser.', 'Open the column chooser again.', 'Reopen the chooser.']) {
    assert.equal(at(text, [control(CHOOSER)], mapPath)?.left, 10, text);
    assert.equal(at(text, [control(CHOOSER)], adPath)?.left, 10, text);
    assert.equal(at(text, [], mapPath), undefined, text);
    assert.equal(at(text, [control(CHOOSER)], '/aware/subsites/subsite/4242/rules'), undefined, text);
    assert.equal(at(text, [control(CHOOSER)], '/aware/subsites/subsite/4242/devices'), undefined, text);
  }
  const all = '[data-testid="menu-columns-select-all-checkbox"]';
  assert.equal(at('Select Select All.', [control(all)], mapPath)?.left, 10);
  assert.equal(at('Select Select All.', [control(all)], adPath)?.left, 10);
  assert.equal(at('Select Select All.', [control(all)], '/aware/subsites/subsite/4242/rules'), undefined);
});

test('AD Groups plus button resolves on the AD Groups route only', () => {
  const text = 'Click the plus or Add AD Group button.';
  const add = control('button[data-testid="ad-groups-subsite-button-onadduser-2"]');
  assert.equal(at(text, [add], adPath)?.left, 10);
  assert.equal(at(text, [], adPath), undefined);
  assert.equal(at(text, [add], mapPath), undefined);
});

test('Subsites list navigation and row open', () => {
  const link = control('[data-testid="sidebar-item-link-_aware_manage_subsites"]', 'Subsites Plural');
  const drop = control('[data-testid="sidebar-item-dropdown-manage"]', 'Manage');
  assert.equal(at('Open Subsites.', [link], '/aware/home')?.left, 10);
  assert.equal(at('Open Subsites.', [], '/aware/home'), undefined);
  assert.equal(at('Open Subsites.', [link], '/aware/manage/subsites'), undefined);
  assert.equal(at('Open Spaces from the primary navigation.', [drop], '/aware/home')?.left, 10);
  assert.equal(at('Open Spaces from the primary navigation.', [], '/aware/home'), undefined);
  assert.equal(at('Open Spaces from the primary navigation.', [drop], '/aware/manage/subsites'), undefined);
  // Opening the fixture subsite row stays manual (pinned by subsite_details_hints.test.cjs).
  assert.equal(step('Open Subsite Test.'), undefined);
  assert.equal(step('Open the Subsite Test row.'), undefined);
});

test('Map Elements and AD Groups tab navigation stops on the destination', () => {
  for (const [text, name, route] of [
    ['Navigate to Subsite Test > Map Elements.', 'Map Elements', 'map-elements'],
    ['Navigate to Subsite Test > AD Groups.', 'AD Groups', 'ad_groups']
  ]) {
    const tab = control('[data-testid="subsite-detail-link-tab-link"]', name);
    assert.equal(at(text, [tab], '/aware/subsites/subsite/31337/overview')?.left, 10, text);
    assert.equal(at(text, [], '/aware/subsites/subsite/31337/overview'), undefined, text);
    assert.equal(at(text, [tab], '/aware/subsites/subsite/31337/' + route), undefined, text);
    assert.equal(at(text, [tab], '/aware/manage/subsites'), undefined, text);
  }
});

test('hints are scoped to this workbook and skipped steps stay without a pass-3 hint', () => {
  for (const text of ['Open New Map Element.', 'Open Import KML.']) {
    assert.equal(forStep({ id: 'TEAM-DETAILS-AUTO-001', steps: [text] }, 0)?.targets?.[0]?.selector?.includes('manage-map-element'), undefined, text);
  }
  for (const text of ['Go to page 2.', 'Select Smartphone Test.', 'Open Meet These Conditions.',
    'Navigate to Subsite Test > Map Elements and open New Overlay.', 'Open New Map Element > Geofence and draw a valid geometry.',
    'Select the Rules tab and read it.', 'Open Add AD Groups and type a name.']) {
    assert.equal(step(text), undefined, text);
  }
});
