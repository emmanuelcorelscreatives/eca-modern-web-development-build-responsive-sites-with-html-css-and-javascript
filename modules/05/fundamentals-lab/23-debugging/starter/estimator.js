export function calculateQuote({ hours, rush }) {
  let total = 120;

  for (let hour = 1; hour <= hours; hour += 1) {
    const hourlyRate = hour >= 5 ? 65 : 80;
    total += hourlyRate;
  }
  if (rush) {
    total *= 1.25;
  }
  return Math.round(total);
}
