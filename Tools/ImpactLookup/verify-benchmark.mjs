import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const baseline = readFileSync(new URL('./BENCHMARK_BASELINE_2026-12-09.md', import.meta.url), 'utf8');
const followup = readFileSync(new URL('./BENCHMARK_FOLLOWUP_BASELINE_2026-12-09.md', import.meta.url), 'utf8');
const ids = [...baseline.matchAll(/^\| (\d+) \/ /gm)].map(match => Number(match[1]));
const groups = [...baseline.matchAll(/\*\*([A-Z][1-9])\*\*/g)].map(match => match[1]);
const followupIds = [...followup.matchAll(/^\| (\d+) \/ /gm)].map(match => Number(match[1]));
const followupGroups = [...followup.matchAll(/\*\*([A-Z][1-9])\*\*/g)].map(match => match[1]);
assert.equal(ids.length, 10);
assert.equal(followupIds.length, 6);
assert.equal(new Set([...ids, ...followupIds]).size, 16);
assert.equal(groups.length, 51);
assert.equal(new Set(groups).size, 51);
assert.equal(followupGroups.length, 17);
assert.equal(new Set(followupGroups).size, 17);
const base = process.env.IMPACT_BASE || 'http://127.0.0.1:4318';
const results = new Map();
for (const id of [...ids, ...followupIds]) {
  const response = await fetch(new URL('/api/impact?id=' + id, base));
  assert.equal(response.status, 200, 'HTTP lookup for ' + id);
  const data = await response.json();
  assert.equal(data.data.engineRevision, 'scope-profiles-v3', 'Restart the pilot server to load the revised app.');
  assert.equal(data.item.id, id);
  assert.equal(data.matchedFrom, 'ticket-profile', 'Scope recognition for ' + id);
  assert.ok(data.areas.some(area => area.level === 'recorded' && area.source.line));
  results.set(id, {
    topic:data.topic,
    cases:[...new Set(data.areas.flatMap(area => area.cases.map(item => item.id)))],
    manualAreas:data.areas.filter(area => area.manualCheck).map(area => area.name),
    checks:data.areas.filter(area => area.manualCheck).map(area => area.manualCheck).join(' ')
  });
}
const casesFor = id => results.get(id).cases;
assert.ok(casesFor(161048).every(id => id.startsWith('AUDIT-BROADCAST-AUTO-')));
for (const suffix of ['002','006','007','008','010']) assert.ok(casesFor(161048).includes('AUDIT-BROADCAST-AUTO-' + suffix));
assert.ok(casesFor(160257).every(id => id.startsWith('ARCHIVE-DEVICE-LOG-AUTO-')));
for (const suffix of ['009','014','026','033','034','036','037','038']) assert.ok(casesFor(160257).includes('ARCHIVE-DEVICE-LOG-AUTO-' + suffix));
assert.ok(casesFor(162331).includes('ROUTE-ENH-AUTO-005'));
assert.ok(casesFor(163946).includes('OPERATIONAL-LOG-AUTO-046'));
assert.ok(results.get(163685).manualAreas.some(name => name.includes('AFP')));
assert.ok(results.get(163258).manualAreas.some(name => name.includes('Collects')));
for (const suffix of ['294','304']) assert.ok(casesFor(163818).includes('BROADCAST-EVENTS-AUTO-' + suffix));
assert.match(results.get(163818).checks, /post-send surface/);
assert.match(results.get(163946).checks, /whether search filters each row/);
assert.match(results.get(163662).checks, /supported update trigger.*supported Edge version/);

const followupExpected = new Map([
  [163897, ['Notes rich-text focus', [], /blank bottom.*right area.*left padding.*caret placement/]],
  [164020, ['Operational Log Previous Revisions · Collect fields', ['028','029','045','046'], /Image and Video.*Edit again.*CSV and Excel/]],
  [164021, ['Operational Log export parity and encoding', ['046'], /Current and Previous.*CSV.*Excel.*raw CSV bytes/]],
  [163992, ['User Profile phone number limit', [], /50 total.*51.*recalculated/]],
  [162251, ['LBS Playback consistency', [], /multiple timestamps.*re-enter Playback/]],
  [163129, ['Operational Log custom Collect name', ['021'], /before Save.*reopen/]]
]);
for (const id of followupIds) {
  const [topic, suffixes, manual] = followupExpected.get(id);
  assert.equal(results.get(id).topic, topic);
  assert.deepEqual(casesFor(id).toSorted(), suffixes.map(suffix => 'OPERATIONAL-LOG-AUTO-' + suffix));
  assert.match(results.get(id).checks, manual);
}
for (const [sample, sampleIds, sampleGroups] of [['fixed', ids, groups], ['followup', followupIds, followupGroups]]) {
  const rows = sampleIds.map(id => [id, results.get(id)]);
  console.log(JSON.stringify({sample, items:rows.length, baselineGroups:sampleGroups.length,
    totalUniqueCases:rows.reduce((sum, [, row]) => sum + row.cases.length, 0), results:rows}, null, 2));
}
