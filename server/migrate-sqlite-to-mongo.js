/**
 * Safe, idempotent SQLite -> MongoDB Atlas migration script.
 *
 * Usage:
 *   Dry run (no writes): node --env-file-if-exists=.env migrate-sqlite-to-mongo.js --dry-run
 *   Live migration:      node --env-file-if-exists=.env migrate-sqlite-to-mongo.js
 *
 * Safety guarantees:
 * - Opens SQLite strictly in readOnly mode (never modifies or deletes server/data.db).
 * - Uses $setOnInsert with unique sparse index on legacy_sqlite_id so re-running never duplicates records.
 * - Never prints credentials, MONGODB_URI, or personal enquiry data.
 */

const fs = require('fs');
const path = require('path');
const { DatabaseSync } = require('node:sqlite');
const { createMongoStore, DEFAULT_DB_NAME, STATUSES } = require('./db');

const isDryRun = process.argv.includes('--dry-run');
const rawDbPath = process.env.DB_PATH || 'data.db';
const sqlitePath = path.isAbsolute(rawDbPath)
  ? rawDbPath
  : path.resolve(__dirname, rawDbPath);
const mongoUri = process.env.MONGODB_URI;
const mongoDbName = process.env.MONGODB_DB || DEFAULT_DB_NAME;

function parseSqliteDate(raw) {
  if (!raw) return new Date();
  const iso = String(raw).includes('T') ? String(raw) : `${String(raw).replace(' ', 'T')}Z`;
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

async function run() {
  if (!fs.existsSync(sqlitePath)) {
    throw new Error(`SQLite file not found at: ${sqlitePath}`);
  }

  const sqlite = new DatabaseSync(sqlitePath, { readOnly: true });
  let rows;
  try {
    rows = sqlite.prepare('SELECT id, name, email, phone, service, message, status, created_at FROM enquiries ORDER BY id ASC').all();
  } finally {
    sqlite.close();
  }

  console.log(`Found ${rows.length} enquiry record(s) in SQLite (${sqlitePath}).`);
  if (isDryRun) {
    console.log('Dry run mode: no MongoDB connection or writes performed.');
    return;
  }

  if (!mongoUri) {
    throw new Error('MONGODB_URI is required for live migration. Set it in server/.env or environment.');
  }

  const store = await createMongoStore({ uri: mongoUri, dbName: mongoDbName });
  let inserted = 0;
  let skipped = 0;

  try {
    for (const row of rows) {
      const status = STATUSES.includes(row.status) ? row.status : 'new';
      const doc = {
        name: String(row.name || '').trim(),
        email: String(row.email || '').trim(),
        phone: String(row.phone || '').trim(),
        service: String(row.service || 'General').trim() || 'General',
        message: String(row.message || '').trim(),
        status,
        created_at: parseSqliteDate(row.created_at),
        legacy_sqlite_id: Number(row.id),
      };

      const res = await store.collection.updateOne(
        { legacy_sqlite_id: doc.legacy_sqlite_id },
        { $setOnInsert: doc },
        { upsert: true }
      );

      if (res.upsertedCount > 0) inserted += 1;
      else skipped += 1;
    }
  } finally {
    await store.close();
  }

  console.log(`Migration complete (${mongoDbName}.enquiries): ${inserted} inserted, ${skipped} skipped (already present).`);
}

run().catch((err) => {
  console.error('Migration failed:', err.message);
  process.exit(1);
});
