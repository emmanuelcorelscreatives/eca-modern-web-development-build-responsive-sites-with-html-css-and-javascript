import { createServer } from 'node:http';
import { readFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { createInterface } from 'node:readline';

const siteRoot = new URL('../../../project/site/', import.meta.url);
const allowedTypes = { html:'text/html', css:'text/css', mjs:'text/javascript', json:'application/json', svg:'image/svg+xml' };
async function snapshot(root, prefix='') {
  const files = new Map();
  const entries = await readdir(root, {withFileTypes:true});
  for (const entry of entries.sort((a,b)=>a.name.localeCompare(b.name))) {
    if (!/^[a-z0-9][a-z0-9.-]*$/.test(entry.name)) throw new Error('Unexpected practice path');
    const name=prefix+entry.name;
    if (entry.isDirectory()) {
      for(const [key,body] of await snapshot(new URL(entry.name+'/',root),name+'/')) files.set(key,body);
    } else if (entry.isFile() && allowedTypes[entry.name.split('.').at(-1)]) {
      files.set(name,await readFile(new URL(entry.name,root)));
    } else throw new Error('Unexpected practice file');
  }
  return files;
}
function identity(files) {
  const hash=createHash('sha256');
  for(const [name,bytes] of [...files].sort(([a],[b])=>a.localeCompare(b))) {
    hash.update(JSON.stringify([name,bytes.length,createHash('sha256').update(bytes).digest('hex')])+'\n');
  }
  return hash.digest('hex');
}
function linkExercise(site, href) {
  const files=new Map(site);
  // This separate sample uses enquiry.html, exactly as in L48. Do not rename the reference site.
  for(const [name,body] of site) {
    if(name.endsWith('.html')) {
      const text=body.toString().replaceAll('href="./contact.html"','href="./enquiry.html"');
      files.set(name==='contact.html'?'enquiry.html':name,Buffer.from(text));
    }
  }
  files.delete('contact.html');
  const services=files.get('services.html').toString();
  if(!services.includes('</main>')) throw new Error('Missing services section');
  files.set('services.html',Buffer.from(services.replace('</main>',`<p><a id="secondary-enquiry" href="${href}">Ask about a garden project</a></p>\n</main>`)));
  return files;
}
export async function startPreview() {
  const earlier=await snapshot(siteRoot);
  const intended=linkExercise(earlier,'enquiry.html');
  const starter=linkExercise(earlier,'contact.html');
  const variants=new Map([['/earlier/',earlier],['/intended/',intended],['/link-starter/',starter],
    ['/riverside-starter/',await snapshot(new URL('./riverside/starter/',import.meta.url))],
    ['/riverside-solution/',await snapshot(new URL('./riverside/solution/',import.meta.url))]]);
  const releases={earlier:identity(earlier),intended:identity(intended)};
  let active='intended';
  function select(name) {
    if(!Object.hasOwn(releases,name)) throw new Error('Choose earlier or intended.');
    active=name;
  }
  const index='<!doctype html><html lang="en"><meta charset="utf-8"><title>Capstone review lab</title><h1>Capstone review lab</h1><ul>'+
    [...variants.keys(),'/main/'].map(path=>`<li><a href="${path}">${path}</a></li>`).join('')+'</ul><p>Local practice only; no deployed site or receiving service.</p>';
  const server=createServer((req,res)=>{
    if(req.method!=='GET'){res.writeHead(405,{Allow:'GET'}).end();return;}
    const url=req.url.split('?')[0];
    if(url==='/'){res.writeHead(200,{'Content-Type':'text/html; charset=utf-8'}).end(index);return;}
    const root='/'+url.split('/')[1]+'/';
    const source=root==='/main/'?variants.get(`/${active}/`):variants.get(root);
    const path=url.slice(root.length)||'index.html';
    const body=source?.get(path);
    if(!body){res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8','Cache-Control':'no-store'}).end('Not found');return;}
    res.writeHead(200,{'Content-Type':`${allowedTypes[path.split('.').at(-1)]}; charset=utf-8`,
      'Cache-Control':'no-store','X-Practice-Snapshot':root==='/main/'?releases[active]:identity(source)}).end(body);
  });
  await new Promise((resolve,reject)=>{server.once('error',reject);server.listen(0,'127.0.0.1',resolve);});
  return {origin:`http://127.0.0.1:${server.address().port}`,releases,select,close:()=>new Promise(resolve=>server.close(resolve))};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
  const p=await startPreview();
  const lines=createInterface({input:process.stdin,terminal:false});
  console.log(`Open ${p.origin}/; the local main address is ${p.origin}/main/`);
  console.log(`Snapshots (local only):\n  earlier  ${p.releases.earlier}\n  intended ${p.releases.intended}`);
  console.log('Initially main serves intended. In this terminal type earlier or intended and press Enter. Ctrl+C to stop.');
  lines.on('line',line=>{try{const name=line.trim();p.select(name);console.log(`Main now serves ${name} ${p.releases[name]}`);}catch(error){console.log(error.message);}});
}
