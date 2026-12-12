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
    getAttribute: name => name === 'role' && testId === 'option' ? 'option' : name === 'data-testid' ? testId : name === 'aria-label' ? aria : name === 'aria-disabled' && disabled ? 'true' : null,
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
  if (part === '[role="option"]') return node.getAttribute('role') === 'option';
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


test('probed controls resolve when present in scope', () => {
 const {forStep,resolve}=loadGuidedSteps();
 const cases=[
 ['Navigate to Spaces from the main menu.','sidebar-item-link-_aware_manage_sites','','/aware/home','/aware/manage/sites'],
 ...[['Open the Devices tab.','devices'],['Navigate to the Devices tab.','devices'],['Open Subsites.','subsites']].map(([s,n])=>[s,'site-detail-link-tab-/aware/sites/site/98765/'+n,'','/aware/sites/site/98765/overview','/aware/sites/site/98765/'+n]),
 ...[['Select Camera.','Camera'],['Select Smartphone.','Smartphone'],['Select Smartwatch.','Smartwatch'],['Select Tracker.','Tracker / LBS']].map(([s,n])=>[s,'aware-device-list-on-add-device-button',n,'/aware/sites/site/98765/devices','/aware/sites/site/98765/overview']),
 ...[['Select Less Than.','Less than...'],['Select More Than.','More than...'],['Select Active.','Active'],['Select Inactive.','Inactive'],['Select Archived.','Archived'],['Select Deleted.','Deleted'],['Select Forwarded.','Forwarded'],['Select Shared.','Shared']].map(([s,n])=>[s,'option',n,'/aware/sites/site/98765/devices','/aware/sites/site/98765/overview']),
 ['Open Tracker Models.','custom-select-input-trigger','','/aware/sites/site/98765/devices','/aware/sites/site/98765/overview'],
 ['Open Reports.','aware-device-list-reports-menu-menu-button','','/aware/sites/site/98765/devices','/aware/sites/site/98765/overview']];
 for(const [s,id,name,route,other] of cases){const step=forStep({id:'SITE-DETAILS-AUTO-999',steps:[s]},0);assert.ok(step,s);const node=control(id,name,120);assert.equal(resolve(page([node]),step,null,route,500,500)?.left,120,s);assert.equal(resolve(page([]),step,null,route,500,500),undefined,s);assert.equal(resolve(page([node]),step,null,other,500,500),undefined,s)}
});
test('manual steps stay without a hint',()=>{const {forStep}=loadGuidedSteps();for(const s of ['Open the Site named Site Test.','Navigate to Spaces and open Site Test.','Click Cameras and then Trackers.','Open the menu and press Escape.','Select one row checkbox.','Open Quick Actions for the data-driven device.','Open the direct URL for Site Test.']) assert.equal(forStep({id:'SITE-DETAILS-AUTO-999',steps:[s]},0),undefined,s)});
