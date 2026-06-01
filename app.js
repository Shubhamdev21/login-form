const form        = document.getElementById('loginForm');
const emailInput  = document.getElementById('email');
const emailGroup  = document.getElementById('emailGroup');
const emailError  = document.getElementById('emailError');
const pwInput     = document.getElementById('password');
const pwGroup     = document.getElementById('passwordGroup');
const pwError     = document.getElementById('passwordError');
const togglePwBtn = document.getElementById('togglePw');
const submitBtn   = document.getElementById('submitBtn');
const signupLink  = document.getElementById('signupLink');



function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
}

function setError(group, errorEl, message) {
  group.classList.add('has-error');
  group.classList.remove('is-valid');
  errorEl.textContent = message;
}

function setValid(group, errorEl) {
  group.classList.remove('has-error');
  group.classList.add('is-valid');
  errorEl.textContent = '';
}

function clearState(group, errorEl) {
  group.classList.remove('has-error', 'is-valid');
  errorEl.textContent = '';
}



function validateEmail() {
  const val = emailInput.value.trim();

  if (val === '') {
    setError(emailGroup, emailError, 'Email address is required.');
    return false;
  }
  if (!isValidEmail(val)) {
    setError(emailGroup, emailError, 'Please enter a valid email (e.g. you@example.com).');
    return false;
  }

  setValid(emailGroup, emailError);
  return true;
}


function validatePassword() {
  const val = pwInput.value;

  if (val === '') {
    setError(pwGroup, pwError, 'Password is required.');
    return false;
  }
  if (val.length < 8) {
    setError(pwGroup, pwError, 'Password must be at least 8 characters.');
    return false;
  }
  if (!/[A-Za-z]/.test(val)) {
    setError(pwGroup, pwError, 'Password must contain at least one letter.');
    return false;
  }
  if (!/[0-9]/.test(val)) {
    setError(pwGroup, pwError, 'Password must contain at least one number.');
    return false;
  }

  setValid(pwGroup, pwError);
  return true;
}



emailInput.addEventListener('blur', () => {
  if (emailInput.value !== '') validateEmail();
});

pwInput.addEventListener('blur', () => {
  if (pwInput.value !== '') validatePassword();
});

// Clear error on typing
emailInput.addEventListener('input', () => {
  if (emailGroup.classList.contains('has-error')) {
    clearState(emailGroup, emailError);
  }
});

pwInput.addEventListener('input', () => {
  if (pwGroup.classList.contains('has-error')) {
    clearState(pwGroup, pwError);
  }
});



togglePwBtn.addEventListener('click', () => {
  const isHidden = pwInput.type === 'password';
  pwInput.type = isHidden ? 'text' : 'password';

  // Swap icon
  document.getElementById('eyeIcon').innerHTML = isHidden
    ? `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/>
       <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/>
       <line x1="1" y1="1" x2="23" y2="23"/>`
    : `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/>
       <circle cx="12" cy="12" r="3"/>`;

  togglePwBtn.setAttribute('aria-label', isHidden ? 'Hide password' : 'Show password');
});


form.addEventListener('submit', (e) => {
  e.preventDefault();

  const emailOk    = validateEmail();
  const passwordOk = validatePassword();

  if (!emailOk || !passwordOk) {
    if (!emailOk) {
      emailInput.focus();
      alert('⚠️ Please fix the errors in the form before continuing.');
    } else {
      pwInput.focus();
      alert('⚠️ Please fix the errors in the form before continuing.');
    }
    return;
  }

  // ── Simulate login ──────────────────────────────────────────────────
  submitBtn.classList.add('loading');
  submitBtn.querySelector('.btn-text').textContent = 'Signing in…';

  setTimeout(() => {
    submitBtn.classList.remove('loading');
    submitBtn.querySelector('.btn-text').textContent = 'Sign In';

    // Demo credentials check
    const email    = emailInput.value.trim();
    const password = pwInput.value;
    const remember = document.getElementById('remember').checked;

    if (email === 'shubham123@gmail.com' && password === 'shubham123') {
      alert(`✅ Login Successful!\n\nWelcome back, ${email}\nRemember me: ${remember ? 'Yes' : 'No'}\n\n(Redirecting to dashboard…)`);
      form.reset();
      clearState(emailGroup, emailError);
      clearState(pwGroup, pwError);
    } else {
      alert(`❌ Login Failed\n\nInvalid email or password.\n\nTip: Use shubham123@gmail.com / shubham123 to test.`);
      pwInput.focus();
      setError(pwGroup, pwError, 'Incorrect email or password.');
    }
  }, 1200);
});

// ── Sign Up Link ─────────────────────────────────────────────────────────

signupLink.addEventListener('click', (e) => {
  e.preventDefault();
  alert('ℹ️ Registration\n\nSign up page is under construction.\nStay tuned!');
});

// ── Keyboard: Enter submits ──────────────────────────────────────────────

document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && document.activeElement !== submitBtn) {
    form.requestSubmit();
  }
});