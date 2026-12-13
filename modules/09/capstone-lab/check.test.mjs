import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { startPreview } from './preview.mjs';
const read=p=>readFile(new URL(p,import.meta.url),'utf8');

test('44 editorial comparison retains destinations and avoids invented form hooks',async()=>{
  for(const stage of ['starter','solution']){
    const home=await read(`riverside/${stage}/index.html`);
    assert.match(home,/href="contact.html"/);assert.match(home,/href="services.html"/);
    const contact=await read(`riverside/${stage}/contact.html`);assert.ok(!contact.includes('<form'));
  }
  const home=await read('riverside/solution/index.html');assert.match(home,/<a class="button" href="contact.html">Send a repair enquiry/);
  assert.match(home,/<a href="services.html">Explore repair services/);
});
test('48 local actual missing path and correction; 49 same-address switch, distinct stable IDs',async()=>{
  const p=await startPreview();
  try{
    assert.match(p.releases.earlier,/^[a-f0-9]{64}$/);assert.notEqual(p.releases.earlier,p.releases.intended);
    const original=await read('../../../project/site/contact.html');
    assert.equal(await (await fetch(p.origin+'/earlier/contact.html')).text(),original);
    const bad=await (await fetch(p.origin+'/link-starter/services.html')).text();
    const good=await (await fetch(p.origin+'/intended/services.html')).text();
    assert.equal(good,bad.replace('id="secondary-enquiry" href="contact.html"','id="secondary-enquiry" href="enquiry.html"'));
    assert.equal((await fetch(p.origin+'/link-starter/contact.html')).status,404);
    assert.equal((await fetch(p.origin+'/intended/enquiry.html')).status,200);
    const main=()=>fetch(p.origin+'/main/index.html');
    assert.equal((await main()).headers.get('x-practice-snapshot'),p.releases.intended);
    p.select('earlier');assert.equal((await main()).headers.get('x-practice-snapshot'),p.releases.earlier);
    assert.equal((await fetch(p.origin+'/main/contact.html')).status,200);
    assert.throws(()=>p.select('production'));assert.equal((await main()).headers.get('x-practice-snapshot'),p.releases.earlier);
    p.select('intended');assert.equal((await main()).headers.get('x-practice-snapshot'),p.releases.intended);
    assert.equal((await fetch(p.origin+'/main/contact.html')).status,404);
    assert.equal((await fetch(p.origin+'/main/enquiry.html',{method:'POST'})).status,405);
    assert.equal((await fetch(p.origin+'/source.json')).status,404);
  } finally {await p.close();}
});
test('47–48 local instructions link only to existing material, no fake host workflow',async()=>{
  const {stat}=await import('node:fs/promises');
  const files=['README.md','HANDOVER.md','evidence/index.md','evidence/checks.md','evidence/decisions.md'];
  for(const name of files){
    const text=await read(name);
    for(const [,link] of text.matchAll(/\[[^\]]*\]\(([^)]+)\)/g)){
      if(link.startsWith('http'))continue;
      const url=new URL(link.split('#')[0],new URL(name,import.meta.url));assert.ok(await stat(url));
    }
  }
  assert.match(await read('HANDOVER.md'),/No install\/build required/);
  assert.match(await read('evidence/checks.md'),/not run\/open/);
});
