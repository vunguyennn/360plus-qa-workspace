// Minimal Chrome DevTools Protocol client (Node 22+, no dependencies) for helper browser lanes.
// Usage: node cdp.mjs <port> <cmd> [args]
//   tabs | new <url> | nav <targetId> <url> | eval <targetId> <js-file-or-expr> | shot <targetId> <out.png> | close <targetId>
//   click <targetId> <x> <y> | key <targetId> <Escape|Enter|...> | type <targetId> <text>
// Only localhost debug ports. eval result is printed as JSON.
const [port, cmd, ...a] = process.argv.slice(2);
const base = `http://127.0.0.1:${port}`;
const j = async (p, m = 'GET') => (await fetch(base + p, { method: m })).json();
const withWs = async (id, fn) => {
  const tabs = await j('/json');
  const t = tabs.find(x => x.id === id); if (!t) throw new Error('no target ' + id);
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
  let n = 0; const pend = {};
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++n; pend[i] = m => m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); ws.send(JSON.stringify({ id: i, method, params })); });
  try { return await fn(send); } finally { ws.close(); }
};
const fs = await import('node:fs');
if (cmd === 'tabs') console.log(JSON.stringify((await j('/json')).filter(t => t.type === 'page').map(t => ({ id: t.id, url: t.url, title: t.title }))));
else if (cmd === 'new') console.log(JSON.stringify(await j('/json/new?' + a[0], 'PUT')).slice(0, 300));
else if (cmd === 'close') console.log(await (await fetch(`${base}/json/close/${a[0]}`)).text());
else if (cmd === 'nav') console.log(JSON.stringify(await withWs(a[0], s => s('Page.navigate', { url: a[1] }))));
else if (cmd === 'eval') { const src = fs.existsSync(a[1]) ? fs.readFileSync(a[1], 'utf8') : a[1];
  console.log(JSON.stringify((await withWs(a[0], s => s('Runtime.evaluate', { expression: src, awaitPromise: true, returnByValue: true }))).result?.value ?? null)); }
else if (cmd === 'shot') { const r = await withWs(a[0], s => s('Page.captureScreenshot', { format: 'png' })); fs.writeFileSync(a[1], Buffer.from(r.data, 'base64')); console.log('saved', a[1]); }
else if (cmd === 'click') await withWs(a[0], async s => { const p = { x: +a[1], y: +a[2], button: 'left', clickCount: 1 };
  await s('Input.dispatchMouseEvent', { type: 'mouseMoved', ...p }); await s('Input.dispatchMouseEvent', { type: 'mousePressed', ...p }); await s('Input.dispatchMouseEvent', { type: 'mouseReleased', ...p }); console.log('clicked'); });
else if (cmd === 'key') await withWs(a[0], async s => { await s('Input.dispatchKeyEvent', { type: 'keyDown', key: a[1] }); await s('Input.dispatchKeyEvent', { type: 'keyUp', key: a[1] }); console.log('key', a[1]); });
else if (cmd === 'type') await withWs(a[0], async s => { await s('Input.insertText', { text: a.slice(1).join(' ') }); console.log('typed'); });
else { console.error('unknown cmd'); process.exit(64); }
