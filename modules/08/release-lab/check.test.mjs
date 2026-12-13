import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { startPreview, prefix } from './preview.mjs';

async function paths(root, path = '') {
  const result = [];
  for (const entry of await readdir(new URL(path, root), { withFileTypes: true })) {
    const name = `${path}${entry.name}`;
    if (entry.isDirectory()) result.push(...await paths(root, `${name}/`));
    else result.push(name);
  }
  return result.sort();
}

test('prefix preview serves every static candidate member byte-exact, not a domain-root fallback', async () => {
  const preview = await startPreview();
  try {
    const root = new URL('../../../project/site/', import.meta.url);
    for (const path of await paths(root)) {
      const response = await fetch(`${preview.origin}${prefix}${path}`);
      assert.equal(response.status, 200, path);
      assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(new URL(path, root)));
      if (path.endsWith('.html') || path.endsWith('.mjs')) {
        const text = await readFile(new URL(path, root), 'utf8');
        for (const match of text.matchAll(/(?:href|src)="([^"#]+)"|fetch\('([^']+)'/g)) {
          const target = new URL(match[1] ?? match[2], `${preview.origin}${prefix}${path}`);
          assert.ok(target.pathname.startsWith(prefix), target.href);
        }
      }
    }
    for (const path of ['/', '/index.html', '/services.html', `${prefix}service.html`, `${prefix}missing.svg`]) {
      assert.equal((await fetch(`${preview.origin}${path}`)).status, 404, path);
    }
    assert.equal((await fetch(`${preview.origin}${prefix}`, { method: 'POST' })).status, 404);
  } finally { await preview.close(); }
});
