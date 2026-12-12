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


test('list quick actions need one control and the list route', () => {
 const {forStep,resolve}=loadGuidedSteps();
 for (const id of ['046','512','513','514']) {
  const step=forStep({id:'BROADCAST-EVENTS-AUTO-'+id,steps:['Open Quick Actions']},0), target=control('broadcast-events-row-actions-button');
  assert.ok(step); assert.equal(resolve(page([target]),step,null,'/aware/alerts-center/broadcast-events/list',500,500)?.left,10);
  assert.equal(resolve(page([]),step,null,'/aware/alerts-center/broadcast-events/list',500,500),undefined);
  assert.equal(resolve(page([target,control('broadcast-events-row-actions-button','',80)]),step,null,'/aware/alerts-center/broadcast-events/list',500,500),undefined);
  assert.equal(resolve(page([target]),step,null,'/aware/alerts-center/broadcast-events/987/history',500,500),undefined);
 }
});
test('history more actions is restricted to record history', () => {
 const {forStep,resolve}=loadGuidedSteps(), step=forStep({id:'BROADCAST-EVENTS-AUTO-319',steps:['Open More Actions']},0), target=control(null,'',10,{aria:'More Actions'});
 assert.ok(step); assert.equal(resolve(page([target]),step,null,'/aware/alerts-center/broadcast-events/987/history',500,500)?.left,10);
 assert.equal(resolve(page([]),step,null,'/aware/alerts-center/broadcast-events/987/history',500,500),undefined);
 assert.equal(resolve(page([target]),step,null,'/aware/alerts-center/broadcast-events/list',500,500),undefined);
});
test('ambiguous, compound and unprobed steps stay manual', () => {
 const {forStep}=loadGuidedSteps();
 for(const [id,text] of [['005','Open Alert Center > Broadcast Events'],['086','Open the date picker'],['041','Open its Quick Actions'],['027','Click Next until the Recipients step is displayed'],['002','Open the saved direct URL of the list']]) assert.equal(forStep({id:'BROADCAST-EVENTS-AUTO-'+id,steps:[text]},0),undefined,text);
});
