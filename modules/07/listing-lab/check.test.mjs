import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { validateServices } from './services-data.js';
import { serviceFixture } from './service-fixture.js';
import { serviceConfig } from './service-config.js';
import { startPreview } from './preview.mjs';

test('L36 original shape, defaults, empty acceptance and whole-list rejection', () => {
  assert.deepEqual(serviceConfig, { mode: 'fixture', endpoint: '' });
  assert.deepEqual(validateServices(serviceFixture).map(row => row.name), ['Garden care', 'Home cleaning']);
  assert.deepEqual(validateServices({ services: [] }), []);
  for (const body of [{}, { services: [null] }, { services: [{ id: 'x', name: null, summary: 'x' }] },
    { services: [{ id: 'x', name: 'X', summary: ' ' }] },
    { services: [...serviceFixture.services, { ...serviceFixture.services[0], id: ' garden-care ' }] }]) {
    assert.throws(() => validateServices(body));
  }
});
test('L36 known files served; missing endpoint remains missing; POST unsupported', async () => {
  const site = await startPreview();
  try {
    const response = await fetch(`${site.origin}/services.html`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /<section aria-labelledby="service-list-heading">/);
    assert.match(html, /id="service-list"/);
    for (const file of ['listing.css', 'service-config.js', 'service-fixture.js', 'services-data.js', 'services.js']) {
      const reply = await fetch(`${site.origin}/${file}`);
      assert.equal(reply.status, 200);
      assert.equal(await reply.text(), await readFile(new URL(file, import.meta.url), 'utf8'));
    }
    assert.equal((await fetch(`${site.origin}/missing-services.json`)).status, 404);
    assert.equal((await fetch(`${site.origin}/`, { method: 'POST' })).status, 404);
  } finally { await site.close(); }
});
