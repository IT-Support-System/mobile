const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email) {
  const value = email.trim();
  if (!value) {
    return 'Email is required.';
  }
  if (!EMAIL_PATTERN.test(value)) {
    return 'Enter a valid email address.';
  }
  return '';
}

export function validatePassword(password) {
  if (!password) {
    return 'Password is required.';
  }
  if (password.length < 8) {
    return 'Use at least 8 characters.';
  }
  return '';
}

export function validateConfirmation(password, confirmation) {
  if (!confirmation) {
    return 'Please confirm your password.';
  }
  if (password !== confirmation) {
    return 'Passwords do not match.';
  }
  return '';
}

export function validateLogin(email, password) {
  const errors = {
    email: validateEmail(email),
    password: password ? '' : 'Password is required.',
  };
  return { errors, isValid: !errors.email && !errors.password };
}

export function validateRegistration(email, password, confirmation) {
  const errors = {
    email: validateEmail(email),
    password: validatePassword(password),
    confirmation: validateConfirmation(password, confirmation),
  };
  return {
    errors,
    isValid: !errors.email && !errors.password && !errors.confirmation,
  };
}

export function validateReset(token, password, confirmation) {
  const errors = {
    token: token.trim() ? '' : 'Reset code is required.',
    password: validatePassword(password),
    confirmation: validateConfirmation(password, confirmation),
  };
  return {
    errors,
    isValid: !errors.token && !errors.password && !errors.confirmation,
  };
}
