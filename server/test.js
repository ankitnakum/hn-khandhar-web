const test = require('node:test');
const assert = require('node:assert');
const crypto = require('crypto');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { ObjectId } = require('mongodb');
const createApp = require('./app');
const { isValidObjectId, formatUtcTimestamp, serialize } = require('./db');

// In-memory store matching the exact server/db.js MongoDB store contract
function createMemoryMongoStore({ healthy = true } = {}) {
  const docs = [];
  const STATUSES = ['new', 'contacted', 'closed'];
  return {
    isValidId: isValidObjectId,
    async ping() {
      if (!healthy) throw new Error('Simulated DB outage');
    },
    async create(v) {
      const _id = new ObjectId();
      docs.push({
        _id,
        name: v.name,
        email: v.email,
        phone: v.phone,
        service: v.service,
        message: v.message,
        status: 'new',
        created_at: new Date(),
      });
      return _id.toString();
    },
    async stats() {
      const summary = { total: docs.length, new: 0, contacted: 0, closed: 0 };
      const serviceCounts = new Map();
      for (const d of docs) {
        if (STATUSES.includes(d.status)) summary[d.status] += 1;
        serviceCounts.set(d.service, (serviceCounts.get(d.service) || 0) + 1);
      }
      const byService = [...serviceCounts.entries()]
        .map(([service, count]) => ({ service, count }))
        .sort((a, b) => b.count - a.count);
      return { ...summary, byService };
    },
    async list({ status, service, q } = {}) {
      const needle = q && typeof q === 'string' ? q.trim().toLowerCase() : '';
      return docs
        .filter((d) => {
          if (status && STATUSES.includes(String(status)) && d.status !== String(status)) return false;
          if (service && typeof service === 'string' && service.trim() && d.service !== service.trim()) return false;
          if (needle) {
            return `${d.name} ${d.email} ${d.phone} ${d.service} ${d.message}`.toLowerCase().includes(needle);
          }
          return true;
        })
        .slice()
        .reverse()
        .map(serialize);
    },
    async getById(id) {
      if (!isValidObjectId(id)) return null;
      return serialize(docs.find((d) => d._id.toString() === id) || null);
    },
    async updateById(id, v) {
      if (!isValidObjectId(id)) return null;
      const doc = docs.find((d) => d._id.toString() === id);
      if (!doc) return null;
      Object.assign(doc, v);
      return serialize(doc);
    },
    async deleteById(id) {
      if (!isValidObjectId(id)) return false;
      const idx = docs.findIndex((d) => d._id.toString() === id);
      if (idx === -1) return false;
      docs.splice(idx, 1);
      return true;
    },
    async close() {},
  };
}

test('MongoDB store helpers validate ObjectId and format timestamps', () => {
  const id = new ObjectId().toString();
  assert.equal(isValidObjectId(id), true);
  assert.equal(isValidObjectId('not-an-object-id'), false);
  assert.equal(isValidObjectId('123'), false);
  assert.equal(formatUtcTimestamp(new Date('2026-01-02T03:04:05.678Z')), '2026-01-02 03:04:05');
});

test('auth, CRUD, validation, CORS, proxy headers and rate limit', async () => {
  const salt = 'abc';
  const password = crypto.randomBytes(12).toString('hex');
  const hash = `${salt}:${crypto.scryptSync(password, salt, 64).toString('hex')}`;
  const store = createMemoryMongoStore();
  const server = createApp({
    store,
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
    assert.equal(health.json.data.database, 'connected');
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

    const created = await call('/enquiries', 'POST', { ...good, service: 'GST' });
    assert.equal(created.status, 201);
    const id = created.json.data.id;
    assert.equal(isValidObjectId(id), true);

    assert.equal((await call('/enquiries', 'POST', { ...good, email: 'x' })).status, 400);
    assert.equal((await call('/enquiries')).json.data.length, 1);
    assert.equal((await call('/enquiries?status=new&service=GST&q=A')).json.data.length, 1);
    assert.equal((await call('/enquiries?status=closed')).json.data.length, 0);
    assert.equal((await call('/enquiries/stats')).json.data.new, 1);
    assert.equal((await call('/enquiries/stats')).json.data.total, 1);
    assert.equal((await call('/enquiries/notanid')).status, 400);
    assert.equal((await call(`/enquiries/${id}`)).json.data.name, 'A');
    assert.equal((await call(`/enquiries/${id}`, 'PATCH', { status: 'closed' })).json.data.status, 'closed');
    assert.equal((await call('/enquiries/stats')).json.data.closed, 1);
    assert.equal((await call(`/enquiries/${id}`, 'DELETE')).status, 200);
    assert.equal((await call(`/enquiries/${id}`)).status, 404);

    let last;
    for (let i = 0; i < 10; i++) last = await call('/enquiries', 'POST', {});
    assert.equal(last.status, 429);
    await call('/auth/logout', 'POST');
    assert.equal((await call('/enquiries')).status, 401);
  } finally {
    server.close();
  }
});

test('health returns 503 when database ping fails and SPA routes fall back cleanly', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'hn-spa-'));
  const buildDir = path.join(tmpDir, 'build');
  fs.mkdirSync(buildDir, { recursive: true });
  fs.writeFileSync(path.join(buildDir, 'index.html'), '<!doctype html><title>SPA</title>');

  const app = createApp({
    store: createMemoryMongoStore({ healthy: false }),
    email: 'a@b.test',
    hash: 'abc:def',
    build: buildDir,
  });
  const server = app.listen(0);
  const base = `http://127.0.0.1:${server.address().port}`;
  try {
    const healthRes = await fetch(base + '/api/health');
    assert.equal(healthRes.status, 503);
    assert.equal((await healthRes.json()).error.message, 'Database unavailable');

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
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
