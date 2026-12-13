import { calculateEstimate } from './estimate.mjs';

const hours = Number(document.querySelector('#hours').value);
const hourlyRate = Number(document.querySelector('#rate').value);
const total = calculateEstimate({ hours, hourlyRate, setupFee: 40 });
document.querySelector('#estimate').textContent = `$${total}`;
