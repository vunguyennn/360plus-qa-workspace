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

const HINTS = [
  [
    "Collapse Control Panel",
    "[data-testid=\"map-toolbar-close-control-panel-button\"]",
    "/aware/map",
    "TC-MAP-273"
  ],
  [
    "Collapse List View",
    "[data-testid=\"map-list-view-btn-close\"]",
    "/aware/map",
    "TC-MAP-272"
  ],
  [
    "Expand Bookmarks",
    "[data-testid=\"map-bookmark-panel-toggle-button\"]",
    "/aware/map",
    "TC-MAP-599"
  ],
  [
    "Open the Bookmarks list",
    "[data-testid=\"map-bookmark-panel-toggle-button\"]",
    "/aware/map",
    "TC-MAP-064"
  ],
  [
    "Open Bookmarks",
    "[data-testid=\"map-bookmark-panel-toggle-button\"]",
    "/aware/map",
    "TC-MAP-902"
  ],
  [
    "Open View Options",
    "[data-testid=\"map-list-view-btn-view-options\"]",
    "/aware/map",
    "TC-MAP-122"
  ],
  [
    "Open Playback",
    "[data-testid=\"map-leaflet-playback-mode-button\"]",
    "/aware/map",
    "TC-MAP-937"
  ],
  [
    "Open Playback Settings",
    "button[aria-label=\"Playback Settings\"]",
    "/aware/playback-mode",
    "TC-MAP-943"
  ],
  [
    "Open scrubber timeframe selector",
    "button[aria-label=\"Select Timeframe\"]",
    "/aware/playback-mode",
    "TC-MAP-958"
  ],
  [
    "Click the date/time value inside From*",
    "input[aria-label=\"From\"]",
    "/aware/playback-mode",
    "TC-MAP-959"
  ],
  [
    "Click the date/time value inside To*",
    "input[aria-label=\"To\"]",
    "/aware/playback-mode",
    "TC-MAP-961"
  ]
];

test('pass 4 targets resolve only when present and on the source route', () => {
  const { forStep, resolve } = loadGuidedSteps();
  for (const [text, selector, path, id] of HINTS) {
    const step = forStep({ id, steps: [text] }, 0);
    assert.ok(step, text);
    assert.equal(resolve(page([control(selector, 120)]), step, null, path, 500, 500)?.left, 120, text);
    assert.equal(resolve(page([]), step, null, path, 500, 500), undefined, text);
    assert.equal(resolve(page([control(selector, 120, { visible: false })]), step, null, path, 500, 500), undefined, text);
    assert.equal(resolve(page([control(selector, 120)]), step, null, path === '/aware/map' ? '/aware/playback-mode' : '/aware/map', 500, 500), undefined, text);
  }
});

test('unreachable, compound, incorrect state, and judging steps remain manual', () => {
  const { forStep } = loadGuidedSteps();
  for (const [id, text] of [['TC-MAP-003', 'Open Control Panel'], ['TC-MAP-753', 'Open Control Panel > Filter'], ['TC-MAP-619', 'Open Filter'], ['TC-MAP-272', 'Inspect the map canvas'], ['TC-MAP-011', 'Open the first phone detail'], ['TC-MAP-900', 'Open Playback']]) {
    assert.equal(forStep({ id, steps: [text] }, 0), undefined, text);
  }
});
