import test from 'node:test';
import assert from 'node:assert/strict';
const { estimate } = await import(process.env.CHALLENGE_STARTER === '1' ? './starter.mjs' : './solution.mjs');

const validCases = [
  ['one unit is allowed', 1, 140],
  ['ordinary three-unit quote', 3, 220],
  ['nine units has no discount', 9, 460],
  ['ten units qualifies for discount', 10, 460],
  ['eleven units qualifies for discount', 11, 496],
  ['one hundred units is allowed', 100, 3700],
];

for (const [name, units, expected] of validCases) {
  test(name, () => {
    assert.equal(estimate(units), expected);
  });
}

const invalidCases = [
  ['zero units', 0],
  ['negative units', -1],
  ['fractional units', 2.5],
  ['text instead of a number', '10'],
  ['not-a-number input', NaN],
  ['infinite input', Infinity],
  ['above the maximum', 101],
];

for (const [name, units] of invalidCases) {
  test(`reject ${name}`, () => {
    assert.throws(() => estimate(units), {
      name: 'RangeError',
      message: 'units must be an integer from 1 to 100',
    });
  });
}
