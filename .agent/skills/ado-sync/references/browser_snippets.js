// Paste into the signed-in ADO tab (appvity.visualstudio.com) with the browser tool (Antigravity browser, see rule 00-antigravity-tool-mapping) javascript_tool.
// Read-only REST. Each helper starts in the background and returns at once (CDP times out after 45 s);
// poll `window._st` until it starts with 'ok' or 'err'. Output files land in the user's Downloads.
// Chrome must allow multiple automatic downloads for appvity.visualstudio.com.

// 1) Metadata of changed items, one WIQL per day (WIQL caps 20,000 rows and the API returns at most 200 here).
//    _meta(fromDay, toDay, name): days back from today, e.g. _meta(1, 14, 'ado_meta.json') -> [[id,rev,changed,commentCount],...]
window._meta = (fromDay, toDay, name) => { window._st = 'run ' + name; (async () => { try {
  const base = 'https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_apis/wit/'; const rows = []; const capped = [];
  for (let k = fromDay; k <= toDay; k++) {
    const q = {query: "SELECT [System.Id] FROM WorkItems WHERE [System.TeamProject]='360 Aware Web Project' AND [System.WorkItemType] IN ('User Story','Task','Bug','Feature') AND [System.ChangedDate] >= @Today - " + k + " AND [System.ChangedDate] < @Today - " + (k - 1) + " ORDER BY [System.ChangedDate] DESC"};
    const r = await (await fetch(base + 'wiql?$top=200&api-version=7.0', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify(q), credentials: 'include'})).json();
    const ids = (r.workItems || []).map(w => w.id); if (ids.length >= 200) capped.push(k);
    for (let i = 0; i < ids.length; i += 100) {
      const j = await (await fetch(base + 'workitems?ids=' + ids.slice(i, i + 100).join(',') + '&fields=System.Id,System.Rev,System.ChangedDate,System.CommentCount&api-version=7.0', {credentials: 'include'})).json();
      j.value.forEach(x => rows.push([x.id, x.fields['System.Rev'], x.fields['System.ChangedDate'], x.fields['System.CommentCount'] || 0]));
    }
  }
  const b = new Blob([JSON.stringify(rows)], {type: 'application/json'}); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  window._st = 'ok ' + name + ' rows ' + rows.length + (capped.length ? ' CAPPED days ' + capped.join(',') : '');
} catch (e) { window._st = 'err ' + e.message; } })(); return 'started'; };

// 2) Full items ($expand=all) + all comments for a list of ids (max 200), downloaded as `name`.
window._bf2 = (ids, name) => { window._st = 'run ' + name; (async () => { try {
  const base = 'https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_apis/wit/';
  const items = [];
  for (let i = 0; i < ids.length; i += 100) { const j = await (await fetch(base + 'workitems?ids=' + ids.slice(i, i + 100).join(',') + '&$expand=all&errorPolicy=omit&api-version=7.0', {credentials: 'include'})).json(); (j.value || []).filter(Boolean).forEach(o => items.push(o)); }
  const pick = items.map(o => [o.id, o.rev, o.fields['System.ChangedDate'], o.fields['System.CommentCount'] || 0]);
  const comments = []; const q = pick.filter(x => x[3] > 0); let n = 0;
  await Promise.all(Array.from({length: 3}, async () => { while (n < q.length) { const x = q[n++]; const cj = await (await fetch(base + 'workItems/' + x[0] + '/comments?api-version=7.0-preview.3&$top=200', {credentials: 'include'})).json(); (cj.comments || []).forEach(c => comments.push({workItemId: x[0], id: c.id, createdDate: c.createdDate, modifiedDate: c.modifiedDate, createdBy: c.createdBy && c.createdBy.displayName, text: c.text})); } }));
  const s = JSON.stringify({pick, items, comments}); const b = new Blob([s], {type: 'application/json'}); const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = name; document.body.appendChild(a); a.click(); a.remove();
  window._st = 'ok ' + name + ' items ' + items.length + '/' + ids.length + ' comments ' + comments.length + ' bytes ' + s.length;
} catch (e) { window._st = 'err ' + e.message; } })(); return 'started'; };
'helpers defined';
