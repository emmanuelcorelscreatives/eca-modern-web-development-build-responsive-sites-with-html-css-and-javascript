import test from 'node:test';
import assert from 'node:assert/strict';
import { startExample } from '../server.js';

test('local acknowledgement is separate from native browser validation', async () => {
  const site = await startExample();
  try {
    for (const [body, status, message] of [
      [JSON.stringify({ name: ' Maya ', email: 'maya@example.com', message: "I'd like a three-page site." }), 200, 'Enquiry received, Maya.'],
      [JSON.stringify({ name: 'Maya', email: '', message: 'Request' }), 400, 'Complete all fields.'],
      ['{', 400, 'Invalid enquiry.'],
      // Original server tests nonblank strings, not email grammar.
      [JSON.stringify({ name: 'Maya', email: 'not-an-email', message: 'Request' }), 200, 'Enquiry received, Maya.'],
      ['x'.repeat(9000), 413, 'Enquiry is too large.'],
    ]) {
      const response = await fetch(`${site.origin}/enquiries`, { method: 'POST', body });
      assert.equal(response.status, status);
      assert.equal((await response.json()).message, message);
    }
    assert.equal((await fetch(`${site.origin}/enquiry.html?service=website-design`)).status, 200);
    assert.equal((await fetch(`${site.origin}/enquiries`)).status, 404);
  } finally { await site.close(); }
});
