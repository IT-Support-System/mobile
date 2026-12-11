const API_BASE_URL = 'https://api.example.com';

export const AUTH_ENDPOINTS = Object.freeze({
  register: '/auth/register',
  login: '/auth/login',
  forgotPassword: '/auth/forgot-password',
  resetPassword: '/auth/reset-password',
});

async function post(path, body) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  });

  const responseText = await response.text();
  let payload = {};

  if (responseText) {
    try {
      payload = JSON.parse(responseText);
    } catch {
      throw new Error('The server returned an invalid response.');
    }
  }

  if (!response.ok) {
    throw new Error(
      typeof payload.message === 'string'
        ? payload.message
        : 'The request could not be completed. Please try again.',
    );
  }

  return payload;
}

function requireSession(payload) {
  if (!payload || typeof payload.token !== 'string' || !payload.token) {
    throw new Error('The server response did not include a session token.');
  }
  return {
    token: payload.token,
    user: payload.user || null,
  };
}

const authService = {
  async register(email, password) {
    const payload = await post(AUTH_ENDPOINTS.register, { email, password });
    return requireSession(payload);
  },

  async login(email, password) {
    const payload = await post(AUTH_ENDPOINTS.login, { email, password });
    return requireSession(payload);
  },

  async requestPasswordReset(email) {
    await post(AUTH_ENDPOINTS.forgotPassword, { email });
  },

  async resetPassword(token, password) {
    await post(AUTH_ENDPOINTS.resetPassword, { token, password });
  },
};

export default authService;
