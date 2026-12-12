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


test('probed subsite controls resolve when visible on their route', () => {
 const {forStep,resolve}=loadGuidedSteps();
 for(const [instruction,id] of [
 ['Click Show/Hide Columns.','menu-columns-open-button'], ['Open Show/Hide Columns.','menu-columns-open-button'],
 ['Open the menu.','main-layout-quick-actions-button'], ['Open the New Subsite dialog.','subsite-list-button-new-subsite'],
 ['Open Quick Actions.','subsite-list-button-quick-actions'], ['Open Filter.','main-layout-filter-button'],
 ['Reopen the panel.','main-layout-filter-button'], ['Close the panel.','main-layout-filter-button'],
 ['Open the Site dropdown.','create-subsite-select-siteid'], ['Open Items per page.','paginator-page-size-trigger'],
 ['Navigate to first page.','paginator-first'], ['Navigate to last page.','paginator-last']]) {
  const step=forStep({id:'SUBSITE-AUTO-001',steps:[instruction]},0), node=control(id,'',40);
  assert.ok(step,instruction);
  assert.equal(resolve(page([node]),step,null,'/aware/manage/subsites',500,500)?.left,40,instruction);
  assert.equal(resolve(page([]),step,null,'/aware/manage/subsites',500,500),undefined,instruction);
  assert.equal(resolve(page([node]),step,null,'/aware/manage/sites',500,500),undefined,instruction);
  assert.equal(resolve(page([control(id,'',40,{visible:false})]),step,null,'/aware/manage/subsites',500,500),undefined,instruction);
 }
});
test('navigation link is hidden on destination and absent outside aware', () => {
 const {forStep,resolve}=loadGuidedSteps(), node=control('sidebar-item-link-_aware_manage_subsites','',80);
 for(const instruction of ['Navigate to Spaces > Subsites.','Return to Spaces > Subsites.','Return to the Subsite grid.']) {
  const step=forStep({id:'SUBSITE-AUTO-001',steps:[instruction]},0);
  assert.equal(resolve(page([node]),step,null,'/aware/home',500,500)?.left,80);
  assert.equal(resolve(page([]),step,null,'/aware/home',500,500),undefined);
  assert.equal(resolve(page([node]),step,null,'/aware/manage/subsites',500,500),undefined);
  assert.equal(resolve(page([node]),step,null,'/login',500,500),undefined);
 }
});
test('unreachable and manual instructions get no new hint', () => {
 const {forStep,resolve}=loadGuidedSteps();
 for(const instruction of ['Navigate to Workspace Settings > Labels.','Go to page 2.','Open the New Subsite dialog when required.','Enter Subsite Test in Name.','Navigate to page 2 and click Previous.','Inspect Save.'])
  assert.equal(forStep({id:'SUBSITE-AUTO-001',steps:[instruction]},0),undefined,instruction);
 const existing=forStep({id:'SUBSITE-AUTO-205',steps:['Return to page 1.']},0);
 assert.equal(resolve(page([control('paginator-first')]),existing,null,'/aware/manage/subsites',500,500),undefined);
});
