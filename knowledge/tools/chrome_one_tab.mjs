// Leave exactly ONE tab in a helper's dedicated Chrome (rule one-tab-per-profile). Usage: node chrome_one_tab.mjs <port> [url]
// Opens a fresh tab first (so the window never closes), closes every other page tab, maximizes the window, prints the kept tab id and viewport.
// Never run it against the user's main Chrome: only helper ports 9231-9236.
const port = process.argv[2];
const url = process.argv[3] || 'https://qaweb360plus.360awareqa.com/aware/workspace-settings';
if (!/^923[1-6]$/.test(port || '')) { console.error('helper ports 9231-9236 only'); process.exit(64); }
const base = `http://127.0.0.1:${port}`;
const pages = async () => (await (await fetch(base + '/json')).json()).filter(t => t.type === 'page');
const before = await pages();
const created = await (await fetch(`${base}/json/new?${url}`, { method: 'PUT' })).json();
const keep = created.id;
for (const t of before) await fetch(`${base}/json/close/${t.id}`);
await new Promise(r => setTimeout(r, 1500));
const left = await pages();
const t = left.find(x => x.id === keep) || left[0];
const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let n = 0; const pend = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } };
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++n; pend[i] = m => m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); ws.send(JSON.stringify({ id: i, method, params })); });
await send('Page.bringToFront');
const { windowId } = await send('Browser.getWindowForTarget');
await send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'normal' } });
await send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'maximized' } });
const r = await send('Runtime.evaluate', { expression: 'innerWidth+"x"+innerHeight', returnByValue: true });
console.log(`${port} one tab ${t.id} (closed ${before.length} old, ${left.length} left), viewport ${r.result.value}`);
ws.close();
