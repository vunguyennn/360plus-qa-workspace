import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const baseline = readFileSync(new URL('./BENCHMARK_BASELINE_2026-12-09.md', import.meta.url), 'utf8');
const ids = [...baseline.matchAll(/^\| (\d+) \/ /gm)].map(match => Number(match[1]));
const groups = [...baseline.matchAll(/\*\*([A-Z][1-9])\*\*/g)].map(match => match[1]);
assert.equal(ids.length, 10);
assert.equal(new Set(ids).size, 10);
assert.equal(groups.length, 51);
assert.equal(new Set(groups).size, 51);
const base = process.env.IMPACT_BASE || 'http://127.0.0.1:4318';
const results = new Map();
for (const id of ids) {
  const response = await fetch(new URL('/api/impact?id=' + id, base));
  assert.equal(response.status, 200, 'HTTP lookup for ' + id);
  const data = await response.json();
  assert.equal(data.data.engineRevision, 'scope-profiles-v2', 'Restart the pilot server to load the revised app.');
  assert.equal(data.item.id, id);
  assert.equal(data.matchedFrom, 'ticket-profile', 'Scope recognition for ' + id);
  assert.ok(data.areas.some(area => area.level === 'recorded' && area.source.line));
  results.set(id, {
    topic:data.topic,
    cases:[...new Set(data.areas.flatMap(area => area.cases.map(item => item.id)))],
    manualAreas:data.areas.filter(area => area.manualCheck).map(area => area.name)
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
console.log(JSON.stringify({items:ids.length, baselineGroups:groups.length, totalUniqueCases:[...results.values()].reduce((sum, row) => sum + row.cases.length, 0), results:[...results]}, null, 2));
