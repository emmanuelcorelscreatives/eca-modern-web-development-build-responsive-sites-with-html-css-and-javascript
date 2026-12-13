import test from 'node:test';
import assert from 'node:assert/strict';
import { startPreview } from './preview.mjs';
import { startPreview as quality } from '../../08/quality-lab/preview.mjs';
import { readFile } from 'node:fs/promises';

test('response case status/body contracts and restricted preview', async () => {
  const p = await startPreview({slow:10});
  try {
    for (const [kind,code,body] of [['normal',200,[{name:'Website refresh'},{name:'Site maintenance'}]],['empty',200,[]],['slow',200,[{name:'Outdated offer'}]],['http',503,{message:'Service temporarily unavailable'}],['slow-http',503,{message:'Service temporarily unavailable'}]]) {
      const r = await fetch(`${p.origin}/services?case=${kind}`);
      assert.equal(r.status,code); assert.deepEqual(await r.json(),body);
    }
    for (const path of ['/32-trace/','/33-states/','/34-refresh/','/35-validation/']) assert.equal((await fetch(p.origin+path)).status,200);
    for (const path of ['/package.json','/source.json','/.git/config','/services?case=unknown']) assert.ok((await fetch(p.origin+path)).status>=400);
    assert.equal((await fetch(p.origin+'/',{method:'POST'})).status,405);
  } finally { await p.close(); }
});
test('lesson 33 populated/empty/error use same JSON URL with distinct HTTP semantics', async () => {
  for (const state of ['populated','empty','error']) {
    const p = await startPreview({state});
    try {
      const r = await fetch(p.origin+'/33-states/services.json');
      assert.equal(r.status,state==='error'?503:200);
      const value = await r.json();
      if (state!=='error') assert.equal(value.services.length,state==='empty'?0:2);
    } finally { await p.close(); }
  }
});
test('lesson 40 comparison changes dimensions only, same existing illustration bytes', async () => {
  const base=await readFile(new URL('../../08/quality-lab/40-layout/baseline.html',import.meta.url),'utf8');
  const fixed=await readFile(new URL('../../08/quality-lab/40-layout/solution.html',import.meta.url),'utf8');
  assert.equal(fixed,base.replace('src="/hero.svg"','src="/hero.svg" width="960" height="480"'));
  const p=await quality({heroDelay:5});
  try {
    const r=await fetch(p.origin+'/hero.svg'); assert.equal(r.status,200);
    const bytes=Buffer.from(await r.arrayBuffer());
    assert.deepEqual(bytes,await readFile(new URL('../../../project/site/assets/garden.svg',import.meta.url)));
    assert.equal((await fetch(p.origin+'/package.json')).status,404);
  } finally {await p.close();}
});
