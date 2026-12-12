const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const {join} = require('node:path');
const {test} = require('node:test');
const vm = require('node:vm');
const ctx = vm.createContext({});
vm.runInContext(readFileSync(join(__dirname, '..', 'guided-steps.js'), 'utf8'), ctx);
const {forStep, resolve} = ctx.qaRunnerGuidedSteps;
const examples = [
 ['Navigate to Manage > Users.', '/aware/home', '/aware/manage/users'],
 ['Click "Profile" in Account dropdown.', '/aware/home', '/aware/users/user/987/overview'],
 ['Click "Preferences" in Account dropdown.', '/aware/home', '/aware/users/user/987/preferences'],
 ['Click "Users" in breadcrumb.', '/aware/users/user/987/overview', '/aware/manage/users', 'Users'],
 ['Click "Users" in Breadcrumb.', '/aware/users/user/987/security', '/aware/manage/users', 'Users'],
 ['Click top-right vertical ellipsis ("...").', '/aware/users/user/987/overview', '/aware/home'],
 ['Click "Close" button in Update Avatar modal.', '/aware/users/user/987/overview', '/aware/users/user/987/preferences'],
 ['Expand Preferences > Appearance.', '/aware/users/user/987/preferences', '/aware/users/user/987/overview'],
 ['Collapse "Appearance" accordion.', '/aware/users/user/987/preferences', '/aware/users/user/987/overview'],
 ['Click top-right "+" button (or center "+ Add Role(s) to User").', '/aware/users/user/987/security', '/aware/users/user/987/overview'],
 ['Open "Add Role(s) to User" modal.', '/aware/users/user/987/security', '/aware/users/user/987/overview'],
 ['Re-open "Add Role(s) to User" modal.', '/aware/users/user/987/security', '/aware/users/user/987/overview'],
 ['Open Show/Hide Columns menu (grid column icon).', '/aware/users/user/987/security', '/aware/users/user/987/overview'],
 ['Click Icon column header (between Checkbox and first data column).', '/aware/users/user/987/security', '/aware/users/user/987/overview']
];
function page(selector, label, present = true) {
 const node = {innerText: label || '', getAttribute: () => null, closest: () => null, matches: () => false, querySelector: () => null, checkVisibility: () => true, getBoundingClientRect: () => ({left: 20, top: 20, right: 60, bottom: 50}), contains: hit => hit === node};
 return {querySelectorAll: s => present && s === selector ? [node] : [], elementFromPoint: () => node, getElementById: () => null};
}
test('user detail controls resolve on their source route, but not when absent or on destination', () => {
 for (const [instruction, start, destination, label] of examples) {
  const hint = forStep({id: 'TC-UD-001', steps: [instruction]}, 0);
  assert.ok(hint, instruction);
  const selector = hint.targets[0].selector;
  assert.equal(resolve(page(selector, label), hint, null, start, 500, 500)?.left, 20, instruction);
  assert.equal(resolve(page(selector, label, false), hint, null, start, 500, 500), undefined, instruction);
  assert.equal(resolve(page(selector, label), hint, null, destination, 500, 500), undefined, instruction);
 }
});
test('unreachable, compound, checked-state and page-dependent steps stay manual', () => {
 for (const instruction of ['Navigate directly to U2 User Detail URL.', 'Click Account avatar > Profile and > Preferences.', 'Click "Cancel" on Profile.', 'Click header Select All (selects 1 direct role).', 'Navigate to Page 2 ("11 - 12 of 12").', 'Re-open -> click "Select All" -> click "OK".', 'Open Security tab with all 7 data columns visible.']) assert.equal(forStep({id: 'TC-UD-001', steps: [instruction]}, 0), undefined, instruction);
});
