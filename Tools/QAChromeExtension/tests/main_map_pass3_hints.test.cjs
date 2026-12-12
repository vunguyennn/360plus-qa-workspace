const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

function loadGuidedSteps() {
  const context = vm.createContext({});
  vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), context);
  return context.qaRunnerGuidedSteps;
}

// Fake control matched by the exact selector string the hint is expected to use.
function control(sel, left = 10, { visible = true, top = 10 } = {}) {
  return {
    sel,
    innerText: '',
    getAttribute: () => null,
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

function page(nodes) {
  return {
    querySelectorAll: selector => nodes.filter(node => node.sel === selector),
    elementFromPoint(x, y) {
      return nodes.find(node => {
        const b = node.getBoundingClientRect();
        return x >= b.left && x <= b.right && y >= b.top && y <= b.bottom;
      }) ?? nodes[0];
    },
    getElementById: () => null
  };
}

const basemap = name => `mat-option[data-testid="map-toolbar-layers-map-source-option-${name}"]`;
const HINTS = [
  ['Open Chat From Map', 'div[data-testid="map-leaflet-chat-from-map-button"]'],
  ['Open Annotate', 'a[title="Annotate"].leaflet-custom-control'],
  ['Open Import KML Data', 'a.kmlupload-btn[title="Import KML"]'],
  ['Open Playback from the map toolbar', 'a[data-testid="map-leaflet-playback-mode-button"]'],
  ['Select Create Polygon Geofence', 'a[data-testid="map-draw-leaflet-draw-polygon-button"]'],
  ['Select Create Rectangular Geofence', 'a[data-testid="map-draw-leaflet-draw-rectangle-button"]'],
  ['Select Create Circular Geofence', 'a[data-testid="map-draw-leaflet-draw-circle-button"]'],
  ['Select Create Point of Interest', 'a[data-testid="map-draw-leaflet-draw-marker-button"]'],
  ['Select Zoom In', 'button[data-testid="map-zoom-in-button"]'],
  ['Select Zoom Out', 'button[data-testid="map-zoom-out-button"]'],
  ['Select User Location', 'button[data-testid="map-user-location-button"]'],
  ...['Esri Dark Gray', 'Esri Light Gray', 'Esri Navigation', 'Esri Navigation Night', 'Esri Satellite', 'Esri Satellite Hybrid',
    'Esri Streets', 'Google Roadmap', 'Google Satellite Hybrid', 'Google Terrain', 'OpenStreetMap Dark Gray',
    'OpenStreetMap Light Gray', 'OpenStreetMap Standard'].map(name => [`Select ${name}`, basemap(name)])
];

test('Main Map pass 3 single controls resolve on /aware/map only and hide when absent or hidden', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [text, sel] of HINTS) {
    const step = forStep({ id: 'TC-MAP-900', steps: [text] }, 0);
    assert.ok(step, `${text} should have a hint`);
    assert.equal(resolve(page([control(sel, 120, { top: 80 })]), step, null, '/aware/map', 500, 500)?.left, 120, `${text} resolves`);
    assert.equal(resolve(page([control(sel, 120, { top: 80 })]), step, null, '/aware/map/', 500, 500)?.left, 120, `${text} trailing slash`);
    assert.equal(resolve(page([]), step, null, '/aware/map', 500, 500), undefined, `${text} absent`);
    assert.equal(resolve(page([control(sel, 120, { visible: false })]), step, null, '/aware/map', 500, 500), undefined, `${text} hidden`);
    assert.equal(resolve(page([control(sel, 120, { top: 600 })]), step, null, '/aware/map', 500, 500), undefined, `${text} offscreen`);
    assert.equal(resolve(page([control(sel, 120)]), step, null, '/aware/home', 500, 500), undefined, `${text} wrong route`);
    assert.equal(resolve(page([control(sel, 120)]), step, null, '/aware/manage/sites', 500, 500), undefined, `${text} other route`);
    assert.equal(resolve(page([control(sel, 100), control(sel, 200)]), step, null, '/aware/map', 500, 500), undefined, `${text} ambiguous`);
    assert.equal(forStep({ id: 'SITE-AUTO-001', steps: [text] }, 0), undefined, `${text} scoped to TC-MAP cases`);
  }
});

test('Main Map pass 3 does not change existing Main Map hints', () => {
  const { forStep, resolve } = loadGuidedSteps();
  const listToggle = control('div[data-testid="map-list-view-toggle-button"]', 90);
  const step = forStep({ id: 'TC-MAP-900', steps: ['Open List View'] }, 0);
  assert.ok(step);
  assert.equal(resolve({ ...page([]), querySelectorAll: () => [listToggle], elementFromPoint: () => listToggle, getElementById: () => null },
    step, null, '/aware/map', 500, 500)?.left, 90);
  assert.ok(forStep({ id: 'TC-MAP-900', steps: ['Open Main Map'] }, 0));
  assert.ok(forStep({ id: 'TC-MAP-900', steps: ['Select Layers'] }, 0));
});

test('Main Map pass 3 manual steps (context menus, compound, state-dependent, judging, typing) stay without a hint', () => {
  const { forStep } = loadGuidedSteps();
  for (const text of [
    'Select Chat From Map',
    'Select Street View',
    'Select Playback Mode',
    'Open Playback',
    'Open Control Panel',
    'Close Control Panel',
    'Open Layers > Base Map',
    'Open Annotation Mode and the Stamp palette',
    'Open Import KML Data and select the fixture',
    'Select OpenStreetMap Street',
    'Click the + control on the map in single increments until the scale reaches 1 km',
    'Inspect the right map controls',
    'Observe its specific operation below. Exit any draft without saving.',
    'Draw a boundary covering both devices',
    'Navigate away',
    'Choose the QA file'
  ]) assert.equal(forStep({ id: 'TC-MAP-900', steps: [text] }, 0), undefined, `${text} stays manual`);
});
