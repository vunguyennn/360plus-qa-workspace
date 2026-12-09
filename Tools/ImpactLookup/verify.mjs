import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadLookup, parseWorkItemId } from './lookup.mjs';

const workspace = resolve(process.env.IMPACT_WORKSPACE || fileURLToPath(new URL('../../', import.meta.url)));
const snapshot = process.env.IMPACT_ADO_SNAPSHOT || 'F:/360Plus_QA_Knowledge';
const lookup = loadLookup(workspace, snapshot);
const checks = [
  {id:161201, type:'Task', topic:'Note Submitted Rule', parent:161200, area:'Alert Center và Project Alerts', family:/^RULES-NOTE-SUBMITTED-AUTO-/},
  {id:163359, type:'Bug', topic:'Note Submitted Rule', area:'Project > Notes > Operational Log', family:/^(RULES-NOTE-SUBMITTED|OPERATIONAL-LOG)-AUTO-/},
  {id:164148, type:'Bug', topic:'Interactive Dashboards', area:'Dashboard editor và widgets', family:/^INTERACTIVE-DASHBOARDS-AUTO-/, scenario:/command.*control/i},
  {id:164054, type:'Bug', topic:'Export Project Data', area:'Export Template, Date Range và Time Zone', family:/^EXPORT-PROJECT-DATA-AUTO-/, scenario:/date range|time zone|utc/i},
  {id:164176, type:'Bug', topic:'Broadcast Events', area:'Broadcast Events > Create/Edit và Recipients', family:/^BROADCAST-(EVENTS|SETTINGS)-AUTO-/, scenario:/deactivat|inactive/i},
  {id:161534, type:'Bug', topic:'Naming Convention', area:'Manage > Devices và Move Device', exactGap:true}
];
const mapLines = readFileSync(resolve(workspace, 'knowledge/360Plus_Impacted_Areas_Map.md'), 'utf8').split(/\r?\n/);
const cacheLines = readFileSync(resolve(workspace, 'knowledge/Test_Cases/cache/cases.tsv'), 'utf8').split(/\r?\n/);
const results = [];
for (const check of checks) {
  const result = lookup(check.id);
  assert.equal(result.item.type, check.type);
  assert.equal(result.topic, check.topic);
  if (check.parent) assert.equal(result.parent.id, check.parent);
  assert.equal(result.areas[0].level, 'direct');
  assert.match(result.areas[0].source.url, new RegExp('/' + check.id + '$'));
  assert.ok(result.areas.some(item => item.name === check.area));
  if (check.exactGap) assert.equal(result.areas[0].cases.length, 0, 'No cached TC should be presented as a direct Fixed Asset ID Move match');
  else assert.ok(result.areas[0].cases.some(item => check.family.test(item.id)), 'Case family for ADO ' + check.id);
  if (check.scenario) assert.match(result.areas[0].cases[0].title, check.scenario);
  for (const area of result.areas) {
    if (area.source.line) assert.ok(mapLines[area.source.line - 1].trim(), 'Expected a map citation line');
    for (const item of area.cases) {
      assert.equal(cacheLines[item.source.line - 1].split('\t')[0], item.id, 'Case citation must resolve to its cache line');
    }
  }
  results.push({
    id:check.id, snapshotState:result.item.state, changed:result.item.changed, topic:check.topic, parent:result.parent?.id ?? null,
    areas:result.areas.length, cases:new Set(result.areas.flatMap(area => area.cases.map(item => item.id))).size,
    firstCase:result.areas[0].cases[0]?.id ?? null, sourceLine:result.areas.find(area => area.name === check.area).source.line
  });
}
assert.equal(lookup(161211).parent, null);
assert.match(lookup(161211).flags.join(' '), /chưa có liên kết cha/);
assert.equal(lookup(101658).topic, null);
assert.equal(lookup(101658).areas.length, 1);
assert.equal(lookup(160260).code, 'unsupported_type');
assert.equal(lookup(2147483647).code, 'unknown_id');
assert.equal(parseWorkItemId('Task #161201'), 161201);
assert.equal(parseWorkItemId('https://dev.azure.com/appvity/360%20Aware%20Web%20Project/_workitems/edit/161201'), 161201);
assert.equal(parseWorkItemId('https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/161201/'), 161201);
assert.equal(parseWorkItemId('https://dev.azure.com/wrong-org/_workitems/edit/161201'), null);
assert.equal(parseWorkItemId('PR 482'), null);
const overlap = lookup(163359);
assert.match(overlap.flags.join(' '), /does not trigger/);
assert.ok(overlap.areas.every(area => area.cases.every(item => !/does not trigger/i.test(item.title))));
console.log(JSON.stringify({results, acceptedIDs:checks.length, controlChecks:13}, null, 2));
