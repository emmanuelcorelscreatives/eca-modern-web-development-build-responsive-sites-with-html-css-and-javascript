import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname } from 'node:path';
import { fileURLToPath } from 'node:url';

const types = { '.html': 'text/html', '.css': 'text/css', '.mjs': 'text/javascript',
  '.json': 'application/json', '.svg': 'image/svg+xml' };
const roots = { site: new URL('./site/', import.meta.url), examples: new URL('./examples/', import.meta.url) };

// A development server, not a production hosting example. Only known trees are served.
export async function startServer(mode = 'site') {
  const root = Object.hasOwn(roots, mode) && roots[mode];
  if (!root) throw new Error('Choose site or examples.');
  const server = createServer(async (req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) {
      res.writeHead(405, { Allow: 'GET, HEAD' }).end();
      return;
    }
    let path;
    try { path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { res.writeHead(400).end(); return; }
    if (path === '/') path = '/index.html';
    const type = types[extname(path)];
    if (!type || !/^\/(?:[a-z0-9-]+\/)*[a-z0-9.-]+$/.test(path) || path.split('/').some(part => part.startsWith('.'))) {
      res.writeHead(404).end('Not found');
      return;
    }
    try {
      const body = await readFile(new URL(`.${path}`, root));
      res.writeHead(200, { 'Content-Type': `${type}; charset=utf-8`, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      res.end(req.method === 'HEAD' ? undefined : body);
    } catch (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 500).end('File unavailable');
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return { origin: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise((resolve, reject) => server.close(error => error ? reject(error) : resolve())) };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { origin } = await startServer(process.argv[2]);
  console.log(`Open ${origin}/ — stop with Ctrl+C`);
}
