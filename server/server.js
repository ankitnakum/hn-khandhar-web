const path = require('path');
const fs = require('fs');
const { createMongoStore, DEFAULT_DB_NAME } = require('./db');
const createApp = require('./app');

const {
  ADMIN_EMAIL,
  ADMIN_PASSWORD_HASH = '',
  MONGODB_URI,
  MONGODB_DB = DEFAULT_DB_NAME,
  CORS_ORIGINS = '',
  PORT = 5000,
  TRUST_PROXY,
  SMTP_URL,
  MAIL_FROM,
  NOTIFY_TO,
} = process.env;

if (!ADMIN_EMAIL || !/^[a-f0-9]+:[a-f0-9]{128}$/i.test(ADMIN_PASSWORD_HASH)) {
  throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD_HASH (run: npm run hash --prefix server)');
}

if (!MONGODB_URI) {
  throw new Error('Set MONGODB_URI in server/.env or your host environment variables');
}

let notify;
if (SMTP_URL && MAIL_FROM && NOTIFY_TO) {
  const mail = require('nodemailer').createTransport(SMTP_URL);
  notify = (v) =>
    mail.sendMail({
      from: MAIL_FROM,
      to: NOTIFY_TO,
      replyTo: v.email,
      subject: `New website enquiry (${v.service})`,
      text: `Name: ${v.name}\nPhone: ${v.phone}\nEmail: ${v.email}\nService: ${v.service}\n\n${v.message}`,
    });
}

console.log(`Email alerts: ${notify ? 'on' : 'off (SMTP_URL, MAIL_FROM, NOTIFY_TO not all set)'}`);

const origins = CORS_ORIGINS.split(',')
  .map((o) => o.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const buildDir = path.join(__dirname, '../build');
const build = fs.existsSync(buildDir) ? buildDir : null;

async function start() {
  let store;
  try {
    store = await createMongoStore({ uri: MONGODB_URI, dbName: MONGODB_DB });
    console.log(`Connected to MongoDB database "${MONGODB_DB}"`);
  } catch (err) {
    // Log safe error summary only — never print MONGODB_URI or credentials
    console.error('Failed to connect to MongoDB Atlas:', err.code || err.name);
    process.exit(1);
  }

  const app = createApp({
    store,
    notify,
    email: ADMIN_EMAIL,
    hash: ADMIN_PASSWORD_HASH,
    origins,
    build,
    proxy: TRUST_PROXY === '1',
  });

  const server = app.listen(PORT, () => {
    console.log(`Listening on http://localhost:${PORT}`);
  });

  // Graceful shutdown for Render restarts/deploys so MongoDB closes cleanly
  const shutdown = (signal) => {
    console.log(`${signal} received: closing server and MongoDB connection...`);
    server.close(async () => {
      try {
        await store.close();
      } catch (err) {
        console.error('Error closing MongoDB connection:', err.code || err.name);
      }
      process.exit(0);
    });
    setTimeout(() => process.exit(1), 10000).unref();
  };

  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('SIGINT', () => shutdown('SIGINT'));
}

start();
