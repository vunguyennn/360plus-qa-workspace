// Maximize the Chrome window behind a debug port (rule probe-fullscreen). Usage: node chrome_maximize.mjs <port>
const port = process.argv[2];
const base = `http://127.0.0.1:${port}`;
const tabs = (await (await fetch(base + '/json')).json()).filter(t => t.type === 'page');
const ws = new WebSocket(tabs[0].webSocketDebuggerUrl); await new Promise(r => ws.onopen = r);
let n = 0; const pend = {};
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && pend[m.id]) { pend[m.id](m); delete pend[m.id]; } };
const send = (method, params = {}) => new Promise((res, rej) => { const i = ++n; pend[i] = m => m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); ws.send(JSON.stringify({ id: i, method, params })); });
const { windowId } = await send('Browser.getWindowForTarget');
await send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'normal' } });
await send('Browser.setWindowBounds', { windowId, bounds: { windowState: 'maximized' } });
const r = await send('Runtime.evaluate', { expression: 'innerWidth+"x"+innerHeight', returnByValue: true });
console.log(port, 'maximized, viewport', r.result.value);
ws.close();
