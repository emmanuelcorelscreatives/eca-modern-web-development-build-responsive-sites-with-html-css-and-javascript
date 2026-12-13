import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

// Read-only loopback preview. Only practice paths inside this folder are served.
const types = { html: 'text/html', css: 'text/css', svg: 'image/svg+xml' };
export async function startPreview() {
  const server = createServer(async (req, res) => {
    if (!['GET', 'HEAD'].includes(req.method)) return res.writeHead(405).end();
    const path = req.url.split('?')[0] === '/' ? '/06-cedar-stone/index.html' : req.url.split('?')[0];
    const match = /^\/(?:0[3-9]-[a-z-]+|1[0-2]-[a-z-]+)\/(?:[a-z-]+\/)*[a-z-]+\.(html|css|svg)$/.exec(path);
    if (!match) return res.writeHead(404).end('No practice file at this path.');
    try {
      const bytes = await readFile(new URL(`.${path}`, import.meta.url));
      res.writeHead(200, { 'Content-Type': `${types[match[1]]}; charset=utf-8`, 'Cache-Control': 'no-store' });
      res.end(req.method === 'GET' ? bytes : undefined);
    } catch (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 500).end('Unable to load practice file.');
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
  console.log(`Open ${origin}/ — stop with Ctrl+C`);
}
