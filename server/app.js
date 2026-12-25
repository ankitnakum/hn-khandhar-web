const express = require('express');
const crypto = require('crypto');
const path = require('path');

const MAX = { name: 100, email: 150, phone: 20, service: 50, message: 2000 };
const RE = { email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, phone: /^\+?[0-9 -]{7,20}$/ };
const STATUSES = ['new', 'contacted', 'closed'];
const SESSION_TTL_MS = 8 * 3600000;
const RATE_WINDOW_MS = 600000;

const normalizeOrigin = (o) => String(o || '').trim().replace(/\/+$/, '');

module.exports = ({ store, email, hash, origins = [], build, proxy, notify }) => {
  if (!store) {
    throw new Error('Database store is required');
  }

  const app = express();
  app.locals.store = store;
  const sessions = new Map();
  const rateStores = [];
  const allowedOrigins = new Set(origins.map(normalizeOrigin).filter(Boolean));

  app.disable('x-powered-by');
  if (proxy) app.set('trust proxy', 1);

  const ok = (res, data, code = 200) => res.status(code).json({ success: true, data });
  const fail = (res, code, message) => res.status(code).json({ success: false, error: { message } });

  const limit = (max) => {
    const hits = new Map();
    rateStores.push(hits);
    return (req, res, next) => {
      const now = Date.now();
      const key = req.ip || 'unknown';
      const list = (hits.get(key) || []).filter((t) => now - t < RATE_WINDOW_MS);
      if (list.length >= max) return fail(res, 429, 'Too many attempts. Try again in 10 minutes.');
      hits.set(key, [...list, now]);
      next();
    };
  };

  // Periodically prune expired sessions and stale rate-limit records to prevent memory growth
  const cleanupTimer = setInterval(() => {
    const now = Date.now();
    for (const [t, expiry] of sessions) {
      if (expiry <= now) sessions.delete(t);
    }
    for (const hits of rateStores) {
      for (const [ip, list] of hits) {
        const active = list.filter((t) => now - t < RATE_WINDOW_MS);
        if (active.length) hits.set(ip, active);
        else hits.delete(ip);
      }
    }
  }, 60000);
  if (cleanupTimer.unref) cleanupTimer.unref();

  const token = (req) => (req.get('authorization') || '').replace(/^Bearer\s+/i, '');

  const admin = (req, res, next) => {
    const t = token(req);
    const expiry = sessions.get(t);
    if (expiry && expiry > Date.now()) return next();
    if (expiry) sessions.delete(t);
    return fail(res, 401, 'Please sign in');
  };

  const clean = (body = {}, partial) => {
    const v = {};
    for (const [k, size] of Object.entries(MAX)) {
      let x = body[k];
      if (x === undefined && partial) continue;
      if (k === 'service' && !x) x = 'General';
      if (typeof x !== 'string' || !x.trim() || x.trim().length > size || (RE[k] && !RE[k].test(x.trim()))) {
        return { error: `Invalid ${k}` };
      }
      v[k] = x.trim();
    }
    if (partial && body.status !== undefined) {
      if (!STATUSES.includes(body.status)) return { error: 'Invalid status' };
      v.status = body.status;
    }
    return { v };
  };

  app.use((req, res, next) => {
    res.set({
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
    });
    if (req.secure) res.set('Strict-Transport-Security', 'max-age=31536000');
    if (req.path.startsWith('/api')) res.set('Cache-Control', 'no-store');
    const o = normalizeOrigin(req.get('origin'));
    if (o && allowedOrigins.has(o)) {
      res.set({
        'Access-Control-Allow-Origin': o,
        Vary: 'Origin',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization',
        'Access-Control-Allow-Methods': 'GET, POST, PATCH, DELETE, OPTIONS',
      });
    }
    return req.method === 'OPTIONS' ? res.sendStatus(204) : next();
  });

  app.use(express.json({ limit: '10kb' }));

  app.get('/api/health', async (req, res) => {
    try {
      await store.ping();
      return ok(res, { status: 'ok', database: 'connected' });
    } catch (err) {
      console.error('Health check database ping failed:', err.code || err.name);
      return fail(res, 503, 'Database unavailable');
    }
  });

  app.post('/api/auth/login', limit(10), (req, res) => {
    const { email: e, password: p } = req.body || {};
    if (!hash || !/^[a-f0-9]+:[a-f0-9]{128}$/i.test(hash)) return fail(res, 500, 'Server auth not configured');
    const [salt, key] = hash.split(':');
    const keyBuf = Buffer.from(key, 'hex');
    const good =
      typeof p === 'string' &&
      p.length > 0 &&
      p.length <= 200 &&
      keyBuf.length === 64 &&
      crypto.timingSafeEqual(crypto.scryptSync(p, salt, 64), keyBuf);
    const emailMatch = typeof e === 'string' && typeof email === 'string' && e.trim().toLowerCase() === email.trim().toLowerCase();

    if (!good || !emailMatch) return fail(res, 401, 'Wrong email or password');
    const t = crypto.randomBytes(32).toString('hex');
    sessions.set(t, Date.now() + SESSION_TTL_MS);
    ok(res, { token: t });
  });

  app.post('/api/auth/logout', admin, (req, res) => {
    sessions.delete(token(req));
    ok(res, null);
  });

  app.post('/api/enquiries', limit(10), async (req, res) => {
    const { v, error } = clean(req.body);
    if (error) return fail(res, 400, error);
    const id = await store.create(v);
    notify?.(v)?.catch((e) => console.error('Email notification failed:', e.code || e.message));
    ok(res, { id }, 201);
  });

  app.get('/api/enquiries/stats', admin, async (req, res) => {
    const stats = await store.stats();
    ok(res, stats);
  });

  app.get('/api/enquiries', admin, async (req, res) => {
    const rows = await store.list({
      status: req.query.status,
      service: req.query.service,
      q: req.query.q,
    });
    ok(res, rows);
  });

  app.get('/api/enquiries/:id', admin, async (req, res) => {
    if (!store.isValidId(req.params.id)) return fail(res, 400, 'Invalid id');
    const row = await store.getById(req.params.id);
    row ? ok(res, row) : fail(res, 404, 'Not found');
  });

  app.patch('/api/enquiries/:id', admin, async (req, res) => {
    if (!store.isValidId(req.params.id)) return fail(res, 400, 'Invalid id');
    const { v, error } = clean(req.body, true);
    if (error || !Object.keys(v).length) return fail(res, 400, error || 'Nothing to update');
    const updated = await store.updateById(req.params.id, v);
    updated ? ok(res, updated) : fail(res, 404, 'Not found');
  });

  app.delete('/api/enquiries/:id', admin, async (req, res) => {
    if (!store.isValidId(req.params.id)) return fail(res, 400, 'Invalid id');
    const deleted = await store.deleteById(req.params.id);
    deleted ? ok(res, null) : fail(res, 404, 'Not found');
  });

  app.use('/api', (req, res) => fail(res, 404, 'Not found'));

  if (build) {
    app.use(express.static(build));
    app.use((req, res, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') return next();
      return res.sendFile(path.resolve(build, 'index.html'));
    });
  }

  app.use((err, req, res, next) => {
    if (!err.status) console.error('Server error:', err.code || err.name);
    fail(res, err.status || 500, err.status ? 'Invalid request' : 'Server error');
  });

  return app;
};
