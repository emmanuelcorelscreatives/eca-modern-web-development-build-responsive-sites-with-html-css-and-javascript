export function estimate(units) {
  const serviceSubtotal = units * 40;
  const discount = units >= 10 ? serviceSubtotal * 0.1 : 0;
  return 100 + serviceSubtotal - discount;
}
