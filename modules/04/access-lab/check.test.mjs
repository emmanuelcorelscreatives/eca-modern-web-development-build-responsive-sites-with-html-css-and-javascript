import test from 'node:test';
import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { startPreview } from './preview.mjs';

test('all new practice HTML/CSS files served byte-exact, form actions blocked and POST unsupported', async () => {
  const preview = await startPreview();
  try {
    for (const entry of await readdir(new URL('./', import.meta.url), { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      for (const name of await readdir(new URL(`./${entry.name}/`, import.meta.url))) {
        const path = `${entry.name}/${name}`;
        const reply = await fetch(`${preview.origin}/${path}`);
        assert.equal(reply.status, 200, path);
        assert.equal(reply.headers.get('content-security-policy'), "form-action 'none'");
        assert.equal(await reply.text(), await readFile(new URL(path, import.meta.url), 'utf8'));
      }
    }
    assert.equal((await fetch(`${preview.origin}/enquiries`, { method: 'POST', body: 'nothing' })).status, 405);
    assert.equal((await fetch(`${preview.origin}/enquiries`)).status, 404);
  } finally { await preview.close(); }
});
