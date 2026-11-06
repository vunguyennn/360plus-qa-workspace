// ado_export_stories.js - read-only ADO export of user stories with their child tasks and bugs.
// Run in the signed-in ADO tab (appvity.visualstudio.com) with the browser tool that runs page JavaScript (Codex Chrome extension or Claude in Chrome):
//   1) Paste this file with GROUPS filled in (group name -> story IDs). It starts in the background and returns 'started'.
//   2) Poll: window._exp.status ('run' / 'ok' / 'err ...') and window._exp.done (items read).
//   3) Summary (safe to print): window._expSummary()
//   4) Download (ask the user first, state file name and size): window._expDownload('ado_export.json')
//   5) Move the file from Downloads into the scratchpad, then: ado_export_to_txt.ps1 -Json <file>
// Output per story: {id,state,title,desc,ac,tasks:[{id,state,title,desc,ac}],bugs:['<id> <State> <Title>']}.
// Text is HTML-stripped; "password: x" style values are masked. License keys or other secrets in task text are NOT masked:
// never copy them into reports or tickets.
const GROUPS = {
  // example: projects: [155717, 152037],
};
window._exp = { status: 'run', done: 0 };
(async () => {
  try {
    const base = location.origin + '/360%20Aware%20Web%20Project/_apis/wit/workitemsbatch?api-version=7.0';
    const strip = h => {
      if (!h) return '';
      const d = document.createElement('div');
      d.innerHTML = h.replace(/<(br|\/p|\/div|\/li|\/tr)[^>]*>/gi, '\n');
      return d.textContent.replace(/(password|pwd|passcode|pass)\s*[:=]\s*\S+/gi, '$1: ***').replace(/\n\s*\n+/g, '\n').trim();
    };
    const F = ['System.Id', 'System.WorkItemType', 'System.State', 'System.Title', 'System.Description',
      'Microsoft.VSTS.Common.AcceptanceCriteria', 'Microsoft.VSTS.TCM.ReproSteps'];
    async function batch(ids, expand) {
      const out = [];
      for (let i = 0; i < ids.length; i += 150) {
        const body = expand ? { ids: ids.slice(i, i + 150), $expand: 'Relations' } : { ids: ids.slice(i, i + 150), fields: F };
        const r = await fetch(base, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
        const j = await r.json(); out.push(...j.value); window._exp.done += j.value.length;
      }
      return out;
    }
    const st = await batch(Object.values(GROUPS).flat(), true);
    const kids = {}, kidIds = new Set();
    for (const s of st) {
      kids[s.id] = (s.relations || []).filter(r => r.rel === 'System.LinkTypes.Hierarchy-Forward').map(r => +r.url.split('/').pop());
      kids[s.id].forEach(k => kidIds.add(k));
    }
    const km = {}; (await batch([...kidIds], false)).forEach(w => km[w.id] = w.fields);
    const sm = {}; st.forEach(s => sm[s.id] = s.fields);
    const data = {};
    for (const [g, ids] of Object.entries(GROUPS)) {
      data[g] = ids.map(id => {
        const f = sm[id] || {}; const ch = (kids[id] || []).map(k => ({ id: k, f: km[k] || {} }));
        return {
          id, state: f['System.State'] || '', title: f['System.Title'] || '',
          desc: strip(f['System.Description']), ac: strip(f['Microsoft.VSTS.Common.AcceptanceCriteria']),
          tasks: ch.filter(c => c.f['System.WorkItemType'] === 'Task').map(c => ({ id: c.id, state: c.f['System.State'], title: c.f['System.Title'],
            desc: strip(c.f['System.Description']), ac: strip(c.f['Microsoft.VSTS.Common.AcceptanceCriteria']) })),
          bugs: ch.filter(c => c.f['System.WorkItemType'] === 'Bug').map(c => c.id + ' ' + c.f['System.State'] + ' ' + c.f['System.Title'])
        };
      });
    }
    window._exp.data = data; window._exp.status = 'ok';
  } catch (e) { window._exp.status = 'err ' + e.message; }
})();
window._expSummary = () => {
  const all = Object.values(window._exp.data || {}).flat();
  return 'stories ' + all.length + ' tasks ' + all.reduce((a, s) => a + s.tasks.length, 0) + ' bugs ' + all.reduce((a, s) => a + s.bugs.length, 0) +
    ' size ' + JSON.stringify(window._exp.data || {}).length + ' missing ' + all.filter(s => !s.title).map(s => s.id).join(' ');
};
window._expDownload = name => {
  const t = JSON.stringify(window._exp.data); const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([t], { type: 'application/json' })); a.download = name; document.body.appendChild(a); a.click();
  return 'downloaded ' + t.length;
};
'started';
