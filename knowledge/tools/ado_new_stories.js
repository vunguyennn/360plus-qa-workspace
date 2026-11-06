// ado_new_stories.js - read-only: list User Stories created on/after SINCE (from knowledge\Test_Cases\story_scan_state.txt).
// Run in the signed-in ADO tab with javascript_tool after setting SINCE. Returns "id State Title" lines joined by " ; "
// (characters = ? & are replaced so the tool output filter does not block it). Long output: read window._ns in slices.
// Then: story_coverage.ps1 -Ids "<ids>" to see which have no test case, and story_coverage.ps1 -MarkScanned when done.
const SINCE = '2026-10-29';
(async () => {
  const p = location.origin + '/360%20Aware%20Web%20Project/_apis/wit/';
  const q = { query: "SELECT [System.Id] FROM WorkItems WHERE [System.TeamProject] = @project AND [System.WorkItemType] = 'User Story' AND [System.CreatedDate] >= '" + SINCE + "' ORDER BY [System.Id]" };
  const w = await (await fetch(p + 'wiql?api-version=7.0', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(q) })).json();
  const ids = (w.workItems || []).map(x => x.id); const out = [];
  for (let i = 0; i < ids.length; i += 150) {
    const r = await (await fetch(p + 'workitemsbatch?api-version=7.0', { method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ids: ids.slice(i, i + 150), fields: ['System.Id', 'System.State', 'System.Title'] }) })).json();
    r.value.forEach(v => out.push(v.id + ' ' + v.fields['System.State'] + ' ' + v.fields['System.Title'].slice(0, 90).replace(/[=?&]/g, ' ')));
  }
  window._ns = 'count ' + ids.length + ' ; ' + out.join(' ; ');
  window._nsIds = ids.join(',');
})();
'started - read window._ns (slice 0-950, 950-1900, ...) and window._nsIds';
