import { supabaseUrl, supabaseKey } from './config.js';

const url = supabaseUrl.replace(/\/$/, '');
function allowedConfiguration() {
  if (!url && !supabaseKey) return false;
  const validUrl = /^https:\/\/[a-z0-9-]+\.supabase\.co$|^http:\/\/127\.0\.0\.1:54321$/;
  let publicKey = /^sb_publishable_[\w-]+$/.test(supabaseKey);
  if (!publicKey) {
    try {
      const payload = supabaseKey.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      publicKey = JSON.parse(atob(payload)).role === 'anon';
    } catch { /* Invalid key. */ }
  }
  if (!validUrl.test(url) || !publicKey) throw new Error('Revisa la URL y la clave pública de Supabase.');
  return true;
}

export const configured = allowedConfiguration();
let session;
let refreshing;
const storageKey = 'mogu-mogu.session';

function remember(value) {
  session = value;
  try {
    if (value) localStorage.setItem(storageKey, JSON.stringify(value));
    else localStorage.removeItem(storageKey);
    sessionStorage.removeItem(storageKey);
  } catch {
    // Keep the current login usable if the browser blocks storage.
    try {
      if (value) sessionStorage.setItem(storageKey, JSON.stringify(value));
      else sessionStorage.removeItem(storageKey);
    } catch { /* The session remains available in memory. */ }
  }
}

function storedSession(storage) {
  try {
    return JSON.parse(globalThis[storage].getItem(storageKey) || 'null');
  } catch {
    return null;
  }
}

async function request(path, { method = 'GET', body, token, minimal = false, representation = false } = {}) {
  const headers = { apikey: supabaseKey };
  if (token) headers.Authorization = 'Bearer ' + token;
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  if (minimal) headers.Prefer = 'return=minimal';
  if (representation) headers.Prefer = 'return=representation';
  const response = await fetch(url + path, {
    method, headers, body: body === undefined ? undefined : JSON.stringify(body),
    cache: 'no-store', signal: AbortSignal.timeout(15000)
  });
  const result = await response.text();
  if (!response.ok) {
    const error = new Error('Supabase no pudo completar la operación.');
    error.status = response.status;
    throw error;
  }
  return result ? JSON.parse(result) : null;
}

function recordTokens(result) {
  remember({
    access_token: result.access_token,
    refresh_token: result.refresh_token,
    expires_at: Date.now() + result.expires_in * 1000,
    user_id: result.user?.id
  });
}

export async function restore() {
  if (!configured) return false;
  session = storedSession('localStorage') || storedSession('sessionStorage');
  if (session) remember(session);
  return Boolean(session);
}

async function refreshSession() {
  if (!session) return;
  const saved = storedSession('localStorage');
  if (session.user_id && saved?.user_id === session.user_id && saved.expires_at > session.expires_at) {
    session = saved;
  }
  if (session.expires_at < Date.now() + 60000) {
    const previous = session;
    try {
      const result = await request('/auth/v1/token?grant_type=refresh_token', {
        method: 'POST', body: { refresh_token: previous.refresh_token }
      });
      if (session === previous) recordTokens(result);
    } catch (error) {
      if (session === previous && [400, 401, 403].includes(error.status)) {
        remember(null);
        error.status = 401;
      }
      throw error;
    }
  }
}

async function token() {
  if (session && session.expires_at < Date.now() + 60000) {
    if (!refreshing) {
      const locks = globalThis.navigator?.locks;
      refreshing = (locks ? locks.request(storageKey, refreshSession) : refreshSession())
        .finally(() => { refreshing = undefined; });
    }
    await refreshing;
  }
  if (!session) throw new Error('Inicia sesión.');
  return session.access_token;
}

export async function login(email, password) {
  recordTokens(await request('/auth/v1/token?grant_type=password', {
    method: 'POST', body: { email, password }
  }));
}

export async function logout() {
  const previous = session;
  remember(null);
  if (previous) await request('/auth/v1/logout?scope=local', {
    method: 'POST', token: previous.access_token
  });
}

export function forget() {
  remember(null);
}

export async function api(path, options = {}) {
  return request('/rest/v1/' + path, { ...options, token: await token() });
}
