import test from 'node:test';
import assert from 'node:assert/strict';
import { estimatePages } from '../estimator.js';

test('three pages cost 19000 cents', () => {
  // Independent expected amount: $120 + $35 + $35 = $190.
  assert.equal(estimatePages(3), 19000);
});

test('one page costs the starting price', () => {
  assert.equal(estimatePages(1), 12000);
});

test('zero, fractional, and string page counts do not produce a quote', () => {
  for (const value of [0, 1.5, '3']) {
    assert.throws(() => estimatePages(value), RangeError);
  }
});
