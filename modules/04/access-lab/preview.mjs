import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

// Local practice only: no receiving service. Match public fixture paths explicitly.
export async function startPreview() {
  const server = createServer(async (req, res) => {
    if (req.method !== 'GET') return res.writeHead(405).end();
    const path = req.url.split('?')[0];
    const match = /^\/(?:1[4-8]-[a-z]+)\/[a-z-]+\.(html|css)$/.exec(path);
    if (!match) return res.writeHead(404).end('No practice file at this path.');
    try {
      const bytes = await readFile(new URL(`.${path}`, import.meta.url));
      res.writeHead(200, { 'Content-Type': match[1] === 'html' ? 'text/html; charset=utf-8' : 'text/css; charset=utf-8',
        'Content-Security-Policy': "form-action 'none'", 'Cache-Control': 'no-store' });
      res.end(bytes);
    } catch (error) {
      res.writeHead(error.code === 'ENOENT' ? 404 : 500).end('Unable to open practice file.');
    }
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  return { origin: `http://127.0.0.1:${server.address().port}`, close: () => new Promise(resolve => server.close(resolve)) };
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const { origin } = await startPreview();
  console.log(`Open ${origin}/18-enquiry/index.html — stop with Ctrl+C`);
}
