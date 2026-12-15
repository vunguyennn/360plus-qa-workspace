import { createServer } from 'node:http';
import { readdir, readFile, stat } from 'node:fs/promises';

const directory = new URL('./', import.meta.url);
const checkpoints = new URL('../../../knowledge/session-state/', directory);
const checkpointName = /^QA_RUNNER_CHECKPOINT_\d{4}-\d{2}-\d{2}_[A-Z]+\.md$/;
const assets = new Map([
  ['/', ['agent-workplace.html', 'text/html; charset=utf-8']],
  ['/agent-workplace.html', ['agent-workplace.html', 'text/html; charset=utf-8']],
  ['/runner-office-empty.png', ['runner-office-empty.png', 'image/png']],
  ['/runner-worker.png', ['runner-worker.png', 'image/png']]
]);
const slots = ['Codex 1', 'Codex 2', 'Codex 3', 'Antigravity Neon', 'Antigravity Hydrogen'];
const agentPattern = /^(?:- \[(queued|running|blocked|done)\] |- )(Codex [123]|Antigravity Neon|Antigravity Hydrogen)[,:]\s*(.+)$/;
const firstLiveCheckpoint = 'QA_RUNNER_CHECKPOINT_2026-12-15_U.md';

async function latestCheckpoint() {
  const names = await readdir(checkpoints);
  return names.filter(name => checkpointName.test(name) && name.slice(21, 31) >= firstLiveCheckpoint.slice(21, 31)).sort((left, right) => left.slice(21, 31).localeCompare(right.slice(21, 31)) || left.length - right.length || left.localeCompare(right)).at(-1);
}

async function readStatus() {
  const file = await latestCheckpoint();
  if (!file) throw new Error('Runner checkpoint unavailable');
  const markdown = await readFile(new URL(file, checkpoints), 'utf8');
  const agents = Object.fromEntries(slots.map(slot => [slot, { status: 'queued' }]));
  let section = '';
  for (const line of markdown.split(/\r?\n/)) {
    if (line.startsWith('## ')) section = line.slice(3).trim();
    if (section !== 'Agent activity' && section !== 'Agent completions') continue;
    const event = line.match(agentPattern);
    if (!event) continue;
    const [, status, slot, detail] = event;
    if (status || section === 'Agent completions') agents[slot] = { status: status || 'done', detail };
  }
  const markers = ['codex-a1', 'codex-a2', 'codex-a3', 'agy-neon', 'agy-hydrogen'];
  await Promise.all(markers.map(async (marker, index) => {
    const activity = new URL('.activity/' + marker + '.active', directory);
    try {
      const { mtimeMs } = await stat(activity);
      if (Date.now() - mtimeMs > 20_000) return;
      const task = (await readFile(activity, 'utf8')).trim();
      if (task) agents[slots[index]] = { status: 'running', detail: task };
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }));
  return { file, agents };
}

const server = createServer(async (request, response) => {
  const host = request.headers.host;
  if (!['127.0.0.1:4761', 'localhost:4761'].includes(host)) {
    response.writeHead(403).end();
    return;
  }
  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' }).end();
    return;
  }
  const path = new URL(request.url, 'http://127.0.0.1').pathname;
  try {
    let body;
    let type;
    if (path === '/status.json') {
      body = JSON.stringify(await readStatus());
      type = 'application/json; charset=utf-8';
    } else if (path === '/checkpoint') {
      const file = await latestCheckpoint();
      if (!file) throw new Error('Runner checkpoint unavailable');
      body = await readFile(new URL(file, checkpoints));
      type = 'text/plain; charset=utf-8';
    } else if (assets.has(path)) {
      const [file, contentType] = assets.get(path);
      body = await readFile(new URL(file, directory));
      type = contentType;
    } else {
      response.writeHead(404).end();
      return;
    }
    response.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' }).end(body);
  } catch {
    response.writeHead(503, { 'Cache-Control': 'no-store' }).end('Workplace data unavailable');
  }
});

server.listen(4761, '127.0.0.1', () => console.log('Agent Workplace: http://127.0.0.1:4761/'));
