export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000'
).replace(/\/$/, '');

export function simpanAuth(accessToken, user) {
  localStorage.setItem('accessToken', accessToken);
  localStorage.setItem('user', JSON.stringify(user));
}

export function ambilToken() {
  return localStorage.getItem('accessToken');
}

export function ambilUser() {
  const data = localStorage.getItem('user');
  return data ? JSON.parse(data) : null;
}

export function hapusAuth() {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('user');
}

export function getAuthHeaders(extraHeaders = {}) {
  const token = ambilToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...extraHeaders,
  };
}