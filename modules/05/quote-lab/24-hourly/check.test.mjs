import test from 'node:test';
import assert from 'node:assert/strict';
import { estimateQuote } from './quote.mjs';

test('fixed booking fee and labor-only discount either side of four hours', () => {
  for (const [hours, turnaround, discountCents, totalCents] of [
    [1, 'standard', 0, 6500], [3, 'standard', 0, 14500],
    [4, 'standard', 1600, 16900], [4, 'rush', 1600, 19900],
    [5, 'standard', 2000, 20500], [8, 'standard', 3200, 31300],
  ]) {
    const quote = estimateQuote({ hours, turnaround });
    assert.equal(quote.ok, true);
    assert.equal(quote.discountCents, discountCents);
    assert.equal(quote.totalCents, totalCents);
  }
  assert.deepEqual(estimateQuote({ hours: 4, turnaround: 'rush' }), {
    ok: true, currency: 'USD', bookingFeeCents: 2500, laborCents: 16000,
    subtotalCents: 18500, discountCents: 1600, rushFeeCents: 3000, totalCents: 19900,
  });
});

test('guards stop before pricing in request → hours → turnaround order', () => {
  for (const value of [undefined, null, 4, []]) {
    assert.deepEqual(estimateQuote(value), { ok: false, errorCode: 'INVALID_REQUEST' });
  }
  for (const hours of [undefined, 0, 9, 2.5, '4', NaN, Infinity]) {
    assert.deepEqual(estimateQuote({ hours, turnaround: 'same-day' }), { ok: false, errorCode: 'INVALID_HOURS' });
  }
  for (const turnaround of [undefined, 'same-day', 'Rush']) {
    assert.deepEqual(estimateQuote({ hours: 4, turnaround }), { ok: false, errorCode: 'INVALID_TURNAROUND' });
  }
});
