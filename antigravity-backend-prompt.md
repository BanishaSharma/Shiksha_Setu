# PROMPT FOR ANTIGRAVITY — ShikshaSetu Backend (Quiz Feature)

## 0. Before you generate anything

Inspect the actual repository state first. Do not assume file contents from this
prompt are exactly what's on disk — treat this prompt as context, not ground truth.

Run/check:
```
git status
git branch
tree /F code
```
And read the actual contents of:
```
code/quiz-backend/package.json
code/quiz-backend/tsconfig.json
code/quiz-backend/src/app.ts
code/quiz-backend/src/server.ts
code/quiz-backend/src/routes/quiz.routes.ts
code/quiz-backend/src/controllers/quiz.controller.ts
code/quiz-backend/src/services/quiz.service.ts
code/quiz-backend/src/data/mockData.ts
code/quiz-database/
```

If any of these differ from what's described below, **trust the repository, not
this prompt**, and tell me the discrepancy before making changes. Do not delete
or overwrite working files unnecessarily.

## 1. Project context

Full-stack education platform ("ShikshaSetu") for government school students in
Classes 8–10. Students take chapter-wise quizzes; teachers view analytics and
answer doubts. English + Punjabi medium support is a long-term requirement (not
this phase).

Repo: `https://github.com/BanishaSharma/ucs503p-202627_Student_Learning_Platform`
Relevant folders: `code/quiz-backend`, `code/quiz-database`, `code/quiz-frontend`.

## 2. Current backend state (as of last known checkpoint)

- Node v24.13.0, npm 11.6.2, TypeScript, Express ^5.x, `tsx` for dev.
- `package.json` has `"type": "module"` — ESM throughout. All relative imports
  use `.js` extensions even in `.ts` source files (e.g. `import app from "./app.js"`).
- Working health check at `GET /api/health`.
- A quiz-browsing feature was scaffolded using **mock/hardcoded data** as a
  stand-in for the database, with this layering:
  ```
  src/routes/quiz.routes.ts        -> maps URLs to controller functions
  src/controllers/quiz.controller.ts -> reads req, calls service, writes res
  src/services/quiz.service.ts     -> business logic, currently reads src/data/mockData.ts
  src/data/mockData.ts             -> TEMPORARY hardcoded classes/subjects/chapters/quizzes/questions
  ```
  Endpoints already working: `GET /api/classes`, `GET /api/classes/:classId/subjects`,
  `GET /api/subjects/:subjectId/chapters`, `GET /api/chapters/:chapterId/quizzes`,
  `GET /api/quizzes/:quizId/questions` (this last one must never include the
  `correctAnswer` field in the response).

**Your job is to replace the mock data layer with a real PostgreSQL-backed
implementation, and extend it to cover quiz attempts/scoring — without changing
the route/controller contracts the frontend team may already be integrating
against.** Keep the same URL paths and response shape (`{ success, data }`)
unless there's a strong reason to change them, and flag it if you do.

## 3. Required architecture (must match, don't restructure)

```
src/
├── app.ts
├── server.ts
├── routes/
├── controllers/
├── services/
├── db/            <- new: pg connection pool + query helpers
├── schemas/        <- new: request validation (e.g. zod)
├── middleware/     <- new: error handler, async wrapper
├── types/
└── utils/
```

Layering rule: controllers never touch the database directly, and services never
touch `req`/`res` directly. All SQL lives in the service layer or a dedicated
`db/` query module.

## 4. Database (`code/quiz-database`)

Target: **PostgreSQL**. This folder currently has no real implementation — design
it properly, don't just create tables ad hoc.

Core entities for the quiz feature (ignore auth/users/schools/queries for now —
that's a later phase, but design foreign keys so those tables can be added
without breaking this schema):

```
classes        (id, name)
subjects       (id, class_id FK, name)
chapters       (id, subject_id FK, name)
quizzes        (id, chapter_id FK, title)
questions      (id, quiz_id FK, question_text, option_a, option_b, option_c, option_d, correct_answer)
quiz_attempts  (id, student_id, quiz_id FK, score, total_questions, attempted_at)
answers        (id, attempt_id FK, question_id FK, selected_answer, is_correct)
```

`student_id` on `quiz_attempts` can be a plain integer/UUID column with no FK
for now (no `users`/`students` table exists yet) — comment clearly that this
will become a real foreign key once auth is built.

Provide:
- A migration tool/approach (e.g. `node-pg-migrate` or plain numbered `.sql`
  files in `code/quiz-database/migrations/`) — pick one and explain why briefly
  in a README in that folder.
- Seed data matching (or extending) the shape currently in `mockData.ts`, so
  existing manual tests still pass once the DB is wired in.
- A `.env.example` in `quiz-backend/` documenting required vars
  (`DATABASE_URL`, `PORT`, etc.) — never commit real credentials or a real `.env`.

## 5. Required endpoints for this phase

Keep the existing five read endpoints, backed by real SQL queries instead of
`mockData.ts`. Add:

```
POST /api/quizzes/:quizId/attempts
```

Behavior:
- Accepts `{ answers: [{ questionId, selectedAnswer }] }` from the client.
- **The backend, not the frontend, determines the score.** Look up each
  question's `correct_answer` from the database and compare server-side.
- Never trust a client-submitted score field if one is present — ignore it.
- Insert a row into `quiz_attempts` and one row per answer into `answers`.
- Respond with the computed score, e.g.
  `{ success: true, data: { score, totalQuestions, attemptId } }`.
- Validate the request body (question IDs exist, belong to the given quiz,
  answers are one of A/B/C/D) before touching the database — use a schema
  validation library (e.g. zod) in `src/schemas/`, not manual if-chains.

## 6. Cross-cutting requirements

- **Error handling**: centralized error-handling middleware in `middleware/`,
  not try/catch scattered ad hoc in every controller. Use an `asyncHandler`
  wrapper so controllers can `throw` and have it caught centrally.
- **SQL safety**: parameterized queries only. No string-concatenated SQL, ever.
- **Security**: never return `correct_answer` in any GET response. Never log
  full request bodies containing answers in a way that could leak them.
- **Consistency check**: run `npm run dev` and manually re-verify all five
  existing GET endpoints plus the new POST endpoint work identically to how
  they worked with mock data (same response shape), before considering this done.
- **Do not** touch authentication, teacher dashboard, doubt/query system,
  gamification, or Punjabi-medium content — out of scope for this phase.

## 7. What I want back from you

1. A short explanation of the migration/seed approach chosen and why.
2. All new/changed files, organized by the folder structure in section 3.
3. The exact commands to run migrations, seed the database, and start the dev
   server.
4. A list of manual test steps (URLs + expected JSON) I can use to verify
   everything works, matching the format of the test table already used for
   the mock-data version of these endpoints.
5. Explicit note of anything you changed from the existing route/controller/
   service contracts, and why.

## 8. Git

Work on a new branch off `development` (not `master`, which is protected):
```
feature/quiz-database-integration
```
Commit in logical chunks (e.g. "feat: add db connection pool", "feat: migrate
quiz schema", "feat: replace mock data with SQL queries", "feat: add attempt
submission + scoring endpoint") rather than one giant commit.
