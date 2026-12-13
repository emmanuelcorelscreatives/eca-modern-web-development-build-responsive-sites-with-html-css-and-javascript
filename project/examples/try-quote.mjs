import { estimateQuote } from '../site/js/quote.mjs';

console.log('one hour standard:', estimateQuote({ hours: 1, turnaround: 'standard' }).totalCents);
console.log('four hours standard:', estimateQuote({ hours: 4, turnaround: 'standard' }).totalCents);
console.log('four hours rush:', estimateQuote({ hours: 4, turnaround: 'rush' }).totalCents);
console.log('eight hours standard:', estimateQuote({ hours: 8, turnaround: 'standard' }).totalCents);

console.log('zero hours:', estimateQuote({ hours: 0, turnaround: 'standard' }).errorCode);
console.log('nine hours:', estimateQuote({ hours: 9, turnaround: 'standard' }).errorCode);
console.log('text hours:', estimateQuote({ hours: '4', turnaround: 'standard' }).errorCode);
console.log('unknown turnaround:', estimateQuote({ hours: 4, turnaround: 'same-day' }).errorCode);
console.log('missing request:', estimateQuote().errorCode);

console.log('four hours rush breakdown:', JSON.stringify(estimateQuote({ hours: 4, turnaround: 'rush' })));
