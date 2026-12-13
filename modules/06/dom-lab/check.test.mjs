import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { startPreview } from './preview.mjs';
const read = p=>readFile(new URL(p,import.meta.url),'utf8');
test('31: solution differs from starter only in guarded loading, same layout and key',async()=>{
  assert.equal(await read('31-recovery/starter/services.html'),await read('31-recovery/solution/services.html'));
  const solution=await read('31-recovery/solution/scripts/preferences.js');
  const starter=await read('31-recovery/starter/scripts/preferences.js');
  const before=s=>s.slice(0,s.indexOf('function loadPreferences()'));
  const after=s=>s.slice(s.indexOf('function applyPreferences'));
  assert.equal(before(solution),before(starter)); assert.equal(after(solution),after(starter));
  assert.match(solution,/business-site\.preferences/); assert.match(starter,/return JSON.parse\(storedValue\)/);
});
test('preview serves all 9 learner pages and only their exact local dependencies',async()=>{
  const p=await startPreview();
  try {
    const index=await (await fetch(p.origin)).text();
    const links=[...index.matchAll(/href="([^"]+)"/g)].map(x=>x[1]); assert.equal(links.length,9);
    for (const path of links) {
      const r=await fetch(p.origin+path); assert.equal(r.status,200,path);
      const html=await r.text();
      for (const [,relative] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
        if(relative.startsWith('#'))continue;
        const resource=await fetch(new URL(relative,p.origin+path)); assert.equal(resource.status,200,relative);
      }
    }
    assert.equal((await fetch(p.origin+'/source.json')).status,404);
    assert.equal((await fetch(p.origin+'/30-guided/contact.html',{method:'POST'})).status,405);
  } finally {await p.close();}
});
test('cumulative resource map pins every original and companion file without duplicate paths',async()=>{
  const {createHash}=await import('node:crypto');
  const map=JSON.parse(await read('../../../RESOURCE-MAP.json'));
  const entries=[...map.originalResources,...map.independentCompanions.flatMap(c=>c.files), ...map.supplementalIntegratedRoute.files, ...map.independentLessonLinks];
  assert.equal(map.originalResources.length,86); assert.equal(new Set(entries.map(e=>e.path)).size,entries.length);
  for(const e of entries){
    const bytes=await readFile(new URL('../../../'+e.path,import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'),e.sha256,e.path);
  }
});
