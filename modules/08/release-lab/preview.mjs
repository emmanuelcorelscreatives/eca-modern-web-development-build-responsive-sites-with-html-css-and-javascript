import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

// Read-only static subtree. The prefix is a local path rehearsal, not host configuration.
const root = new URL('../../../project/site/', import.meta.url);
const types = { '.html': 'text/html', '.css': 'text/css', '.mjs': 'text/javascript',
  '.svg': 'image/svg+xml', '.json': 'application/json' };
export const prefix = '/practice-project/';
export async function startPreview() {
  const server = createServer(async (req, res) => {
    let path;
    try { path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname); }
    catch { return res.writeHead(400).end(); }
    if (req.method !== 'GET' || !path.startsWith(prefix)) return res.writeHead(404).end();
    const relative = path.slice(prefix.length) || 'index.html';
    if (!/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.(?:html|css|mjs|json|svg)$/.test(relative)) {
      return res.writeHead(404).end();
    }
    try {
      const body = await readFile(new URL(relative, root));
      const extension = relative.slice(relative.lastIndexOf('.'));
      res.writeHead(200, { 'Content-Type': `${types[extension]}; charset=utf-8`, 'Cache-Control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return { origin: `http://127.0.0.1:${server.address().port}`,
    close: () => new Promise(resolve => server.close(resolve)) };
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const { origin } = await startPreview();
  console.log(`Open ${origin}${prefix} — stop with Ctrl+C`);
}
