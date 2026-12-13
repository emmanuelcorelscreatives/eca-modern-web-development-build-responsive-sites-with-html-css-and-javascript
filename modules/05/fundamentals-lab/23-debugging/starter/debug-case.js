import { calculateQuote } from './estimator.js';

const actual = calculateQuote({ hours: 5, rush: false });
document.querySelector('#actual').textContent = `$${actual}`;
