import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const types = {
  'services.html': 'text/html', 'listing.css': 'text/css',
  'service-config.js': 'text/javascript', 'service-fixture.js': 'text/javascript',
  'services-data.js': 'text/javascript', 'services.js': 'text/javascript',
  'practice-services.json': 'application/json',
};

export async function startPreview() {
  const server = createServer(async (req, res) => {
    const path = req.url.split('?')[0];
    const file = path === '/' ? 'services.html' : path.slice(1);
    if (req.method !== 'GET' || !Object.hasOwn(types, file)) {
      res.writeHead(404).end();
      return;
    }
    try {
      const body = await readFile(new URL(file, import.meta.url));
      res.writeHead(200, { 'Content-Type': `${types[file]}; charset=utf-8`, 'Cache-Control': 'no-store' });
      res.end(body);
    } catch {
      res.writeHead(500).end();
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
  console.log(`Open ${origin}/services.html — stop with Ctrl+C`);
}
