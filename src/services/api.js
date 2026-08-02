const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

const request = async (path, method = 'GET', body = null, token = null) => {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;

  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : null,
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(data.message || 'Request failed');
    Object.assign(error, data);
    throw error;
  }

  return data;
};

export const register = async ({ username, role, password, contact }) => {
  return request('/api/auth/register', 'POST', { username, role, password, contact });
};

export const login = async ({ contact, password }) => {
  return request('/api/auth/login', 'POST', { contact, password });
};

export const verifyContact = async ({ contact, code }) => {
  return request('/api/auth/verify', 'POST', { contact, code });
};

export const resendVerification = async ({ contact }) => {
  return request('/api/auth/resend', 'POST', { contact });
};
