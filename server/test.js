const test = require('node:test'), assert = require('node:assert'), crypto = require('crypto');
const createApp = require('./app');

test('auth, CRUD, validation, CORS and rate limit', async () => {
  const salt = 'abc', password = crypto.randomBytes(12).toString('hex');
  const hash = `${salt}:${crypto.scryptSync(password, salt, 64).toString('hex')}`;
  const server = createApp({ dbPath: ':memory:', email: 'a@b.test', hash, origins: ['http://ok.test'] }).listen(0);
  const url = `http://127.0.0.1:${server.address().port}/api`;
  let token = '';
  const call = async (path, method = 'GET', body, origin = 'http://ok.test') => {
    const res = await fetch(url + path, { method, body: body && JSON.stringify(body),
      headers: { 'Content-Type': 'application/json', Origin: origin, Authorization: `Bearer ${token}` } });
    return { status: res.status, headers: res.headers, json: await res.json().catch(() => null) };
  };
  const good = { name: 'A', email: 'a@b.test', phone: '9876543210', message: 'Hi' };
  try {
    const health = await call('/health');
    assert.equal(health.status, 200);
    assert.equal(health.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(health.headers.get('x-frame-options'), 'DENY');
    assert.equal((await call('/health', 'GET', null, 'http://bad.test')).headers.get('access-control-allow-origin'), null);
    assert.equal((await call('/enquiries')).status, 401);
    assert.equal((await call('/enquiries/stats')).status, 401);
    assert.equal((await call('/auth/login', 'POST', { email: 'a@b.test', password: 'wrong' })).status, 401);
    token = (await call('/auth/login', 'POST', { email: 'a@b.test', password })).json.data.token;
    assert.equal((await call('/enquiries', 'POST', { ...good, service: 'GST' })).status, 201);
    assert.equal((await call('/enquiries', 'POST', { ...good, email: 'x' })).status, 400);
    assert.equal((await call('/enquiries')).json.data.length, 1);
    assert.equal((await call('/enquiries?status=new&service=GST&q=A')).json.data.length, 1);
    assert.equal((await call('/enquiries?status=closed')).json.data.length, 0);
    assert.equal((await call('/enquiries/stats')).json.data.new, 1);
    assert.equal((await call('/enquiries/stats')).json.data.total, 1);
    assert.equal((await call('/enquiries/notanid')).status, 400);
    assert.equal((await call('/enquiries/1')).json.data.name, 'A');
    assert.equal((await call('/enquiries/1', 'PATCH', { status: 'closed' })).json.data.status, 'closed');
    assert.equal((await call('/enquiries/stats')).json.data.closed, 1);
    assert.equal((await call('/enquiries/1', 'DELETE')).status, 200);
    assert.equal((await call('/enquiries/1')).status, 404);
    let last;
    for (let i = 0; i < 10; i++) last = await call('/enquiries', 'POST', {});
    assert.equal(last.status, 429);
    await call('/auth/logout', 'POST');
    assert.equal((await call('/enquiries')).status, 401);
  } finally { server.close(); }
});
