export function estimate(units) {
  if (!Number.isInteger(units) || units < 1 || units > 100) {
    throw new RangeError('units must be an integer from 1 to 100');
  }

  const serviceSubtotal = units * 40;
  const discount = units >= 10 ? serviceSubtotal * 0.1 : 0;
  return 100 + serviceSubtotal - discount;
}
