/* ============================================================
   contact.js
   Shared script for contact.html
   Built collaboratively by the group.
   Feature: Full client-side form validation
     - required fields checked
     - email validated with a regular expression
     - coloured inline error messages (no alert())
   ============================================================ */

// Tests whether a string looks like a valid email address
function isValidEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email.trim());
}

// Removes any previously shown error message under a given field
function clearFieldError(field) {
  field.classList.remove('invalid-field');
  const existing = field.parentElement.querySelector('.field-error');
  if (existing) existing.remove();
}

// Inserts a red error message directly beneath the given field
function showFieldError(field, message) {
  clearFieldError(field);
  field.classList.add('invalid-field');
  const errorEl = document.createElement('span');
  errorEl.className = 'field-error';
  errorEl.textContent = message;
  field.insertAdjacentElement('afterend', errorEl);
}

// Removes any leftover success banner from a previous submit attempt
function clearSuccessBanner(form) {
  const banner = form.querySelector('.form-success');
  if (banner) banner.remove();
}

// Shows a green confirmation banner at the top of the form
function showSuccessBanner(form) {
  clearSuccessBanner(form);
  const banner = document.createElement('p');
  banner.className = 'form-success';
  banner.textContent = 'Thanks! Your message looks good and is ready to send.';
  form.prepend(banner);
}

// Validates the full name field: must not be empty
function validateName(nameField) {
  const value = nameField.value.trim();
  if (value === '') {
    showFieldError(nameField, 'Full name is required.');
    return false;
  }
  clearFieldError(nameField);
  return true;
}

// Validates the email field: required + must match email regex
function validateEmailField(emailField) {
  const value = emailField.value.trim();
  if (value === '') {
    showFieldError(emailField, 'Email is required.');
    return false;
  }
  if (!isValidEmail(value)) {
    showFieldError(emailField, 'Please enter a valid email address (e.g. name@example.com).');
    return false;
  }
  clearFieldError(emailField);
  return true;
}

// Validates the message textarea: must not be empty
function validateMessage(textareaField) {
  const value = textareaField.value.trim();
  if (value === '') {
    showFieldError(textareaField, 'Please enter a message before sending.');
    return false;
  }
  clearFieldError(textareaField);
  return true;
}

// Wires up validation to the contact form once the DOM is ready
document.addEventListener('DOMContentLoaded', function () {
  const form = document.querySelector('main form');
  if (!form) return;

  const nameField = form.querySelector('#name');
  const emailField = form.querySelector('#email');
  const messageField = form.querySelector('#textarea');

  // Validate a single field as the user leaves it (better UX than only on submit)
  nameField.addEventListener('blur', () => validateName(nameField));
  emailField.addEventListener('blur', () => validateEmailField(emailField));
  messageField.addEventListener('blur', () => validateMessage(messageField));

  // Full validation on submit; block submission if anything fails
  form.addEventListener('submit', function (event) {
    event.preventDefault(); // no backend, so we never actually submit

    const isNameValid = validateName(nameField);
    const isEmailValid = validateEmailField(emailField);
    const isMessageValid = validateMessage(messageField);

    if (isNameValid && isEmailValid && isMessageValid) {
      showSuccessBanner(form);
    } else {
      clearSuccessBanner(form);
    }
  });

  // Clear the error styling/message as soon as the user starts fixing a field
  form.addEventListener('input', function (event) {
    if (event.target.matches('#name, #email, #textarea')) {
      clearFieldError(event.target);
    }
  });
});
