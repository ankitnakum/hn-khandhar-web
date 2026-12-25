const express = require('express');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const MAX = { name: 100, email: 150, phone: 20, service: 50, message: 2000 };
const RE = { email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, phone: /^\+?[0-9 -]{7,20}$/ };
const STATUSES = ['new', 'contacted', 'closed'];
const SESSION_TTL_MS = 8 * 3600000;
const RATE_WINDOW_MS = 600000;

const normalizeOrigin = (o) => String(o || '').trim().replace(/\/+$/, '');

module.exports = ({ dbPath, email, hash, origins = [], build, proxy, notify }) => {
  if (dbPath && dbPath !== ':memory:') {
    const dir = path.dirname(path.resolve(dbPath));
    fs.mkdirSync(dir, { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  const allowedOrigins = new Set(origins.map(normalizeOrigin).filter(Boolean));
  db.exec(`CREATE TABLE IF NOT EXISTS enquiries(
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    service TEXT NOT NULL,
    message TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'new',
    created_at TEXT DEFAULT CURRENT_TIMESTAMP
  )`);

  const app = express();
  app.locals.db = db;
  const sessions = new Map();
  const rateStores = [];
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
    if (expiry) sessions.delete(t); // expired token cleanup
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

  const parseId = (raw) => {
    if (!/^\d+$/.test(String(raw))) return null;
    const n = Number(raw);
    return Number.isSafeInteger(n) && n > 0 ? n : null;
  };

  const find = (id) => db.prepare('SELECT * FROM enquiries WHERE id=?').get(id);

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

  app.get('/api/health', (req, res) => {
    db.prepare('SELECT 1').get();
    ok(res, { status: 'ok' });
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

  app.post('/api/enquiries', limit(10), (req, res) => {
    const { v, error } = clean(req.body);
    if (error) return fail(res, 400, error);
    const r = db
      .prepare('INSERT INTO enquiries(name,email,phone,service,message) VALUES(?,?,?,?,?)')
      .run(v.name, v.email, v.phone, v.service, v.message);
    notify?.(v)?.catch((e) => console.error('Email notification failed:', e.code || e.message));
    ok(res, { id: Number(r.lastInsertRowid) }, 201);
  });

  app.get('/api/enquiries/stats', admin, (req, res) => {
    const rows = db.prepare('SELECT status, COUNT(*) as count FROM enquiries GROUP BY status').all();
    const stats = { total: 0, new: 0, contacted: 0, closed: 0 };
    for (const row of rows) {
      if (STATUSES.includes(row.status)) stats[row.status] = Number(row.count);
      stats.total += Number(row.count);
    }
    const byService = db
      .prepare('SELECT service, COUNT(*) as count FROM enquiries GROUP BY service ORDER BY count DESC')
      .all()
      .map((r) => ({ service: r.service, count: Number(r.count) }));
    ok(res, { ...stats, byService });
  });

  app.get('/api/enquiries', admin, (req, res) => {
    const clauses = [];
    const params = [];
    if (req.query.status && STATUSES.includes(String(req.query.status))) {
      clauses.push('status=?');
      params.push(String(req.query.status));
    }
    if (req.query.service && typeof req.query.service === 'string' && req.query.service.trim()) {
      clauses.push('service=?');
      params.push(req.query.service.trim());
    }
    if (req.query.q && typeof req.query.q === 'string' && req.query.q.trim()) {
      const like = `%${req.query.q.trim()}%`;
      clauses.push('(name LIKE ? OR email LIKE ? OR phone LIKE ? OR service LIKE ? OR message LIKE ?)');
      params.push(like, like, like, like, like);
    }
    const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : '';
    ok(res, db.prepare(`SELECT * FROM enquiries ${where} ORDER BY id DESC`).all(...params));
  });

  app.get('/api/enquiries/:id', admin, (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return fail(res, 400, 'Invalid id');
    const row = find(id);
    row ? ok(res, row) : fail(res, 404, 'Not found');
  });

  app.patch('/api/enquiries/:id', admin, (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return fail(res, 400, 'Invalid id');
    const { v, error } = clean(req.body, true);
    if (error || !Object.keys(v).length) return fail(res, 400, error || 'Nothing to update');
    if (!find(id)) return fail(res, 404, 'Not found');
    const fields = Object.keys(v).map((k) => `${k}=?`).join(', ');
    db.prepare(`UPDATE enquiries SET ${fields} WHERE id=?`).run(...Object.values(v), id);
    ok(res, find(id));
  });

  app.delete('/api/enquiries/:id', admin, (req, res) => {
    const id = parseId(req.params.id);
    if (!id) return fail(res, 400, 'Invalid id');
    db.prepare('DELETE FROM enquiries WHERE id=?').run(id).changes
      ? ok(res, null)
      : fail(res, 404, 'Not found');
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
    if (!err.status) console.error(err);
    fail(res, err.status || 500, err.status ? 'Invalid request' : 'Server error');
  });

  return app;
};