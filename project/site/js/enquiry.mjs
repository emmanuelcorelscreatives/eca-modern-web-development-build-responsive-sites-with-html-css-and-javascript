const form = document.querySelector('#enquiry');
const status = document.querySelector('#enquiry-status');
const fields = [...form.querySelectorAll('input, select, textarea')];
const services = new Set(['planning', 'maintenance', 'planting']);
const checks = {
  name: field => !field.value.trim() && 'Enter a practice name.',
  email: field => !field.value || !field.validity.valid ? 'Enter an email like learner@example.test.' : '',
  service: field => !services.has(field.value) && 'Choose a garden service.',
  details: field => field.value.trim().length < 10 && 'Enter at least 10 characters about the work.',
};

function showError(field, message = '') {
  const error = document.querySelector(`#${field.id}-error`);
  const description = new Set((field.getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean));
  error.textContent = message;
  error.hidden = !message;
  if (message) {
    description.add(error.id);
    field.setAttribute('aria-invalid', 'true');
  } else {
    description.delete(error.id);
    field.removeAttribute('aria-invalid');
  }
  if (description.size) field.setAttribute('aria-describedby', [...description].join(' '));
  else field.removeAttribute('aria-describedby');
}

function validate(field) {
  const message = checks[field.name](field) || '';
  showError(field, message);
  return !message;
}
form.addEventListener('input', event => {
  const field = event.target;
  if (fields.includes(field) && field.hasAttribute('aria-invalid')) validate(field);
  status.textContent = '';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const invalid = fields.filter(field => !validate(field));
  if (invalid.length > 0) {
    status.textContent = `Correct ${invalid.length} ${invalid.length === 1 ? 'field' : 'fields'} marked with an error.`;
    invalid[0].focus();
    return;
  }
  status.textContent = 'Enquiry checked locally. Nothing was sent or saved.';
});
form.noValidate = true;
form.hidden = false;
