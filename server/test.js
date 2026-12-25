const test = require('node:test');
const assert = require('node:assert');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const createApp = require('./app');

test('auth, CRUD, validation, CORS, proxy headers and rate limit', async () => {
  const salt = 'abc';
  const password = crypto.randomBytes(12).toString('hex');
  const hash = `${salt}:${crypto.scryptSync(password, salt, 64).toString('hex')}`;
  const server = createApp({
    dbPath: ':memory:',
    email: 'a@b.test',
    hash,
    origins: ['https://hn-khandhar-web.onrender.com/'],
    proxy: true,
  }).listen(0);
  const url = `http://127.0.0.1:${server.address().port}/api`;
  let token = '';
  const call = async (p, method = 'GET', body, origin = 'https://hn-khandhar-web.onrender.com', extraHeaders = {}) => {
    const res = await fetch(url + p, {
      method,
      body: body && JSON.stringify(body),
      headers: {
        'Content-Type': 'application/json',
        Origin: origin,
        Authorization: `Bearer ${token}`,
        ...extraHeaders,
      },
    });
    return { status: res.status, headers: res.headers, json: await res.json().catch(() => null) };
  };
  const good = { name: 'A', email: 'a@b.test', phone: '9876543210', message: 'Hi' };
  try {
    const health = await call('/health', 'GET', null, 'https://hn-khandhar-web.onrender.com', {
      'X-Forwarded-Proto': 'https',
    });
    assert.equal(health.status, 200);
    assert.equal(health.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(health.headers.get('x-frame-options'), 'DENY');
    assert.equal(health.headers.get('strict-transport-security'), 'max-age=31536000');
    assert.equal(
      health.headers.get('access-control-allow-origin'),
      'https://hn-khandhar-web.onrender.com'
    );
    assert.equal(
      (await call('/health', 'GET', null, 'http://bad.test')).headers.get('access-control-allow-origin'),
      null
    );
    assert.equal((await call('/unknown')).status, 404);
    assert.equal((await call('/unknown')).json.success, false);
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
  } finally {
    server.close();
  }
});

test('auto-creates SQLite parent dir and serves SPA fallback for client routes', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hn-test-'));
  const nestedDb = path.join(tmpDir, 'nested', 'dir', 'data.db');
  const buildDir = path.join(tmpDir, 'build');
  fs.mkdirSync(buildDir, { recursive: true });
  fs.writeFileSync(path.join(buildDir, 'index.html'), '<!doctype html><title>SPA</title>');

  const app = createApp({
    dbPath: nestedDb,
    email: 'a@b.test',
    hash: 'abc:def',
    build: buildDir,
  });
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    assert.equal(fs.existsSync(nestedDb), true);
    for (const route of ['/admin', '/homeloan', '/service']) {
      const res = await fetch(base + route);
      assert.equal(res.status, 200);
      assert.match(await res.text(), /<title>SPA<\/title>/);
    }
    const apiRes = await fetch(base + '/api/does-not-exist');
    assert.equal(apiRes.status, 404);
    assert.match(apiRes.headers.get('content-type') || '', /application\/json/);
    assert.equal((await apiRes.json()).success, false);
  } finally {
    server.close();
    app.locals.db.close();
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
