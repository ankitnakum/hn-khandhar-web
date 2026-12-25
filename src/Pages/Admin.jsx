import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, validate } from '../api';

const STATUSES = ['new', 'contacted', 'closed'];
const SERVICE_OPTIONS = [
  'General',
  'Accounting',
  'Income Tax',
  'GST',
  'TDS & TCS',
  'PAN Card',
  'TAN Registration',
  'Home Loan',
];

function csvEscape(value) {
  const s = String(value ?? '');
  return `"${s.replace(/"/g, '""')}"`;
}

export default function Admin() {
  const [signedIn, setSignedIn] = useState(!!sessionStorage.getItem('token'));
  const [rows, setRows] = useState(null);
  const [stats, setStats] = useState({ total: 0, new: 0, contacted: 0, closed: 0 });
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [serviceFilter, setServiceFilter] = useState('all');

  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const run = useCallback(async (action, successMsg = '') => {
    setBusy(true);
    try {
      setError('');
      await action();
      if (successMsg) setNotice(successMsg);
    } catch (e) {
      if (e.status === 401 && sessionStorage.getItem('token')) {
        sessionStorage.removeItem('token');
        setSignedIn(false);
        setRows(null);
      }
      setNotice('');
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }, []);

  const load = useCallback(
    () =>
      run(async () => {
        const [enquiries, summary] = await Promise.all([
          api('/enquiries'),
          api('/enquiries/stats'),
        ]);
        setRows(enquiries);
        setStats(summary);
      }),
    [run]
  );

  useEffect(() => {
    if (signedIn) load();
  }, [signedIn, load]);

  useEffect(() => {
    if (!notice) return undefined;
    const t = setTimeout(() => setNotice(''), 3500);
    return () => clearTimeout(t);
  }, [notice]);

  const login = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    run(async () => {
      const res = await api('/auth/login', 'POST', data);
      sessionStorage.setItem('token', res.token);
      setSignedIn(true);
    });
  };

  const logout = () =>
    run(async () => {
      try {
        await api('/auth/logout', 'POST');
      } finally {
        sessionStorage.removeItem('token');
        setSignedIn(false);
        setRows(null);
        setStats({ total: 0, new: 0, contacted: 0, closed: 0 });
      }
    });

  const updateStatus = (id, status) =>
    run(async () => {
      await api(`/enquiries/${id}`, 'PATCH', { status });
      await load();
    }, `Status updated to "${status}".`);

  const saveEdit = (e) => {
    e.preventDefault();
    if (!editing) return;
    const problem = validate(editing);
    if (problem) {
      setError(problem);
      return;
    }
    const { id, name, phone, email, service, message, status } = editing;
    run(async () => {
      await api(`/enquiries/${id}`, 'PATCH', { name, phone, email, service, message, status });
      setEditing(null);
      await load();
    }, 'Enquiry updated successfully.');
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const id = deleting.id;
    run(async () => {
      await api(`/enquiries/${id}`, 'DELETE');
      setDeleting(null);
      await load();
    }, 'Enquiry deleted.');
  };

  const serviceOptionsInRows = useMemo(() => {
    const set = new Set(SERVICE_OPTIONS);
    (rows || []).forEach((r) => r.service && set.add(r.service));
    return Array.from(set);
  }, [rows]);

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return (rows || []).filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (serviceFilter !== 'all' && r.service !== serviceFilter) return false;
      if (!q) return true;
      return `${r.name} ${r.email} ${r.phone} ${r.service} ${r.status} ${r.message}`
        .toLowerCase()
        .includes(q);
    });
  }, [rows, query, statusFilter, serviceFilter]);

  const exportCsv = () => {
    const headers = ['ID', 'Name', 'Phone', 'Email', 'Service', 'Status', 'Message', 'Created At (UTC)'];
    const lines = [
      headers.map(csvEscape).join(','),
      ...shown.map((r) =>
        [r.id, r.name, r.phone, r.email, r.service, r.status, r.message, r.created_at]
          .map(csvEscape)
          .join(',')
      ),
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!signedIn) {
    return (
      <div className="hn-admin-shell d-flex align-items-center justify-content-center p-3">
        <div className="hn-admin-card p-4 p-md-5 w-100" style={{ maxWidth: 440 }}>
          <div className="text-center mb-4">
            <h3 className="fw-bold mb-1">H.N. Khandhar</h3>
            <p className="text-muted mb-0">Admin Panel Sign In</p>
          </div>

          {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={login}>
            <div className="mb-3">
              <label htmlFor="admin-email" className="form-label fw-semibold">
                Email Address
              </label>
              <input
                id="admin-email"
                className="form-control"
                name="email"
                type="email"
                autoComplete="username"
                placeholder="admin@example.com"
                required
              />
            </div>

            <div className="mb-4">
              <label htmlFor="admin-password" className="form-label fw-semibold">
                Password
              </label>
              <div className="input-group">
                <input
                  id="admin-password"
                  className="form-control"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  placeholder="Enter password"
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  <i className={`fas fa-eye${showPassword ? '-slash' : ''}`} />
                </button>
              </div>
            </div>

            <button className="btn btn-dark w-100 py-2" disabled={busy}>
              {busy ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="text-center mt-4">
            <Link to="/" className="text-decoration-none text-muted small">
              <i className="fas fa-arrow-left me-1" /> Back to Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="hn-admin-shell pb-5">
      <header className="hn-admin-topbar mb-4">
        <div className="container d-flex flex-wrap justify-content-between align-items-center gap-2">
          <div className="d-flex align-items-center gap-3">
            <h4 className="mb-0 text-white">H.N. Khandhar Admin</h4>
            <Link to="/" className="text-light text-decoration-none small opacity-75">
              View Website
            </Link>
          </div>
          <div className="d-flex flex-wrap gap-2">
            <button
              type="button"
              className="btn btn-sm btn-outline-light"
              onClick={load}
              disabled={busy}
            >
              <i className="fas fa-rotate me-1" /> Refresh
            </button>
            <button
              type="button"
              className="btn btn-sm btn-outline-light"
              onClick={exportCsv}
              disabled={!shown.length}
            >
              <i className="fas fa-download me-1" /> Export CSV
            </button>
            <button
              type="button"
              className="btn btn-sm btn-warning"
              onClick={logout}
              disabled={busy}
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <main className="container">
        {error && (
          <div className="alert alert-danger alert-dismissible fade show" role="alert">
            {error}
            <button type="button" className="btn-close" aria-label="Close" onClick={() => setError('')} />
          </div>
        )}
        {notice && (
          <div className="alert alert-success alert-dismissible fade show" role="status">
            {notice}
            <button type="button" className="btn-close" aria-label="Close" onClick={() => setNotice('')} />
          </div>
        )}

        {/* Stats Cards */}
        <div className="row g-3 mb-4">
          <div className="col-6 col-lg-3">
            <div className="hn-admin-stat">
              <div className="hn-admin-stat-label">Total Enquiries</div>
              <div className="hn-admin-stat-value">{stats.total}</div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="hn-admin-stat stat-new">
              <div className="hn-admin-stat-label">New</div>
              <div className="hn-admin-stat-value">{stats.new}</div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="hn-admin-stat stat-contacted">
              <div className="hn-admin-stat-label">Contacted</div>
              <div className="hn-admin-stat-value">{stats.contacted}</div>
            </div>
          </div>
          <div className="col-6 col-lg-3">
            <div className="hn-admin-stat stat-closed">
              <div className="hn-admin-stat-label">Closed</div>
              <div className="hn-admin-stat-value">{stats.closed}</div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="hn-admin-card p-3 mb-4">
          <div className="row g-2 align-items-center">
            <div className="col-lg-5">
              <input
                className="form-control"
                placeholder="Search name, email, phone, service or message"
                aria-label="Search enquiries"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="col-6 col-lg-3">
              <select
                className="form-select"
                aria-label="Filter by status"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Statuses</option>
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    Status: {s.charAt(0).toUpperCase() + s.slice(1)}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-6 col-lg-3">
              <select
                className="form-select"
                aria-label="Filter by service"
                value={serviceFilter}
                onChange={(e) => setServiceFilter(e.target.value)}
              >
                <option value="all">All Services</option>
                {serviceOptionsInRows.map((svc) => (
                  <option key={svc} value={svc}>
                    {svc}
                  </option>
                ))}
              </select>
            </div>
            <div className="col-lg-1 text-lg-end">
              <button
                type="button"
                className="btn btn-outline-secondary w-100"
                onClick={() => {
                  setQuery('');
                  setStatusFilter('all');
                  setServiceFilter('all');
                }}
              >
                Clear
              </button>
            </div>
          </div>
        </div>

        {/* Enquiries List */}
        {!rows ? (
          <div className="text-center py-5 text-muted">
            <div className="spinner-border spinner-border-sm me-2" role="status" />
            Loading enquiries…
          </div>
        ) : !shown.length ? (
          <div className="hn-admin-card p-5 text-center text-muted">
            <p className="mb-0">No enquiries match your current filter.</p>
          </div>
        ) : (
          <div className="d-flex flex-column gap-3">
            {shown.map((r) => (
              <div className="hn-admin-card p-3 p-md-4 text-break" key={r.id}>
                <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-2">
                  <div>
                    <h5 className="mb-1 d-flex flex-wrap align-items-center gap-2">
                      <span>{r.name}</span>
                      <span className={`hn-status-badge status-${r.status}`}>{r.status}</span>
                      <span className="badge bg-light text-dark border">{r.service || 'General'}</span>
                    </h5>
                    <p className="text-muted small mb-0">
                      <a href={`tel:${r.phone}`} className="text-decoration-none me-2">
                        <i className="fas fa-phone me-1" />
                        {r.phone}
                      </a>
                      <a href={`mailto:${r.email}`} className="text-decoration-none me-2">
                        <i className="fas fa-envelope me-1" />
                        {r.email}
                      </a>
                      <span>
                        <i className="fas fa-clock me-1" />
                        {r.created_at} UTC
                      </span>
                    </p>
                  </div>
                  <span className="text-muted small">#{r.id}</span>
                </div>

                <p className="mb-3" style={{ whiteSpace: 'pre-wrap' }}>
                  {r.message}
                </p>

                <div className="d-flex flex-wrap gap-2 align-items-center">
                  <select
                    className="form-select form-select-sm w-auto"
                    aria-label={`Status for ${r.name}`}
                    value={r.status}
                    disabled={busy}
                    onChange={(e) => updateStatus(r.id, e.target.value)}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-dark"
                    disabled={busy}
                    onClick={() => setEditing({ ...r })}
                  >
                    <i className="fas fa-pen me-1" /> Edit
                  </button>
                  <button
                    type="button"
                    className="btn btn-sm btn-outline-danger"
                    disabled={busy}
                    onClick={() => setDeleting(r)}
                  >
                    <i className="fas fa-trash me-1" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Edit Modal */}
      {editing && (
        <div
          className="hn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="edit-enquiry-title"
          onClick={() => setEditing(null)}
        >
          <div className="hn-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 id="edit-enquiry-title" className="mb-0">
                Edit Enquiry #{editing.id}
              </h5>
              <button
                type="button"
                className="btn-close"
                aria-label="Close"
                onClick={() => setEditing(null)}
              />
            </div>
            <form onSubmit={saveEdit}>
              <div className="mb-2">
                <label className="form-label small fw-semibold">Name</label>
                <input
                  className="form-control"
                  value={editing.name}
                  maxLength={100}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  required
                />
              </div>
              <div className="row g-2 mb-2">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Phone</label>
                  <input
                    className="form-control"
                    value={editing.phone}
                    maxLength={20}
                    onChange={(e) => setEditing({ ...editing, phone: e.target.value })}
                    required
                  />
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Email</label>
                  <input
                    className="form-control"
                    type="email"
                    value={editing.email}
                    maxLength={150}
                    onChange={(e) => setEditing({ ...editing, email: e.target.value })}
                    required
                  />
                </div>
              </div>
              <div className="row g-2 mb-2">
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Service</label>
                  <select
                    className="form-select"
                    value={editing.service || 'General'}
                    onChange={(e) => setEditing({ ...editing, service: e.target.value })}
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="col-md-6">
                  <label className="form-label small fw-semibold">Status</label>
                  <select
                    className="form-select"
                    value={editing.status}
                    onChange={(e) => setEditing({ ...editing, status: e.target.value })}
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s.charAt(0).toUpperCase() + s.slice(1)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mb-3">
                <label className="form-label small fw-semibold">Message</label>
                <textarea
                  className="form-control"
                  rows={4}
                  maxLength={2000}
                  value={editing.message}
                  onChange={(e) => setEditing({ ...editing, message: e.target.value })}
                  required
                />
              </div>
              <div className="d-flex justify-content-end gap-2">
                <button
                  type="button"
                  className="btn btn-outline-secondary"
                  onClick={() => setEditing(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn btn-dark" disabled={busy}>
                  {busy ? 'Saving…' : 'Save changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleting && (
        <div
          className="hn-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-enquiry-title"
          onClick={() => setDeleting(null)}
        >
          <div className="hn-modal-card" style={{ maxWidth: 420 }} onClick={(e) => e.stopPropagation()}>
            <h5 id="delete-enquiry-title" className="mb-2">
              Delete Enquiry #{deleting.id}?
            </h5>
            <p className="text-muted mb-4">
              This will permanently remove the enquiry from <strong>{deleting.name}</strong>. This action cannot be undone.
            </p>
            <div className="d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setDeleting(null)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                disabled={busy}
                onClick={confirmDelete}
              >
                {busy ? 'Deleting…' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
