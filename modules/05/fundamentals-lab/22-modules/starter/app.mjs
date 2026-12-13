const hours = Number(document.querySelector('#hours').value);
const hourlyRate = Number(document.querySelector('#rate').value);

// Starting point reconstructed from the demonstration: the function
// depends on values read above and fixes the setup fee at forty dollars.
function calculateEstimate() {
  const laborCost = hours * hourlyRate;
  return 40 + laborCost;
}

const total = calculateEstimate();
document.querySelector('#estimate').textContent = `$${total}`;
