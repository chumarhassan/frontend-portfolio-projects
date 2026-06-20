// Contact form validation (contact.html only)
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm') || document.getElementById('contact-form');
  if (!form) return;

  function translate(key, fallback) {
    return typeof t === 'function' ? t(key) : fallback;
  }

  function validate(field) {
    const group = field.closest('.form-group');
    const msg = group?.querySelector('.error-msg, .form-error');
    let valid = true;

    if (field.required && !field.value.trim()) {
      group?.classList.add('error');
      if (msg) msg.textContent = translate('form_required', 'This field is required.');
      valid = false;
    } else if (
      field.type === 'email' &&
      field.value &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)
    ) {
      group?.classList.add('error');
      if (msg) msg.textContent = translate('form_invalid_email', 'Please enter a valid email address.');
      valid = false;
    } else {
      group?.classList.remove('error');
      if (msg) msg.textContent = '';
    }

    return valid;
  }

  form.querySelectorAll('input, select, textarea').forEach(field => {
    field.addEventListener('blur', () => validate(field));
    field.addEventListener('input', () => validate(field));
  });

  form.addEventListener('submit', event => {
    event.preventDefault();
    const fields = form.querySelectorAll('input, select, textarea');
    const allValid = [...fields].every(field => validate(field));

    if (!allValid) return;

    const btn = form.querySelector('button[type="submit"]');
    if (btn) {
      btn.textContent = translate('form_message_sent', 'Message Sent!');
      btn.style.background = 'var(--clr-primary-500)';
      btn.disabled = true;
    }

    const success = form.querySelector('.form-success');
    if (success) {
      success.style.display = 'flex';
    }
  });
});
