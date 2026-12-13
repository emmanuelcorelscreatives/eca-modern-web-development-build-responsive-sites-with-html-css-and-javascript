import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { estimateQuote } from '../site/js/quote.mjs';
import { DEFAULTS, PREFERENCE_KEY, normalizePreferences, readPreferences, savePreferences, validateServices, selectServices } from '../site/js/catalogue.mjs';
import { startServer } from '../server.mjs';

for (const [hours, turnaround, total] of [
  [1, 'standard', 6500], [3, 'standard', 14500], [4, 'standard', 16900],
  [4, 'rush', 19900], [8, 'standard', 31300], [8, 'rush', 34300],
]) test(`quote ${hours} ${turnaround}: ${total} cents`, () => {
  const actual = estimateQuote({ hours, turnaround });
  assert.equal(actual.totalCents, total);
  assert.equal(actual.ok, true);
  assert.equal(actual.currency, 'USD');
  assert.equal(actual.totalCents, actual.bookingFeeCents + actual.laborCents - actual.discountCents + actual.rushFeeCents);
});
for (const request of [undefined, null, [], '4', 4]) test(`reject invalid request ${String(request)}`, () => {
  assert.deepEqual(estimateQuote(request), { ok: false, errorCode: 'INVALID_REQUEST' });
});
for (const hours of [undefined, null, '4', 0, 9, -1, 1.5, NaN, Infinity]) test(`reject hours ${String(hours)}`, () => {
  assert.deepEqual(estimateQuote({ hours, turnaround: 'standard' }), { ok: false, errorCode: 'INVALID_HOURS' });
});
test('invalid turnaround does not leak a price', () => assert.deepEqual(estimateQuote({ hours: 4, turnaround: 'same-day' }), { ok: false, errorCode: 'INVALID_TURNAROUND' }));
test('corrupt storage and invalid choices recover to defaults', () => {
  for (const value of ['{broken', 'null', '[]', '42', '{"spacing":"dense","sort":false}']) {
    const storage = { getItem: () => value };
    assert.deepEqual(readPreferences(() => storage), DEFAULTS);
  }
  assert.deepEqual(readPreferences(() => { throw new Error('denied'); }), DEFAULTS);
  assert.doesNotThrow(() => savePreferences(() => { throw new Error('denied'); }, DEFAULTS));
  let saved;
  savePreferences(() => ({ setItem: (key, value) => { assert.equal(key, PREFERENCE_KEY); saved = value; } }), { spacing: 'compact' });
  assert.equal(JSON.parse(saved).spacing, 'compact');
  assert.equal(normalizePreferences({ spacing: 'compact', unknown: 'x' }).unknown, undefined);
});
test('catalogue rejects malformed data, duplicates, unknown categories; accepts empty', async () => {
  const good = JSON.parse(await readFile(new URL('../site/data/services.json', import.meta.url)));
  assert.equal(validateServices(good).length, 3);
  assert.deepEqual(validateServices({ services: [] }), []);
  for (const value of [null, {}, { services: [null] }, { services: [{ ...good.services[0], name: null }] },
    { services: [good.services[0], good.services[0]] }, { services: [{ ...good.services[0], category: 'unknown' }] }]) {
    assert.equal(validateServices(value), null);
  }
  const original = structuredClone(good.services);
  assert.equal(selectServices(good.services, { category: 'care', sort: 'name' }).length, 2);
  assert.deepEqual(selectServices(good.services, { category: 'missing', sort: 'source' }), []);
  assert.deepEqual(good.services, original);
});
test('HTTP smoke: page, JS, JSON, missing link and POST rejection', async () => {
  const server = await startServer();
  try {
    for (const path of ['/', '/services.html', '/about.html', '/contact.html', '/js/quote.mjs', '/assets/styles.css', '/data/services.json', '/assets/garden.svg']) {
      const response = await fetch(server.origin + path);
      assert.equal(response.status, 200, path);
      assert.ok((await response.text()).length > 0);
    }
    assert.equal((await fetch(server.origin + '/service.html')).status, 404);
    assert.equal((await fetch(server.origin + '/contact.html', { method: 'POST' })).status, 405);
    assert.equal((await fetch(server.origin + '/package.json')).status, 404);
    assert.equal((await fetch(server.origin + '/.git/config')).status, 404);
    assert.equal((await fetch(server.origin + '/%2e%2e%2fpackage.json')).status, 404);
  } finally { await server.close(); }
});
test('examples index starts on a separate loopback port and links to existing labs', async () => {
  const site = await startServer();
  const examples = await startServer('examples');
  try {
    assert.notEqual(site.origin, examples.origin);
    const response = await fetch(examples.origin);
    assert.equal(response.status, 200);
    const links = [...(await response.text()).matchAll(/href="([^"]+)"/g)];
    assert.equal(links.length, 12);
    for (const [, href] of links) assert.equal((await fetch(new URL(href, examples.origin))).status, 200, href);
  } finally { await Promise.all([site.close(), examples.close()]); }
});
