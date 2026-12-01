(() => {
  const form = document.getElementById('contactForm');
  if (!form) return;
  const setError = (input, message) => {
    const error = document.querySelector(`[data-error-for="${input.id}"]`);
    if (!error) return;
    error.textContent = message;
    error.classList.toggle('is-visible', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
  };
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    let valid = true;
    form.querySelectorAll('input[required], textarea[required]').forEach((input) => {
      let message = '';
      if (!input.checkValidity()) message = input.validity.valueMissing ? 'This field is required.' : input.validity.typeMismatch ? 'Enter a valid email address.' : `Please enter at least ${input.minLength} characters.`;
      setError(input, message);
      if (message) valid = false;
    });
    if (!valid) { form.querySelector('[aria-invalid="true"]')?.focus(); return; }
    document.getElementById('contactStatus').textContent = 'Thank you. Your message passed validation; this demo does not send it to a server.';
    window.Harvest?.toast('Message validated. Connect a backend to send it to the Harvest team.');
    form.reset();
  });
  form.querySelectorAll('input, textarea').forEach((input) => input.addEventListener('input', () => setError(input, '')));
})();
