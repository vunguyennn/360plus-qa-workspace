import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, dirname, join } from 'node:path';
import { once } from 'node:events';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const chrome = process.env.IMPACT_CHROME || 'C:/Program Files/Google/Chrome/Application/chrome.exe';
if (!existsSync(chrome)) throw new Error('Set IMPACT_CHROME to your Chrome binary.');
const serverPath = fileURLToPath(new URL('./server.mjs', import.meta.url));
const server = spawn(process.execPath, [serverPath], {env:{...process.env, IMPACT_PORT:'0'}, windowsHide:true});
const tempRoot = realpathSync(tmpdir());
const profile = mkdtempSync(join(tempRoot, 'impact-lookup-verify-'));
let browser;
let ws;
let send;
let apiChecks = 0;
let uiChecks = 0;

async function waitFor(check, message) {
  const end = Date.now() + 18000;
  do {
    const value = await check();
    if (value) return value;
    await delay(100);
  } while (Date.now() < end);
  throw new Error(message);
}

try {
  let output = '';
  server.stdout.on('data', data => { output += data; });
  server.stderr.on('data', data => process.stderr.write(data));
  const base = await waitFor(() => /http:\/\/127\.0\.0\.1:\d+/.exec(output)?.[0], 'Pilot server did not start.');
  for (const [path, status, code] of [
    ['/', 200],
    ['/api/impact?id=161201', 200],
    ['/api/impact?id=164148', 200],
    ['/api/impact?id=160260', 422, 'unsupported_type'],
    ['/api/impact?id=2147483647', 404, 'unknown_id'],
    ['/api/impact?id=bad', 400, 'invalid_id'],
    ['/knowledge/ADO_Digest/Items_Index.tsv', 404, 'not_found']
  ]) {
    const response = await fetch(base + path);
    assert.equal(response.status, status);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    if (code) assert.equal((await response.json()).code, code);
    else if (path.startsWith('/api/')) {
      const result = await response.json();
      assert.ok(result.item.id && result.areas.length);
      assert.ok(result.areas.every(area => area.cases.every(item => !('steps' in item) && !('expected' in item))));
    }
    apiChecks++;
  }
  assert.equal((await fetch(base + '/api/impact?id=161201', {method:'POST'})).status, 405);
  apiChecks++;

  browser = spawn(chrome, [
    '--headless=new','--disable-gpu','--remote-debugging-port=0','--no-first-run','--no-default-browser-check',
    '--window-size=1400,1080','--user-data-dir=' + profile,'about:blank'
  ], {windowsHide:true, stdio:'ignore'});
  const debuggerPort = await waitFor(() => {
    const file = join(profile, 'DevToolsActivePort');
    return existsSync(file) && Number(readFileSync(file, 'utf8').split('\n')[0]);
  }, 'Chrome did not expose its local debugging port.');
  const tabs = await (await fetch('http://127.0.0.1:' + debuggerPort + '/json/list')).json();
  ws = new WebSocket(tabs.find(tab => tab.type === 'page').webSocketDebuggerUrl);
  await once(ws, 'open');
  const requests = new Map();
  let nextId = 0;
  ws.addEventListener('message', ({data}) => {
    const event = JSON.parse(data);
    const request = requests.get(event.id);
    if (!request) return;
    requests.delete(event.id);
    if (event.error) request.reject(new Error(event.error.message));
    else request.resolve(event.result);
  });
  send = (method, params = {}) => new Promise((resolve, reject) => {
    const id = ++nextId;
    const timer = setTimeout(() => {
      requests.delete(id);
      reject(new Error(method + ' timed out.'));
    }, 10000);
    requests.set(id, {resolve: value => { clearTimeout(timer); resolve(value); }, reject: error => { clearTimeout(timer); reject(error); }});
    ws.send(JSON.stringify({id, method, params}));
  });
  const evaluate = async expression => {
    const reply = await send('Runtime.evaluate', {expression, returnByValue:true, awaitPromise:true});
    if (reply.exceptionDetails) throw new Error(reply.exceptionDetails.exception?.description || 'Page evaluation failed.');
    return reply.result.value;
  };
  await send('Page.navigate', {url:base + '/?id=161201'});
  await waitFor(() => evaluate('document.getElementById("ticket-meta")?.textContent.includes("Task 161201")'), 'Task view did not load.');
  assert.match(await evaluate('document.getElementById("parent").textContent'), /161200/);
  uiChecks++;
  await evaluate('document.querySelector("[data-area=area-2]").click()');
  assert.match(await evaluate('document.getElementById("area-title").textContent'), /Alert Center/);
  assert.match(await evaluate('document.getElementById("source").textContent'), /360Plus_Impacted_Areas_Map\.md:23/);
  assert.match(await evaluate('location.search'), /area=area-2/);
  uiChecks++;

  await evaluate('document.getElementById("query").value = "https://appvity.visualstudio.com/360%20Aware%20Web%20Project/_workitems/edit/164148"; document.getElementById("query").focus()');
  await send('Input.dispatchKeyEvent', {type:'keyDown', text:'\r', unmodifiedText:'\r', key:'Enter', code:'Enter', windowsVirtualKeyCode:13, nativeVirtualKeyCode:13});
  await send('Input.dispatchKeyEvent', {type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13, nativeVirtualKeyCode:13});
  try {
    await waitFor(() => evaluate('document.getElementById("ticket-meta").textContent.includes("Bug 164148")'), 'Bug form did not submit on Enter.');
  } catch (error) {
    console.error(await evaluate('({active:document.activeElement.id, error:document.getElementById("search-error").textContent, ticket:document.getElementById("ticket-meta").textContent})'));
    throw error;
  }
  assert.match(await evaluate('document.getElementById("cases").textContent'), /INTERACTIVE-DASHBOARDS-AUTO-084/);
  uiChecks++;
  await evaluate('document.querySelector("#cases input").click()');
  assert.equal(await evaluate('document.getElementById("copy").disabled'), false);
  // Exercise the browser copy interaction without replacing the user's clipboard.
  await evaluate('Object.defineProperty(navigator.clipboard, "writeText", {configurable:true, value:async text => { window.copyProbe = text; }})');
  await evaluate('document.getElementById("copy").click()');
  const clipboard = await waitFor(() => evaluate('window.copyProbe'), 'Clipboard content did not appear.');
  assert.match(clipboard, /164148[\s\S]+INTERACTIVE-DASHBOARDS-AUTO-084/);
  uiChecks++;
  const desktop = await evaluate('({viewport:innerWidth, scrollWidth:document.documentElement.scrollWidth})');
  assert.ok(desktop.scrollWidth <= desktop.viewport, 'Desktop horizontal overflow');
  if (process.env.IMPACT_SCREENSHOT_DIR) {
    const shot = await send('Page.captureScreenshot', {format:'png'});
    writeFileSync(join(process.env.IMPACT_SCREENSHOT_DIR, 'impact-lookup-desktop.png'), Buffer.from(shot.data, 'base64'));
  }
  await send('Emulation.setDeviceMetricsOverride', {width:390, height:900, deviceScaleFactor:1, mobile:true});
  const mobile = await evaluate('({viewport:innerWidth, scrollWidth:document.documentElement.scrollWidth, columns:getComputedStyle(document.querySelector(".workbench")).gridTemplateColumns})');
  assert.equal(mobile.viewport, 390);
  assert.ok(mobile.scrollWidth <= mobile.viewport, 'Mobile horizontal overflow');
  assert.equal(mobile.columns.split(' ').length, 1);
  if (process.env.IMPACT_SCREENSHOT_DIR) {
    const shot = await send('Page.captureScreenshot', {format:'png'});
    writeFileSync(join(process.env.IMPACT_SCREENSHOT_DIR, 'impact-lookup-mobile.png'), Buffer.from(shot.data, 'base64'));
  }
  uiChecks++;
  await evaluate('document.getElementById("query").value = "2147483647"; document.getElementById("search").requestSubmit()');
  await waitFor(() => evaluate('!document.getElementById("search-error").hidden'), 'Unknown ID message did not appear.');
  assert.match(await evaluate('document.getElementById("search-error").textContent'), /Không có ID này trong snapshot/);
  assert.equal(await evaluate('document.activeElement.id'), 'query');
  uiChecks++;
  await evaluate('document.getElementById("query").value = "163946"; document.getElementById("search").requestSubmit()');
  await waitFor(() => evaluate('document.getElementById("ticket-meta").textContent.includes("Bug 163946")'), 'Previous Revisions profile did not load.');
  await evaluate('document.querySelector("[data-area=area-2]").click()');
  assert.match(await evaluate('document.getElementById("source").textContent'), /Retest_163946_Previous_Revisions/);
  assert.equal(await evaluate('document.getElementById("manual-check").hidden'), false);
  assert.match(await evaluate('document.getElementById("manual-check-text").textContent'), /timestamp/);
  assert.match(await evaluate('document.getElementById("cases").textContent'), /OPERATIONAL-LOG-AUTO-046/);
  uiChecks++;
  console.log(JSON.stringify({apiChecks, uiChecks, desktop, mobile}));
} finally {
  if (send && ws?.readyState === WebSocket.OPEN) {
    await Promise.race([send('Browser.close').catch(() => {}), delay(300)]);
  }
  ws?.close();
  browser?.kill();
  server.kill();
  const resolvedProfile = realpathSync(profile);
  if (dirname(resolvedProfile) === tempRoot && basename(resolvedProfile).startsWith('impact-lookup-verify-')) {
    try { rmSync(resolvedProfile, {recursive:true, force:true, maxRetries:2, retryDelay:150}); }
    catch (error) { console.error('Could not remove owned Chrome test profile: ' + error.code); }
  }
}
