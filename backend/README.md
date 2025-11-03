# Alumnet Backend

This repository contains a minimal, local-first backend for the Alumnet frontend. It's built with Node.js and Express, uses SQLite for development, and exposes a small JSON API that the static HTML pages can call.

Goals
- Provide a lightweight, easy-to-run backend for local development.
- Implement user authentication (registration/login) using bcrypt + JWT.
- Serve the existing static frontend files and provide REST endpoints for future resources (events, jobs, stories, donations).

Contents
- `index.js` — Express server and middleware (CSP, static serving, routes).
- `db.js` — tiny wrapper around `better-sqlite3` with an `init()` function.
- `routes/` — `auth.js`, `users.js` (register/login and protected user endpoint).
- `.env.example` — sample environment variables.
- `data.sqlite3` — (created at runtime) SQLite file used in dev.

Prerequisites
- Node.js 16+ (LTS recommended)
- npm (bundled with Node)

Quick start (Windows PowerShell)

1. Install dependencies

```powershell
cd backend
npm install
```

2. Create a `.env` file

```powershell
copy .env.example .env
# Edit .env and set JWT_SECRET for production use
```

3. Run the server

```powershell
npm run dev   # uses nodemon if installed
# or
npm start
```

By default the server listens on `http://localhost:4000`.

What this backend provides (current)
- POST /api/auth/register — Register a new user.
	- Request JSON: { name, email, password }
	- Response: { success: true, data: { user, token } }

- POST /api/auth/login — Login existing user.
	- Request JSON: { email, password }
	- Response: { success: true, data: { user, token } }

- GET /api/users/me — Protected endpoint returning the current user.
	- Requires header: Authorization: Bearer <token>
	- Response: { success: true, data: { id, name, email, role, created_at } }

- GET /api/health — Simple health check returning { status: 'ok' }.

- GET /.well-known/appspecific/com.chrome.devtools.json — Small JSON used to avoid DevTools 404 probes.

Data contract and errors
- Successful responses follow: { success: true, data: ... }
- Errors use HTTP status codes and return JSON: { error: '<message>' }
- Auth tokens: JWT signed with `JWT_SECRET`, expiry 7 days by default.

Database
- Development: `better-sqlite3` file at the path configured by `DB_PATH` (.env). If not provided, defaults to `./backend/data.sqlite3`.
- The `db.init()` function creates a simple `users` table:

	id INTEGER PRIMARY KEY AUTOINCREMENT
	name TEXT NOT NULL
	email TEXT NOT NULL UNIQUE
	password_hash TEXT NOT NULL
	role TEXT DEFAULT 'user'
	created_at DATETIME DEFAULT CURRENT_TIMESTAMP

- For production you should migrate to Postgres (or another server RDBMS) and use a proper migration tool (Knex.js, Sequelize migrations, Flyway, etc.).

Security notes
- Set a strong `JWT_SECRET` in `.env` before deploying. The repo uses a development fallback secret if one isn't provided.
- Passwords are hashed with `bcryptjs` (salt + hash). Do not store plaintext passwords.
- Content Security Policy (CSP) is configured via `helmet` for local development and allows the frontend to connect back to `http://localhost:4000`. Review and tighten CSP directives before production.
- CORS is enabled (wide-open) for local development. Restrict `origin` to your frontend origin(s) in production.

Usage examples (PowerShell)

Register a user

```powershell
curl -Method POST -Body (ConvertTo-Json @{name='Test User'; email='test@example.com'; password='secret'}) -ContentType 'application/json' http://localhost:4000/api/auth/register | ConvertFrom-Json
```

Login

```powershell
$resp = curl -Method POST -Body (ConvertTo-Json @{email='test@example.com'; password='secret'}) -ContentType 'application/json' http://localhost:4000/api/auth/login | ConvertFrom-Json
$token = $resp.data.token
```

Call protected endpoint

```powershell
curl -Headers @{Authorization = "Bearer $token"} http://localhost:4000/api/users/me | ConvertFrom-Json
```

Integrating with the existing static frontend
- The Express server serves the static frontend files from the project root so your pages (for example `home.html`) are reachable at `http://localhost:4000/home.html`.
- Use the browser Fetch API from the static pages to call the API endpoints above. Because the server serves both static files and API from the same origin, CORS is not required in that setup, but CORS middleware is enabled for flexibility.

Recommended next backend features (roadmap)
1. Design API spec for core resources: events, jobs, stories, donations (models, endpoints, pagination).
2. Input validation using a library (Zod or Joi) on all endpoints.
3. Add tests (Jest / Supertest) for auth and critical endpoints.
4. Add migrations and seed scripts (Knex or Sequelize) and provide a Postgres config for production.
5. Add role-based access control (admin vs user) and rate-limiting for public endpoints.

Deployment notes
- For production consider:
	- Use Postgres (managed DB), and a migration tool.
	- Deploy Node app to a platform like Heroku, Render, Fly.io, or a container (Docker) on any platform.
	- Ensure `JWT_SECRET` and DB credentials are stored in environment variables and not checked into source.
	- Tighten CSP and CORS to only allow trusted origins.

Troubleshooting
- If you get a 404 when fetching `/.well-known/appspecific/...`, restart the server — that route is provided by the current scaffold.
- If your browser logs a CSP violation, inspect the document response headers in DevTools → Network → click document → Response Headers → `content-security-policy`.

Files changed by this scaffold
- `backend/index.js` — server and middleware
- `backend/db.js` — sqlite wrapper
- `backend/routes/auth.js` — register/login
- `backend/routes/users.js` — protected user endpoint
- `backend/.env.example` — environment variable sample

Contact & support
- If you want I can:
	- Add the remaining CRUD endpoints (events, jobs, stories, donations) and their DB schemas.
	- Add frontend examples (AJAX) inside the existing HTML pages to demonstrate login/session flow.
	- Implement tests and CI steps.

Enjoy building Alumnet!

