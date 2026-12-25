const path = require('path');
const fs = require('fs');

const {
  ADMIN_EMAIL,
  ADMIN_PASSWORD_HASH = '',
  CORS_ORIGINS = '',
  DB_PATH = 'data.db',
  PORT = 5000,
  TRUST_PROXY,
  SMTP_URL,
  MAIL_FROM,
  NOTIFY_TO,
} = process.env;

if (!ADMIN_EMAIL || !/^[a-f0-9]+:[a-f0-9]{128}$/i.test(ADMIN_PASSWORD_HASH)) {
  throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD_HASH (run: npm run hash)');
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
  .map((o) => o.trim())
  .filter(Boolean);

const buildDir = path.join(__dirname, '../build');
const build = fs.existsSync(buildDir) ? buildDir : null;

require('./app')({
  notify,
  dbPath: DB_PATH,
  email: ADMIN_EMAIL,
  hash: ADMIN_PASSWORD_HASH,
  origins,
  build,
  proxy: TRUST_PROXY === '1',
}).listen(PORT, () => console.log(`Listening on http://localhost:${PORT}`));