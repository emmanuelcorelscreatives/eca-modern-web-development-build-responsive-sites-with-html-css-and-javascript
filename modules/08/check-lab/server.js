import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const pages = new Map([['/', 'index.html'], ['/enquiry.html', 'enquiry.html']]);

function reply(res, status, message) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify({ message }));
}

export async function startExample() {
  const server = createServer(async (req, res) => {
    const path = req.url.split('?')[0];
    if (req.method === 'POST' && path === '/enquiries') {
      try {
        const chunks = [];
        let size = 0;
        for await (const chunk of req) {
          size += chunk.length;
          if (size > 8192) break;
          chunks.push(chunk);
        }
        if (size > 8192) return reply(res, 413, 'Enquiry is too large.');
        const { name, email, message } = JSON.parse(Buffer.concat(chunks).toString('utf8'));
        const valid = [name, email, message].every(value => typeof value === 'string' && value.trim());
        return reply(res, valid ? 200 : 400, valid ? `Enquiry received, ${name.trim()}.` : 'Complete all fields.');
      } catch {
        return reply(res, 400, 'Invalid enquiry.');
      }
    }
    const file = req.method === 'GET' && pages.get(path);
    if (!file) return res.writeHead(404).end();
    try {
      const html = await readFile(new URL(file, import.meta.url));
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' });
      res.end(html);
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
  const { origin } = await startExample();
  console.log(`Open ${origin}/ — stop with Ctrl+C`);
}
