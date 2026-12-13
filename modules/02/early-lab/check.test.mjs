import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { startPreview } from './preview.mjs';

async function files(dir, prefix = '') {
  const paths = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = prefix + entry.name;
    if (entry.isDirectory()) paths.push(...await files(new URL(`${entry.name}/`, dir), `${path}/`));
    else paths.push(path);
  }
  return paths;
}

test('all new HTML, CSS and SVG bytes resolve via loopback and every cited file/fragment exists apart from the seeded missing image', async () => {
  const root = new URL('./', import.meta.url);
  const names = (await files(root)).filter(path => /\.(html|css|svg)$/.test(path));
  const server = await startPreview();
  try {
    assert.deepEqual(await (await fetch(server.origin)).arrayBuffer(),
      await (await fetch(`${server.origin}/06-cedar-stone/index.html`)).arrayBuffer());
    for (const path of names) {
      const reply = await fetch(`${server.origin}/${path}`);
      assert.equal(reply.status, 200, path);
      const text = await reply.text();
      assert.equal(text, await readFile(new URL(path, root), 'utf8'));
      for (const [, ref] of path.endsWith('.html') ? text.matchAll(/(?:href|src)="([^"]+)"/g) : []) {
        if (ref.startsWith('mailto:')) continue;
        const target = new URL(ref, `${server.origin}/${path}`);
        assert.equal(target.origin, server.origin, ref);
        const linked = await fetch(target);
        if (ref === 'missing-service-photo.jpg') {
          assert.equal(path, '05-inspect/devtools-practice.html');
          assert.equal(linked.status, 404); // This is the HTTP preview, not file://.
          continue;
        }
        assert.equal(linked.status, 200, `${path} -> ${ref}`);
        if (target.hash) assert.ok((await linked.text()).includes(`id="${target.hash.slice(1)}"`), ref);
      }
    }
    assert.equal((await fetch(`${server.origin}/no-such-page.html`)).status, 404);
    assert.equal((await fetch(`${server.origin}/`, { method: 'POST' })).status, 405);
  } finally { await server.close(); }
});

test('L07 three exact original pages remain seeded, including the two destination pages', async () => {
  for (const name of ['index.html', 'services.html', 'contact.html']) {
    const page = await readFile(new URL(`./07-coastline/${name}`, import.meta.url), 'utf8');
    const nav = page.match(/<nav[^>]*>[\s\S]*?<\/nav>/)[0];
    assert.match(nav, /href="index\.html">Home<\/a>/);
    assert.match(nav, /href="services\.html">More<\/a>/);
    assert.doesNotMatch(nav, /href="services\.html">Services<\/a>/);
  }
});
