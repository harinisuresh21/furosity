# Furosity Edutech

A responsive Next.js public website with a FastAPI service and PostgreSQL persistence. The home page uses the approved portrait, rendered separately from the live navigation, text and controls. The catalog and Python detail page follow the accompanying approved screens.

## Run on Windows

Start Docker Desktop, then run this command from the project directory in PowerShell.

```powershell
.\Start-Furosity.ps1
```

Open [Furosity](http://localhost:3000). The script creates a local database password on first use and starts the three services. To stop the services and retain the database, run `docker compose down`.

## Local development

Use Node 22.13+ and Python 3.12. Set `DATABASE_URL` to a dedicated PostgreSQL database with permission to create tables. FastAPI creates its schema and seeds the course catalog on startup. Seed data inserts missing courses and refreshes catalog ordering.

From `backend`, create a virtual environment, install `requirements.txt`, and run `python -m uvicorn main:app --port 8014 --reload`. From `frontend`, run `npm ci` and `npm run dev`. Requests to `/api/*` go through Next.js to FastAPI. `API_INTERNAL_URL` defaults to `http://127.0.0.1:8014`. Set it at build and runtime if changing the API address.

## Included flows

- Homepage, 15-second visual tour, course catalog with search and filters, individual course pages with expandable syllabuses, and the learning, about and internship pages.
- Student registration, sign-in, sign-out and a private dashboard. The server stores salted scrypt password hashes and issues expiring HTTP-only sessions.
- Students can register interest in a course and find it again in their dashboard. Duplicate saves produce one record.
- Admin accounts see course interest totals. Mentors see their assigned courses. Public registration always creates a student account. Staff role assignment is an operator action in the database.

## Launch configuration

The current product is a local first implementation. The sample syllabuses and project descriptions are proposed launch content. Cohort dates, fees and internship vacancies require actual program data. There is no payment collection, LMS delivery, internship application workflow or separate portal host in this release. The dashboard currently uses the main site's `/dashboard` route.

Use HTTPS and `COOKIE_SECURE=true` when deploying. Keep the database password private. The Compose web port binds to localhost by default.