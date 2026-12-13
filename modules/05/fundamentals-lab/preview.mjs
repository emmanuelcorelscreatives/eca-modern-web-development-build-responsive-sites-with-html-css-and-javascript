import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const pages = new Set([
  '/22-modules/starter/index.html', '/22-modules/solution/index.html',
  '/23-debugging/starter/debug.html', '/23-debugging/extension-repair/debug.html',
]);
const files = new Set([
  ...pages, '/22-modules/starter/app.mjs', '/22-modules/solution/app.mjs',
  '/22-modules/solution/estimate.mjs',
  ...['starter', 'extension-repair'].flatMap(stage =>
    ['debug-case.js', 'estimator.js'].map(file => `/23-debugging/${stage}/${file}`)),
]);

export async function startPreview() {
  const server = createServer(async (req, res) => {
    if (req.method !== 'GET') { res.writeHead(405, { Allow: 'GET' }).end(); return; }
    const path = req.url.split('?')[0];
    if (path === '/') {
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(`<!doctype html><html lang="en"><meta charset="utf-8"><title>Fundamentals lab</title><h1>Fundamentals lab</h1><ul>${[...pages].map(page => `<li><a href="${page}">${page.slice(1)}</a></li>`).join('')}</ul></html>`);
      return;
    }
    if (!files.has(path)) { res.writeHead(404).end('Not found'); return; }
    try {
      const body = await readFile(new URL(`.${path}`, import.meta.url));
      const mime = pages.has(path) ? 'text/html' : 'text/javascript';
      res.writeHead(200, { 'Content-Type': `${mime}; charset=utf-8`, 'Cache-Control': 'no-store' }).end(body);
    } catch {
      res.writeHead(500).end('File unavailable');
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => new Promise(resolve => server.close(resolve)) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const preview = await startPreview();
  console.log(`Open ${preview.origin}/ — stop with Ctrl+C.`);
}
