'use client';
import { authClient } from './auth-client';
import { ApiError, request } from './api';

let cached = null;

const expiryOf = (token) => {
  const part = token.split('.')[1].replaceAll('-', '+').replaceAll('_', '/');
  return JSON.parse(atob(part)).exp * 1000;
};

async function getToken() {
  if (cached && cached.expires > Date.now() + 30_000) return cached.token;
  const { data } = await authClient.token();
  if (!data?.token) throw new ApiError(401, 'login_required', 'Please log in to continue.');
  cached = { token: data.token, expires: expiryOf(data.token) };
  return cached.token;
}

/** Forget the token when the person logs in or out. */
export const clearToken = () => {
  cached = null;
};

export const api = {
  public: (path) => request(path),
  get: async (path) => request(path, { token: await getToken() }),
  post: async (path, body = {}) => request(path, { method: 'POST', body, token: await getToken() }),
  put: async (path, body = {}) => request(path, { method: 'PUT', body, token: await getToken() }),
  patch: async (path, body = {}) => request(path, { method: 'PATCH', body, token: await getToken() }),
  delete: async (path) => request(path, { method: 'DELETE', token: await getToken() }),
};
