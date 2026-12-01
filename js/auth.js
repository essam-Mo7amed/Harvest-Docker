(() => {
  const setError = (input, message) => {
    const error = document.querySelector(`[data-error-for="${input.id}"]`);
    if (!error) return;
    error.textContent = message;
    error.classList.toggle('is-visible', Boolean(message));
    input.setAttribute('aria-invalid', String(Boolean(message)));
  };
  const validate = (form) => {
    let valid = true;
    form.querySelectorAll('input[required]').forEach((input) => {
      let message = '';
      if (input.type === 'checkbox' && !input.checked) message = 'Please confirm you understand account creation is a demo.';
      else if (!input.checkValidity()) message = input.validity.valueMissing ? 'This field is required.' : input.validity.typeMismatch ? 'Enter a valid email address.' : `Please enter at least ${input.minLength} characters.`;
      setError(input, message);
      if (message) valid = false;
    });
    const password = form.querySelector('#registerPassword');
    const confirmation = form.querySelector('#registerConfirm');
    if (password && confirmation && confirmation.value !== password.value) {
      setError(confirmation, 'Passwords do not match.'); valid = false;
    }
    return valid;
  };
  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-password-toggle]').forEach((button) => {
      button.addEventListener('click', () => {
        const input = document.getElementById(button.dataset.passwordToggle);
        if (!input) return;
        const reveal = input.type === 'password';
        input.type = reveal ? 'text' : 'password';
        button.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
        const icon = button.querySelector('i');
        icon?.classList.toggle('fa-eye', !reveal); icon?.classList.toggle('fa-eye-slash', reveal);
      });
    });
    const login = document.getElementById('loginForm');
    const register = document.getElementById('registerForm');
    login?.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validate(login)) return;
      login.querySelector('.form-status').textContent = 'Demo login validated. Connect a backend to authenticate accounts.';
      window.Harvest?.toast('Your details are valid. Authentication is a frontend demo.');
    });
    register?.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!validate(register)) return;
      register.querySelector('.form-status').textContent = 'Demo registration validated. Connect a backend to create your account.';
      window.Harvest?.toast('Registration details look good. No account data was saved.');
    });
    document.querySelectorAll('.auth-form input').forEach((input) => {
      input.addEventListener('input', () => setError(input, ''));
      input.addEventListener('change', () => setError(input, ''));
    });
  });
})();
