# Demo App

Minimal three-part web app (frontend, backend, database design) for testing a hosting provider setup.

## Structure
- `frontend/` static site
- `backend/` Node/Express API
- `db/` SQL schema

## What it does
A tiny "Shoutboard": type a short message and it saves it (or simulates saving) and returns the latest messages.

## Configuration
Backend expects environment variables:
- `PORT` (default: 3000)
- `DATABASE_URL` (for production; when set, backend uses Postgres)
- `SQLITE_PATH` (for local dev; default: ./shoutboard.db)
- `APP_NAME` (default: Demo App)
- `ALLOW_ANON` (default: true)

Note: If `DATABASE_URL` is set, Postgres is used. Otherwise SQLite is used.

## Quick start (local)
1) Backend
```sh
cd backend
cp .env.example .env
npm install
npm run dev
```

2) Frontend
Open `frontend/index.html` in a browser, or host it as static files. Set `API_BASE_URL` in `frontend/app.js` if needed.

## Database
Apply `db/schema.sql` to your Postgres database.
