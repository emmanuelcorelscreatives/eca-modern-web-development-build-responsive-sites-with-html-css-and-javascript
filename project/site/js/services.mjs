import { estimateQuote } from './quote.mjs';
import { readPreferences, savePreferences, selectServices, validateServices } from './catalogue.mjs';

const listing = document.querySelector('[data-listing]');
const list = document.querySelector('#service-list');
const status = document.querySelector('#listing-status');
const refresh = document.querySelector('#refresh');
const cancel = document.querySelector('#cancel');
const controls = ['category', 'sort', 'spacing'].map(id => document.getElementById(id));
const storage = () => localStorage;
let preferences = readPreferences(storage);
let services = null;
let pending;
let feedback = '';

for (const control of controls) control.value = preferences[control.id];
// Persist repaired defaults if possible, not the malformed value.
savePreferences(storage, preferences);

function render() {
  listing.dataset.spacing = preferences.spacing;
  const visible = selectServices(services ?? [], preferences);
  const fragment = document.createDocumentFragment();
  for (const service of visible) {
    const card = document.createElement('li');
    const name = document.createElement('h3');
    const summary = document.createElement('p');
    name.textContent = service.name;
    summary.textContent = service.summary;
    card.append(name, summary);
    fragment.append(card);
  }
  list.replaceChildren(fragment);
  const count = services === null ? 'No catalogue available yet.' : services.length === 0 ? 'The catalogue is empty.' :
    visible.length === 0 ? 'No services match this category.' : `Showing ${visible.length} of ${services.length} services.`;
  status.textContent = [feedback, count].filter(Boolean).join(' ');
}

function setBusy(busy) {
  // Keep focus on the initiating control. The handlers also check pending.
  refresh.setAttribute('aria-disabled', String(busy));
  cancel.setAttribute('aria-disabled', String(!busy));
}
async function load() {
  if (pending) return;
  const request = new AbortController();
  pending = request;
  setBusy(true);
  feedback = services === null ? 'Loading catalogue…' : 'Updating catalogue…';
  status.textContent = feedback;
  try {
    // Relative to the page, so the same files work under a static hosting prefix.
    const reply = await fetch('./data/services.json', { signal: request.signal });
    if (!reply.ok) throw new Error(`HTTP ${reply.status}`);
    const result = validateServices(await reply.json());
    if (!result) throw new Error('Unexpected catalogue data');
    if (pending !== request) return;
    services = result;
    feedback = '';
  } catch {
    if (pending !== request) return;
    feedback = 'Catalogue update failed. Try refreshing.';
  } finally {
    if (pending === request) {
      pending = undefined;
      setBusy(false);
      render();
    }
  }
}

refresh.addEventListener('click', load);
cancel.addEventListener('click', () => {
  if (!pending) return;
  const request = pending;
  pending = undefined;
  request.abort();
  feedback = 'Catalogue request cancelled.';
  setBusy(false);
  render();
});
for (const control of controls) control.addEventListener('change', () => {
  preferences = { ...preferences, [control.id]: control.value };
  savePreferences(storage, preferences);
  render();
});
listing.hidden = false;
void load();

const quote = document.querySelector('#quote-form');
const result = document.querySelector('#quote-result');
const money = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
quote.addEventListener('submit', event => {
  event.preventDefault();
  const estimate = estimateQuote({ hours: quote.elements.hours.valueAsNumber, turnaround: quote.elements.turnaround.value });
  result.textContent = estimate.ok ? `Estimated total: ${money.format(estimate.totalCents / 100)} USD.` : 'Enter valid hours and turnaround.';
});
quote.addEventListener('input', () => { result.textContent = ''; });
quote.addEventListener('change', () => { result.textContent = ''; });
document.querySelector('[data-quote]').hidden = false;
