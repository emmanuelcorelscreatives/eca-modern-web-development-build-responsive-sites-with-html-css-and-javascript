import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const pages = ['26-events/duplicate/index.html','26-events/solution/index.html','27-text/index.html',
  '28-storage/preference.html','29-feedback/validation-demo.html','30-guided/services.html',
  '30-guided/contact.html','31-recovery/starter/services.html','31-recovery/solution/services.html'];
const files = new Set([...pages, ...['duplicate','solution'].map(p=>`26-events/${p}/events.js`),
  '27-text/app.js','27-text/styles.css','30-guided/site-interactions.js','30-guided/styles.css',
  ...['starter','solution'].map(p=>`31-recovery/${p}/scripts/preferences.js`)]);
export async function startPreview() {
  const server = createServer(async (req,res) => {
    if (req.method !== 'GET') { res.writeHead(405,{Allow:'GET'}).end(); return; }
    const path = req.url.split('?')[0].slice(1);
    if (!path) {
      res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(`<!doctype html><html lang="en"><meta charset="utf-8"><title>DOM lab</title><h1>DOM lab</h1><ul>${pages.map(p=>`<li><a href="/${p}">${p}</a></li>`).join('')}</ul></html>`);
      return;
    }
    if (!files.has(path)) { res.writeHead(404).end('Not found'); return; }
    try {
      const body = await readFile(new URL(path,import.meta.url));
      const type = path.endsWith('.html')?'text/html':path.endsWith('.js')?'text/javascript':'text/css';
      res.writeHead(200,{'Content-Type':`${type}; charset=utf-8`,'Cache-Control':'no-store'}).end(body);
    } catch { res.writeHead(500).end('File unavailable'); }
  });
  await new Promise((resolve,reject)=>{ server.once('error',reject); server.listen(0,'127.0.0.1',resolve); });
  return {origin:`http://127.0.0.1:${server.address().port}`, close:()=>new Promise(resolve=>server.close(resolve))};
}
if (process.argv[1]===fileURLToPath(import.meta.url)) {
  const server=await startPreview(); console.log(`Open ${server.origin}/ — stop with Ctrl+C.`);
}
