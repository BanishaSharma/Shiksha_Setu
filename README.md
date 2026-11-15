# ShikshaSetu — Punjab Government School Learning Platform

Web platform for Classes 8–10 (Punjab, India) with Student, Teacher, and Administrator roles. Source lives in `code/quiz-frontend`, `code/quiz-backend`, and `code/quiz-database`.

## Progress Checklist & Status

### Completed
- **Role-based Authentication & Security Lifecycle**: Secure JWT auth with email verification tokens, single-use teacher invitation tokens, password reset flow, and account deactivation.
- **Student Learning Experience**: Timed MCQ engine, server-side scoring, attempt history, chapter-wise progress, instant pedagogical explanations in English and Punjabi (Gurmukhi).
- **Verified Chapter-wise Quizzes across Classes 8–10**:
  - **Class 8**: Mathematics (Rational Numbers, Linear Equations in One Variable), Science (Force and Pressure), English (The Best Christmas Present in the World), Social Science (How, When and Where), Punjabi (ਵਿਆਕਰਣ: ਨਾਂਵ ਅਤੇ ਲਿੰਗ).
  - **Class 9**: Mathematics (Number Systems, Polynomials), Science (Matter in Our Surroundings), English (The Fun They Had), Social Science (The French Revolution), Punjabi (ਵਿਆਕਰਣ: ਕਿਰਿਆ ਅਤੇ ਕਾਲ).
  - **Class 10**: Mathematics (Real Numbers - Easy, Medium, Hard 20 Qs), Science (Light - Reflection and Refraction), English (A Letter to God), Social Science (The Rise of Nationalism in Europe), Punjabi (ਵਿਆਕਰਣ: ਵਾਕ ਅਤੇ ਵਿਸ਼ਰਾਮ ਚਿੰਨ੍ਹ).
  - All 17 chapters across Classes 8–10 have published quizzes with verified bilingual questions, authentic Gurmukhi translations, and explanations.
- **Enhanced Excel Quiz Import & Export**:
  - Official downloadable bilingual Excel template with explanation columns and instructions sheet (`/api/teacher/quizzes/template-excel`).
  - Pre-generated downloadable sample quizzes for Class 8 Science, Class 9 Math, and Class 10 Real Numbers (Easy, Medium, Hard) & Science (`/api/teacher/quizzes/sample-excel/:level`).
  - Multi-quiz batch ingestion with auto-grouping by chapter/title, automatic class/subject/chapter detection, and support for explanations and Punjabi (`explanation_pa`).
  - Teacher UI for uploading `.xlsx`, viewing row-level validation errors, and instant list refresh.
  - Safe handling of unanswered/skipped questions in PostgreSQL database (Migration `006_allow_unanswered_questions.sql`).
- **Complete Punjabi (Gurmukhi) Typography & Bilingual Dictionary**:
  - Google Font `Noto Sans Gurmukhi` loaded in `index.html` with CSS typography rules in `index.css`.
  - Full bidirectional dictionary symmetry between English and Punjabi across navigation, questions, options, explanations, errors, and empty states.
  - Automatic `document.documentElement.lang` synchronization and localStorage persistence.
- **Teacher Tools & Analytics**: Assigned classes and students, quiz builder/editor with draft/publish toggles, class averages, weak chapters, and student doubt response thread.
- **Administrator Management**: Student enrollment, teacher provisioning with invitation tokens, class and subject allocations, platform audit logs with sensitive data scrubbing.

### Tests Executed & Passed
- `node tools/verify_excel_and_curriculum.mjs`: **29 PASSED, 0 FAILED** (Excel import/template/samples, complete curriculum coverage, Gurmukhi Unicode delivery).
- `node tools/final_e2e_verification.mjs`: **18 PASSED, 0 FAILED** (Full real-world lifecycle from admin teacher provisioning to student doubt resolution).
- `node tools/security_test_suite.mjs`: **26 PASSED, 0 FAILED** (19 security vectors including token single-use, role boundaries, and audit scrubbing).
- `node tools/verify_all_scenarios.mjs`: **26 PASSED, 0 FAILED** (Role-based access, student class scoping, teacher quizzes, doubt threads, admin stats).
- Backend unit tests (`code/quiz-backend/npm test`): **8 PASSED, 0 FAILED** (Scoring logic & i18n schema validations).
- Frontend translation tests (`code/quiz-frontend/npm test`): **2 PASSED, 0 FAILED** (100% key parity).
- Frontend production build (`code/quiz-frontend/npm run build`): **Succeeded in 970ms** with zero errors.
- Backend TypeScript compilation (`code/quiz-backend/npm run build`): **Succeeded** with zero errors.

### Local Development Setup & Execution
0. **Install**: `npm run install:all` (installs backend and frontend dependencies)
1. **Backend**: `npm run dev:backend` (Runs on `http://localhost:5000`)
2. **Frontend**: `npm run dev:frontend` (Runs on `http://localhost:5173`, proxies `/api` to port 5000)
3. **Database migrations**: `npm run db:migrate`
4. **Accounts**: the platform ships with one account, the state administrator (`admin@shikshasetu.gov.in`). Teachers are added by invite and students through registration, both from the admin dashboard. No demo logins exist and no credentials are shown on the login page.

