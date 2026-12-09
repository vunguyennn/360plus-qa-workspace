import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve } from 'node:path';
import { loadLookup, parseWorkItemId } from './lookup.mjs';

const workspace = resolve(process.env.IMPACT_WORKSPACE || fileURLToPath(new URL('../../', import.meta.url)));
const snapshot = resolve(process.env.IMPACT_ADO_SNAPSHOT || 'F:/360Plus_QA_Knowledge');
const port = Number(process.env.IMPACT_PORT || 4318);
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error('IMPACT_PORT must be a valid port.');

const lookup = loadLookup(workspace, snapshot);
const staticFiles = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/app.js', ['app.js', 'text/javascript; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']]
].map(([route, [name, type]]) => [route, {type, body:readFileSync(new URL('public/' + name, import.meta.url))}]));

function send(response, status, type, body) {
  response.writeHead(status, {
    'Content-Type':type, 'Cache-Control':'no-store', 'X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'none'; script-src 'self'; style-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
    'Referrer-Policy':'no-referrer'
  });
  response.end(body);
}
const json = (res, code, value) => send(res, code, 'application/json; charset=utf-8', JSON.stringify(value));

const server = createServer((request, response) => {
  if (!/^(?:localhost|127\.0\.0\.1)(?::\d+)?$/i.test(request.headers.host ?? '')) {
    return json(response, 403, {code:'invalid_host', message:'Mở app qua địa chỉ loopback được in khi khởi động.'});
  }
  if (request.method !== 'GET') return json(response, 405, {code:'method_not_allowed', message:'App chỉ hỗ trợ đọc.'});
  const url = new URL(request.url, 'http://127.0.0.1');
  if (url.pathname === '/api/impact') {
    const id = parseWorkItemId(url.searchParams.get('id'));
    if (!id) return json(response, 400, {code:'invalid_id', message:'Nhập một Bug/Task ID hoặc link ADO của Appvity.'});
    try {
      const result = lookup(id);
      return json(response, result.httpStatus ?? 200, result);
    } catch (error) {
      console.error('Snapshot lookup failed for ADO ' + id + ': ' + error.code);
      return json(response, 500, {code:'snapshot_error', message:'Không đọc được snapshot. Kiểm tra quyền đọc và khởi động lại app.'});
    }
  }
  const asset = staticFiles.get(url.pathname);
  if (asset) return send(response, 200, asset.type, asset.body);
  return json(response, 404, {code:'not_found', message:'Đường dẫn không tồn tại.'});
});
server.listen(port, '127.0.0.1', () => console.log('Impact Lookup: http://127.0.0.1:' + server.address().port + '/'));
