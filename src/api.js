const BASE_URL = (process.env.REACT_APP_API_URL || '').replace(/\/$/, '');

export async function api(path, method = 'GET', body) {
  const token = sessionStorage.getItem('token');
  const upperMethod = method.toUpperCase();

  const headers = {
    ...(token && { Authorization: `Bearer ${token}` }),
  };

  const options = {
    method: upperMethod,
    headers,
  };

  if (body !== undefined && upperMethod !== 'GET' && upperMethod !== 'HEAD') {
    headers['Content-Type'] = 'application/json';
    options.body = JSON.stringify(body);
  }

  const res = await fetch(`${BASE_URL}/api${path}`, options);
  const json = await res.json().catch(() => null);

  if (!res.ok || !json?.success) {
    throw Object.assign(
      new Error(json?.error?.message || 'Request failed. Please try again.'),
      { status: res.status }
    );
  }

  return json.data;
}

export function validate({ name = '', phone = '', email = '', message = '' } = {}) {
  if (!name.trim()) return 'Enter your name';
  if (!/^\+?[0-9 -]{7,20}$/.test(phone.trim())) return 'Enter a valid phone number';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Enter a valid email';
  if (!message.trim()) return 'Enter a message';
  return '';
}