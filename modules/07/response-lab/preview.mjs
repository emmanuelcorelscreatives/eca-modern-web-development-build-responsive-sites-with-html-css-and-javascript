import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const pages = ['/32-trace/', '/33-states/', '/34-refresh/', '/35-validation/'];
const allowed = new Set([...pages.map(path => `${path}index.html`), '/32-trace/api/services.json',
  '/32-trace/app.js', '/33-states/services.json', '/33-states/services.js', '/35-validation/services.js']);
const mime = { html: 'text/html', js: 'text/javascript', json: 'application/json' };
export async function startPreview({ state = 'populated', wait = 0, slow = 3000 } = {}) {
  if (!['populated', 'empty', 'error'].includes(state)) throw new Error('Choose populated, empty or error.');
  const server = createServer(async (req, res) => {
    if (req.method !== 'GET') { res.writeHead(405, { Allow: 'GET' }).end(); return; }
    const url = new URL(req.url, 'http://127.0.0.1');
    const path = pages.includes(url.pathname) ? `${url.pathname}index.html` : url.pathname;
    const send = (code, type, body) => {
      if (!res.destroyed) res.writeHead(code, { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'no-store' }).end(body);
    };
    const later = (ms, fn) => {
      if (!ms) { fn(); return; }
      const timer = setTimeout(fn, ms);
      res.once('close', () => clearTimeout(timer));
    };
    if (path === '/') {
      send(200, mime.html, `<!doctype html><html lang="en"><meta charset="utf-8"><title>Response lab</title><h1>Response lab</h1><ul>${pages.map(p => `<li><a href="${p}">${p.slice(1, -1)}</a></li>`).join('')}</ul>`);
      return;
    }
    if (path === '/services') {
      const kind = url.searchParams.get('case') ?? 'normal';
      const cases = new Map([
        ['normal', [200, [{ name: 'Website refresh' }, { name: 'Site maintenance' }]]],
        ['empty', [200, []]], ['slow', [200, [{ name: 'Outdated offer' }]]],
        ['http', [503, { message: 'Service temporarily unavailable' }]],
        ['slow-http', [503, { message: 'Service temporarily unavailable' }]],
      ]);
      const [code, body] = cases.get(kind) ?? [400, { message: 'Unknown fixture case' }];
      later(kind.startsWith('slow') ? slow : 0, () => send(code, mime.json, JSON.stringify(body)));
      return;
    }
    if (!allowed.has(path)) { send(404, 'text/plain', 'Not found'); return; }
    try {
      if (path === '/33-states/services.json') {
        const body = state === 'populated' ? await readFile(new URL(`.${path}`, import.meta.url)) :
          state === 'empty' ? '{"services":[]}' : '{"message":"Fixture unavailable"}';
        later(wait, () => send(state === 'error' ? 503 : 200, mime.json, body));
      } else send(200, mime[path.split('.').at(-1)], await readFile(new URL(`.${path}`, import.meta.url)));
    } catch { send(500, 'text/plain', 'Fixture unavailable'); }
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => new Promise(resolve => server.close(resolve)) };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = await startPreview({ state: process.argv.slice(2).find(arg => arg !== '--show-wait'), wait: process.argv.includes('--show-wait') ? 1200 : 0 });
  console.log(`Open ${server.origin}/ — stop with Ctrl+C.`);
}
