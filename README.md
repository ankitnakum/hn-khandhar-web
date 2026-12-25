# Accounting and tax services website
React frontend, Express API (`server/`), SQLite database.

## Local setup (Node 22.13+)
    npm ci && npm run build
    cd server && npm ci
    cp .env.example .env
    npm run hash -- "your long password"   # paste the output line into .env, set ADMIN_EMAIL
    npm start                              # http://localhost:5000, dashboard at /admin
For frontend development also run `npm start` in the project root (proxies /api to port 5000).
Tests: `CI=true npm test -- --watchAll=false` and `npm test --prefix server`

## API
Success `{"success":true,"data":...}`, error `{"success":false,"error":{"message":"..."}}`.
Admin routes need `Authorization: Bearer <token from login>`. Tokens last 8 hours and end on restart.

| Method, URL | Auth | Body | Data returned |
|---|---|---|---|
| GET /api/health | no | | `{"status":"ok"}` |
| POST /api/auth/login | no | email, password | `{"token":"..."}` |
| POST /api/auth/logout | yes | | null |
| POST /api/enquiries | no | name, email, phone, message, service (optional) | `{"id":1}` (201) |
| GET /api/enquiries | yes | | list |
| GET /api/enquiries/:id | yes | | one enquiry |
| PATCH /api/enquiries/:id | yes | any of the above fields, status (new/contacted/closed) | updated enquiry |
| DELETE /api/enquiries/:id | yes | | null |

Errors: 400, 401, 404, 429 (10 logins or submissions per IP per 10 minutes), 500.

## Database
SQLite file at DB_PATH, table `enquiries` (id, name, email, phone, service, message, status, created_at),
created automatically. Back up the file regularly.

## Deploy (one Node service serves site and API, so no CORS setup is needed)
1. Choose a Node 22.13+ host with a persistent disk and HTTPS (VPS, or a paid Render web service with a disk).
2. Push the project to a private Git repository.
3. Build command: `npm ci && npm run build && npm ci --prefix server`
4. Start command: `npm start --prefix server`
5. Set ADMIN_EMAIL, ADMIN_PASSWORD_HASH, DB_PATH (on the persistent disk), TRUST_PROXY=1 (behind one proxy) and PORT if the host does not set it.
6. Open /api/health, send a test enquiry, check it at /admin, then delete it.

Leave REACT_APP_API_URL and CORS_ORIGINS empty unless the frontend is hosted separately.

## Email alerts (optional)
Set SMTP_URL (e.g. smtps://user:app-password@smtp.example.com:465; URL-encode @ as %40 in the user or password), MAIL_FROM and NOTIFY_TO in server/.env or the host settings. A mail failure is logged; the enquiry is still saved.

## Security notes
HTTPS is required. Set TRUST_PROXY=1 behind one proxy (needed for correct rate limits and HSTS). No Content-Security-Policy is set. Rate limits and sessions reset on restart. Run one instance only.

## Privacy Policy: information needed from the client
The form collects name, phone, email and message, stored in SQLite and optionally emailed. Before publishing a policy, confirm: legal business name and address, privacy contact, how long enquiries are kept, who can access them, hosting and email providers, any sharing with others, and how people can request correction or deletion. Have a legal adviser check it.

## Handover: information needed from the client
- Page for "GST & Income Tax", "PAN & TAN", "Financial Consultancy" and "Tax Solutions" links (they open /service for now).
- Verify figures on service pages (years, returns filed, clients, 100%, 24/7) and "From 1990" (conflicts with "15+ years").
- Verify the promotional video, map location, address, phone, email and working hours.
- Genuine testimonials, if wanted (sample ones removed). Privacy Policy and Terms (see above).
- SMTP_URL, MAIL_FROM, NOTIFY_TO; hosting account, domain, admin email and password; template licence.

/servicedetails held only sample text and now redirects to /service.
