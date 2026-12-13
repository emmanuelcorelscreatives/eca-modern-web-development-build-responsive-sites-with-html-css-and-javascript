export function calculateEstimate({ hours, hourlyRate, setupFee }) {
  const laborCost = hours * hourlyRate;
  return setupFee + laborCost;
}