## Setup

PostgreSQL 14+ and Node.js 20+. Copy `code/quiz-backend/.env.example` to `code/quiz-backend/.env`. Create database `shikshasetu_quiz`. Frontend Vite proxies `/api` to `http://localhost:5000`.

## Project structure

```
api/index.js              Vercel function entry point (wraps the Express app)
vercel.json               Vercel build + routing configuration
code/quiz-backend         Express + TypeScript API (src/, built to dist/)
code/quiz-frontend        React + Vite + Tailwind single-page app
code/quiz-database        SQL schema and migrations
new_quizzes               Bilingual quiz content modules (source of truth for seeding)
tools/                    Database, translation, seeding and verification scripts
data_cleanup              Backups of removed/misfiled quizzes
data_pa_class10           Class 10 Punjabi translation batches (applied)
data_pa_all_classes       All-classes Punjabi translation batches (applied)
docs/                     MkDocs documentation source
```

Root scripts: `npm run build` (backend + frontend), `npm test` (backend unit tests + frontend i18n parity), `npm run typecheck`, `npm run db:migrate`, `npm run db:seed`, `npm run seed:quizzes`.

## Deployment (Vercel)

The repository deploys as a single Vercel project: the React build is served statically from `code/quiz-frontend/dist`, and the whole Express API runs as one Node function at `api/index.js`. `vercel.json` rewrites `/api/*` to that function and everything else to `index.html` so client-side routes work on refresh.

The backend needs a hosted PostgreSQL database (Neon, Supabase, RDS, …) — Vercel does not provide one.

1. Create the Postgres database (e.g. a free Neon or Supabase project) and copy its connection string. For Neon use the **pooled** string and keep `?sslmode=require`.
2. Keep the hosted URL separate from local development. Local dev keeps using the `PG*` settings in `code/quiz-backend/.env`; the hosted URL lives in its own gitignored file:
   ```shell
   cp code/quiz-backend/.env.hosted.example code/quiz-backend/.env.hosted
   # paste the Neon URL into DATABASE_URL inside .env.hosted
   ```
3. Create the schema on the hosted database and copy the content from your local one:
   ```shell
   npm run db:migrate:hosted   # schema: 8 migrations
   npm run db:load:hosted      # 600 quizzes, 8550 questions, the admin account
   ```
   `tools/load_hosted_db.mjs` reads the local database through the `PG*` settings in `.env` and writes to the hosted `DATABASE_URL`, copying tables in foreign-key order and skipping rows that already exist — safe to re-run. For a completely empty database without the local copy, `npm run db:seed:hosted` creates just the administrator.
4. Import the repo at [vercel.com/new](https://vercel.com/new); Framework Preset **Other**, root directory **repo root**. The build/install commands come from `vercel.json`, so nothing needs filling in.
5. Add environment variables under **Settings → Environment Variables** (Production and Preview):
   - `DATABASE_URL` — the hosted Postgres URL (include `?sslmode=require`)
   - `JWT_SECRET` — a long random string (do not reuse the local one)
   - `FRONTEND_URL` — the deployment URL, e.g. `https://shikshasetu.vercel.app`
   - Do **not** set `NODE_ENV`: Vercel provides it for the runtime, and setting it as a project variable makes `npm install` skip the dev dependencies the build needs (`tsc`, `vite`).
   - Optional: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM` for real email delivery; without them reset/invite emails are logged to the function console.
   - Optional: `PG_POOL_MAX` (defaults to 3 per function instance on Vercel).
6. Deploy. `https://<project>.vercel.app/api/health` should return `{"success":true,…}`.

Notes: the filesystem is read-only and ephemeral on Vercel, so nothing is written to disk at runtime; serverless instances are reused, so the pg pool stays small (`PG_POOL_MAX`). Use a pooled connection string (`-pooler`) if your database provider offers one.

---

# UCS503P Project Template

This is a project template for UCS503P Project (2026-27
ODD). 

There are 3 reports in LaTeX format, namely *a*)
Project Proposal, *b*) Project Report Prototype Stage,
and *c*) Project Report Final -- each in their
respective folders.

Journals are stacked under the folder `journals`, one
folder for each team member.  A sample entry has been
made for example.

The source code is contained within the folder `code`.

The documentation is under folder `docs`.

All other aspects of code organisation are left to the
discretion of the user(s).


## Docs

As of now, the `docs` is just an organised collection
of markdown (`md`) files.  But the build procedure is
using [`mkdocs`](https://google.com/search?q=mkdocs)
backend.  As a result, any commit into the `master`
branch of github repository would result in CI/CD based
build and deployment of the documentation including the
journals.

For a local DEV-version of the docs for viewing and
testing, install the local env and issue the following
command:

``` shell
make docs
```

# Student Learning Platform

A web-based Student Learning Platform designed to help students learn through interactive quizzes and track their progress.

## Tech Stack

### Frontend
- React
- Tailwind CSS

### Backend
- Node.js
- Express.js

### Database
- PostgreSQL

## Current Module

We are currently developing the Quiz Module.

## Team

- Member 1
- Member 2
- Member 3
- Member 4

### Local `env` for `docs`

``` shell

```
