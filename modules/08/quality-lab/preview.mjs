import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const pages = ['/39-review/starter.html', '/39-review/solution.html', '/40-layout/baseline.html', '/40-layout/solution.html'];
export async function startPreview({ heroDelay = 1500 } = {}) {
  const server = createServer(async (req, res) => {
    if (req.method !== 'GET') { res.writeHead(405, { Allow: 'GET' }).end(); return; }
    const send = (type, body) => {
      if (!res.destroyed) res.writeHead(200, { 'Content-Type': type, 'Cache-Control': 'no-store' }).end(body);
    };
    try {
      if (req.url === '/') {
        send('text/html; charset=utf-8', `<!doctype html><html lang="en"><meta charset="utf-8"><title>Quality lab</title><h1>Quality lab</h1><ul>${pages.map(p => `<li><a href="${p}">${p.slice(1)}</a></li>`).join('')}</ul>`);
      } else if (req.url === '/hero.svg') {
        // Reuse the existing, unchanged course illustration. Delay the same bytes for both runs.
        const image = await readFile(new URL('../../../project/site/assets/garden.svg', import.meta.url));
        const timer = setTimeout(() => send('image/svg+xml', image), heroDelay);
        res.once('close', () => clearTimeout(timer));
      } else if (pages.includes(req.url)) {
        send('text/html; charset=utf-8', await readFile(new URL(`.${req.url}`, import.meta.url)));
      } else res.writeHead(404).end('Not found');
    } catch { if (!res.destroyed) res.writeHead(500).end('Fixture unavailable'); }
  });
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => new Promise(resolve => server.close(resolve)) };
}
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const server = await startPreview();
  console.log(`Open ${server.origin}/ — stop with Ctrl+C.`);
}
