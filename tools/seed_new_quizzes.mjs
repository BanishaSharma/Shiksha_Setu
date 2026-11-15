/**
 * Seeds the replacement Easy/Medium/Hard quizzes for the chapters that lost
 * their only quizzes during the cleanup, and replaces the misfiled
 * "Class 10 Mathematics: Real Numbers (Easy Level)" quiz that was sitting in
 * Class 8 Rational Numbers.
 *
 *   node tools/seed_new_quizzes.mjs
 *
 * Content lives in new_quizzes/*.mjs (English + Punjabi per question).
 * Idempotent: a quiz is skipped if the chapter already has a quiz with that title.
 */
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
import dotenv from "../code/quiz-backend/node_modules/dotenv/lib/main.js";

const ROOT = path.resolve(import.meta.dirname, "..");
dotenv.config({ path: path.join(ROOT, "code/quiz-backend/.env"), quiet: true });

const DIR = path.join(ROOT, "new_quizzes");
const CLEANUP_DIR = path.join(ROOT, "data_cleanup");
const MISFILED_QUIZ_ID = 71; // Class 10 Real Numbers quiz wrongly placed in Class 8 Rational Numbers
const LEVELS = [
  { key: "easy", label: "Easy", desc: "foundation level" },
  { key: "medium", label: "Medium", desc: "application level" },
  { key: "hard", label: "Hard", desc: "reasoning level" }
];
const DURATION = 15;
const MARKS = 10;

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const files = fs.readdirSync(DIR).filter((f) => f.endsWith(".mjs")).sort();

// Teacher user id per class, taken from the existing class assignments.
const teacherRows = (
  await client.query(`
    select distinct cl.name as "className", u.id as "userId"
    from teacher_class_assignments tca
    join teachers t on t.id = tca.teacher_id
    join users u on u.id = t.user_id
    join classes cl on cl.id = tca.class_id
    order by cl.name, u.id`)
).rows;
const teacherByClass = {};
for (const r of teacherRows) teacherByClass[r.className] ??= r.userId;

let created = 0;
let skipped = 0;
let questions = 0;
const problems = [];

for (const file of files) {
  const mod = (await import(pathToFileURL(path.join(DIR, file)).href)).default;

  // content validation before touching the database
  for (const level of LEVELS) {
    const qs = mod.levels?.[level.key];
    if (!Array.isArray(qs) || qs.length === 0) {
      problems.push(`${file}: missing ${level.key} level`);
      continue;
    }
    qs.forEach((q, i) => {
      const at = `${file}:${level.key}#${i + 1}`;
      if (!q.q || !q.pq) problems.push(`${at}: missing stem`);
      if (!Array.isArray(q.o) || q.o.length !== 4) problems.push(`${at}: needs 4 options`);
      if (!Array.isArray(q.po) || q.po.length !== 4) problems.push(`${at}: needs 4 Punjabi options`);
      if (!Number.isInteger(q.ans) || q.ans < 0 || q.ans > 3) problems.push(`${at}: bad answer index`);
    });
  }
  if (problems.length) continue;

  for (const level of LEVELS) {
    const title = `${mod.titlePrefix} (${level.label} Level)`;
    const exists = await client.query("select 1 from quizzes where chapter_id = $1 and title = $2", [
      mod.chapterId,
      title
    ]);
    if (exists.rowCount > 0) {
      skipped += 1;
      continue;
    }

    const description = `${mod.descriptionBase}. ${level.label} level: ${level.desc} (${mod.levels[level.key].length} questions, ${DURATION} minutes)`;
    const quiz = await client.query(
      `insert into quizzes (chapter_id, title, description, duration_minutes, total_marks, created_by, status)
       values ($1, $2, $3, $4, $5, $6, 'published') returning id`,
      [mod.chapterId, title, description, DURATION, MARKS, teacherByClass[mod.class] ?? null]
    );
    const quizId = quiz.rows[0].id;

    const rows = mod.levels[level.key];
    for (let i = 0; i < rows.length; i++) {
      const q = rows[i];
      await client.query(
        `insert into questions
           (quiz_id, question_text, option_a, option_b, option_c, option_d, correct_answer, question_order,
            question_text_pa, option_a_pa, option_b_pa, option_c_pa, option_d_pa)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13)`,
        [
          quizId,
          q.q,
          q.o[0],
          q.o[1],
          q.o[2],
          q.o[3],
          ["A", "B", "C", "D"][q.ans],
          i + 1,
          q.pq,
          q.po[0],
          q.po[1],
          q.po[2],
          q.po[3]
        ]
      );
      questions += 1;
    }
    created += 1;
    console.log(`created #${quizId} ${title} (${rows.length} questions)`);
  }
}

// Replace the misfiled Class 10 quiz with a backup, taken before deleting it.
const misfiled = await client.query(
  `select qz.*, (select json_agg(qq) from questions qq where qq.quiz_id = qz.id) as questions
     from quizzes qz where qz.id = $1`,
  [MISFILED_QUIZ_ID]
);
if (misfiled.rowCount > 0 && /Class 10 Mathematics: Real Numbers/.test(misfiled.rows[0].title)) {
  fs.mkdirSync(CLEANUP_DIR, { recursive: true });
  fs.writeFileSync(
    path.join(CLEANUP_DIR, "misfiled_real_numbers_quiz.json"),
    JSON.stringify(misfiled.rows[0], null, 2),
    "utf8"
  );
  await client.query("delete from quizzes where id = $1", [MISFILED_QUIZ_ID]);
  console.log(`removed misfiled quiz #${MISFILED_QUIZ_ID} (backed up to data_cleanup/misfiled_real_numbers_quiz.json)`);
} else {
  console.log(`misfiled quiz #${MISFILED_QUIZ_ID} already absent`);
}

console.log(`\nquizzes created: ${created}, skipped (already present): ${skipped}, questions created: ${questions}`);
if (problems.length) {
  console.error(`\n${problems.length} content problem(s):`);
  for (const p of problems.slice(0, 20)) console.error("  - " + p);
}

await client.end();
process.exit(problems.length ? 1 : 0);
