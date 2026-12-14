// Local receiver: PUT /sNNN.mp3 saves the body into public/<dir>. Binds to 127.0.0.1 only.
import http from 'node:http';
import { writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
const dir = resolve(import.meta.dirname, '..', process.argv[2] || 'public/bcflow-tram');
http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'PUT,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end(); }
  const m = /^\/(s\d{3}\.mp3)$/.exec(req.url);
  if (req.method !== 'PUT' || !m) { res.writeHead(400); return res.end('bad'); }
  const chunks = [];
  req.on('data', (c) => chunks.push(c));
  req.on('end', () => { const b = Buffer.concat(chunks); writeFileSync(resolve(dir, m[1]), b); res.writeHead(200); res.end(String(b.length)); });
}).listen(8765, '127.0.0.1');
