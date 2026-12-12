const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');
const ctx = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), ctx);
const { forStep, resolve } = ctx.qaRunnerGuidedSteps;

function node(selector, text = '', options = {}) {
  const { disabled = false } = options;
  return {
    selector,
    innerText: text,
    getAttribute: name => name === 'aria-disabled' && disabled ? 'true' : null,
    closest: s => disabled && s.includes('aria-disabled') ? {} : null,
    matches: () => false,
    querySelector: () => null,
    checkVisibility: () => true,
    getBoundingClientRect: () => ({ left: 20, top: 20, right: 60, bottom: 50 }),
    contains(hit) { return hit === this; }
  };
}
function page(nodes) {
  return { querySelectorAll: s => nodes.filter(n => n.selector === s), elementFromPoint: () => nodes[0], getElementById: () => null };
}

const LOG = '/aware/devices/device/42/log';
const OVERVIEW = '/aware/devices/device/42/overview';
// [text, selector, node label, route where the hint applies, routes where it must stay silent]
const entries = [
  ['Click "Devices".', '[data-testid="sidebar-item-link-_aware_manage_devices"]', '', '/aware/home', ['/aware/manage/devices', '/login']],
  ['Click "Record Management".', 'a[data-testid="sidebar-item-link-_aware_reports-and-analytics_record-management"]', '', '/aware/home', ['/aware/reports-and-analytics/record-management', '/login']],
  ['Click the "Log" tab.', 'a[data-testid="device-overview-tab-link"]', 'Log', OVERVIEW, [LOG, '/aware/manage/devices']],
  ['Click the filter button.', 'button', '1 filter applied', LOG, [OVERVIEW, '/aware/manage/devices']],
  ['Click the calendar icon of the Date Range field.', 'button[aria-label="Open calendar"]', '', LOG, [OVERVIEW]],
  ['Click the Date Range calendar icon.', 'button[aria-label="Open calendar"]', '', LOG, [OVERVIEW]],
  ['Click the first-page button.', '[data-testid="paginator-first"]', '', LOG, [OVERVIEW]],
  ['Click the previous-page button of the paginator.', '[data-testid="paginator-prev"]', '', LOG, [OVERVIEW]],
  ['Click the previous-page button.', '[data-testid="paginator-prev"]', '', LOG, [OVERVIEW]],
  ['Click the next-page button of the paginator.', '[data-testid="paginator-next"]', '', LOG, [OVERVIEW]],
  ['Click the last-page button of the paginator.', '[data-testid="paginator-last"]', '', LOG, [OVERVIEW]],
  ['Click the last-page button.', '[data-testid="paginator-last"]', '', LOG, [OVERVIEW]]
];

test('deep-pass controls resolve only when present on their route', () => {
  for (const [text, selector, label, route, silent] of entries) {
    const step = forStep({ id: 'TC-DLA-001', steps: [text] }, 0);
    assert.ok(step, text);
    const target = node(selector, label);
    assert.equal(resolve(page([target]), step, null, route, 500, 500)?.left, 20, text);
    assert.equal(resolve(page([]), step, null, route, 500, 500), undefined, `${text} absent`);
    for (const wrong of silent) assert.equal(resolve(page([target]), step, null, wrong, 500, 500), undefined, `${text} on ${wrong}`);
  }
});

test('hints work on any record id and only for TC-DLA cases', () => {
  const step = forStep({ id: 'TC-DLA-001', steps: ['Click the next-page button of the paginator.'] }, 0);
  const target = node('[data-testid="paginator-next"]');
  for (const id of ['1', '99999', '125373']) assert.equal(resolve(page([target]), step, null, `/aware/devices/device/${id}/log`, 500, 500)?.left, 20);
  assert.equal(resolve(page([target]), step, null, '/aware/devices/device/abc/log', 500, 500), undefined);
  assert.equal(forStep({ id: 'TC-OTHER-001', steps: ['Click the next-page button of the paginator.'] }, 0)?.targets?.[0]?.selector?.includes('paginator-next') ?? false, false);
});

test('disabled paginator buttons and a wrong tab label give no arrow', () => {
  const prev = forStep({ id: 'TC-DLA-001', steps: ['Click the previous-page button.'] }, 0);
  assert.equal(resolve(page([node('[data-testid="paginator-prev"]', '', { disabled: true })]), prev, null, LOG, 500, 500), undefined);
  const tab = forStep({ id: 'TC-DLA-001', steps: ['Click the "Log" tab.'] }, 0);
  assert.equal(resolve(page([node('a[data-testid="device-overview-tab-link"]', 'Overview')]), tab, null, OVERVIEW, 500, 500), undefined);
  const filter = forStep({ id: 'TC-DLA-001', steps: ['Click the filter button.'] }, 0);
  assert.equal(resolve(page([node('button', 'Export')]), filter, null, LOG, 500, 500), undefined);
});

test('manual, compound, unreachable and judging steps keep no hint of their own', () => {
  const targetOf = text => forStep({ id: 'TC-DLA-001', steps: [text] }, 0)?.targets?.[0]?.selector;
  const specific = /data-testid|aria-label|device-logs|mat-select/;
  for (const text of [
    'Click the row action button (more_vert) on the first row.',
    'Click the Undo control on the toast before it closes.',
    'Click "Settings" in the application navigation.',
    'Click the "+" (Add) button.',
    'Click the header "Created".',
    'Click the header "Description".',
    'Click the device "00 Vu Web Plus Project 02/03/23 &_Vu Target 2_Vu Fixed Asset" in the Devices list.',
    'Click the device "Vu CP00 iPhone 16 Pro".',
    'Click "Reports" in the application navigation, then click "Logs".',
    'Click the calendar icon of the Date Range field, then click the day 2026/11/04 as start date and click it again as end date.',
    'Select 2026/11/16 as both start and end date.',
    'Click the Export icon, then click "Excel".',
    'Click "Clear" in the Status group.',
    'Type "boot" into "Search".',
    'Tick the checkbox of the first row.',
    'Hover over the checkbox of the first row.',
    'Open both files and find the first data row.'
  ]) assert.ok(!specific.test(targetOf(text) ?? ''), text);
});
