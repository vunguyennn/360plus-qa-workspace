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


test('media hints resolve present controls only in scope', () => {
 const {forStep,resolve}=loadGuidedSteps();
 const cases=[["Click \"Settings\" in the application navigation.","[data-testid=\"sidebar-item-dropdown-_aware_workspace-settings\"]"],["Click \"General\" in the Settings menu.","[data-testid=\"sidebar-item-link-_aware_workspace-settings_general\"]"],["Click the \"Naming Convention\" panel header.","[data-testid=\"workspace-settings-general-naming-convention-panel\"] mat-expansion-panel-header"],["Click \"Customize\" in the Settings menu.","[data-testid=\"sidebar-item-link-_aware_workspace-settings_customize\"]"],["Click \"Reports\" in the application navigation.","[data-testid=\"sidebar-item-dropdown-reportsAnalytics\"]"],["Click \"Record Management\" under \"Audit Logs\".","[data-testid=\"sidebar-item-link-_aware_reports-and-analytics_record-management\"]"],["Click the \"Previous 30 Days\" date chip.","[data-testid=\"controls-collect-date-range-previous30-days-action\"]"],["Click \"Settings\" in the application navigation (if shown).","[data-testid=\"sidebar-item-dropdown-_aware_workspace-settings\"]"],["Click \"General\" in the Settings menu (if shown).","[data-testid=\"sidebar-item-link-_aware_workspace-settings_general\"]"]];
 for(const [text,selector] of cases) {
  const id=selector.match(/data-testid="([^"]+)"/)[1];
  const step=forStep({id:'TC-MEDIA-001',steps:[text]},0);
  const path=id.includes('naming-convention')?'/aware/workspace-settings/general':id.includes('previous30')?'/aware/reports-and-analytics/record-management':'/aware/manage/projects';
  const excluded=id.includes('workspace-settings_general')?'/aware/workspace-settings/general':id.includes('workspace-settings_customize')?'/aware/workspace-settings/customize':id.includes('record-management')?'/aware/reports-and-analytics/record-management':'/login';
  assert.ok(step,text); assert.equal(resolve(page([control(id)]),step,null,path,500,500)?.left,10,text);
  assert.equal(resolve(page([]),step,null,path,500,500),undefined,text);
  assert.equal(resolve(page([control(id,'',10,{visible:false})]),step,null,path,500,500),undefined,text);
  assert.equal(resolve(page([control(id)]),step,null,excluded,500,500),undefined,text);
  assert.equal(forStep({id:'UNRELATED',steps:[text]},0),undefined,text);
 }
});
test('manual media steps have no new hint',()=>{
 const {forStep}=loadGuidedSteps();
 for(const text of ['Open the prepared workspace in the browser.','Click the "Media Player" panel header, then click the "Naming Convention" panel header.','Click the "Ultra Low Latency" switch so it shows On.','Look at the newest row.']) assert.equal(forStep({id:'TC-MEDIA-001',steps:[text]},0),undefined,text);
});
