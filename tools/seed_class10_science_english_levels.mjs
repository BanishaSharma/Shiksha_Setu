/**
 * Seed the Class 10 Science and Class 10 English levelled quizzes (NCERT,
 * Reprint 2026-27) into the backend DB.
 *
 *   node seed_class10_science_english_levels.mjs
 *
 * Source of truth: the verified workbooks in ../quizzes/
 *   class10_science_<slug>_<level>.xlsx   (13 chapters × 3 levels = 39)
 *   class10_english_<slug>_<level>.xlsx   (28 chapters × 3 levels = 84)
 * built and read-back-verified by quizzes/<subject>/build_levels.mjs +
 * verify_levels.mjs.
 *
 * Phase 1 — archive (not delete): every legacy Class 10 Science / English
 *   quiz that is not an (Easy|Medium|Hard) Level quiz is switched to
 *   status = 'archived'. Student-facing queries only return
 *   q.status = 'published', so the old 20-question quizzes disappear from
 *   the app while their rows and quiz_attempts history stay intact.
 *   The operation is a plain UPDATE — re-running with status = 'published'
 *   restores them.
 *
 * Phase 2 — seed: 41 chapters × 3 levels (easy 10q/15min,
 *   medium 10q/15min, hard 10q/20min) = 123 quizzes, 1230 questions,
 *   created_by = user 1, status 'published', one transaction per workbook.
 *
 * Chapters are created in workbook order (First Flight poems, First Flight
 * prose, Footprints; then NCERT Science chapter order) and each chapter name
 * is taken from the workbook itself, so names match across the three levels.
 */
import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
import dotenv from "../code/quiz-backend/node_modules/dotenv/lib/main.js";
import * as xlsx from "../code/quiz-backend/node_modules/xlsx/xlsx.mjs";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config({ path: "../code/quiz-backend/.env" });
const pool = new pg.Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});

const HERE = path.dirname(fileURLToPath(import.meta.url));
const WORKBOOK_DIR = path.resolve(HERE, "..", "quizzes");
const TEACHER_USER_ID = 1; // Gurpreet Singh — Class 10 teacher

const SUBJECTS = [
  { key: "science", name: "Science", prefix: "class10_science_" },
  { key: "english", name: "English", prefix: "class10_english_" },
];
const LEVELS = ["easy", "medium", "hard"];

const HEADER = [
  "class", "subject", "chapter", "quiz_title", "quiz_description",
  "duration_minutes", "question_order", "question_text",
  "option_a", "option_b", "option_c", "option_d",
  "correct_answer", "explanation",
];

async function subjectId(className, subjectName) {
  const r = await pool.query(
    `SELECT s.id FROM subjects s JOIN classes c ON c.id = s.class_id
     WHERE c.name = $1 AND s.name = $2`,
    [className, subjectName]
  );
  if (r.rows.length !== 1)
    throw new Error(`subject ${className} / ${subjectName} not found (${r.rows.length} rows)`);
  return r.rows[0].id;
}

/** Levelled workbooks for one subject, grouped chapter-major, level order. */
function workbooksFor(subject) {
  const groups = new Map();
  for (const file of fs.readdirSync(WORKBOOK_DIR)) {
    const m = file.match(new RegExp(`^${subject.prefix}(.+)_(easy|medium|hard)\\.xlsx$`));
    if (!m) continue;
    const slug = m[1];
    if (!groups.has(slug)) groups.set(slug, {});
    groups.get(slug)[m[2]] = file;
  }
  const out = [];
  for (const [slug, byLevel] of groups) {
    for (const level of LEVELS) {
      if (!byLevel[level]) throw new Error(`${subject.name}: missing workbook for ${slug} [${level}]`);
    }
    out.push({ slug, files: LEVELS.map((l) => byLevel[l]) });
  }
  return out;
}

/** Flip legacy quizzes out of the student's view without touching attempts. */
async function archiveLegacy(subjectIdValue, subjectName) {
  const r = await pool.query(
    `UPDATE quizzes SET status = 'archived', updated_at = NOW()
     WHERE status = 'published'
       AND title NOT LIKE '%(Easy Level)'
       AND title NOT LIKE '%(Medium Level)'
       AND title NOT LIKE '%(Hard Level)'
       AND chapter_id IN (SELECT id FROM chapters WHERE subject_id = $1)
     RETURNING id, title`,
    [subjectIdValue]
  );
  console.log(`archive: ${r.rowCount} legacy ${subjectName} quiz(zes) hidden from students (attempts kept)`);
  for (const row of r.rows) console.log(`   - ${row.title}`);
}

async function main() {
  console.log("=== SEEDING CLASS 10 SCIENCE + ENGLISH LEVELLED QUIZZES ===");

  let chaptersCreated = 0, quizzesCreated = 0, questionsInserted = 0, workbooks = 0;

  for (const subject of SUBJECTS) {
    const sid = await subjectId("Class 10", subject.name);
    console.log(`\nsubject: Class 10 ${subject.name} id ${sid}`);
    await archiveLegacy(sid, subject.name);

    for (const { files } of workbooksFor(subject)) {
      for (const file of files) {
        const full = path.join(WORKBOOK_DIR, file);
        // The ESM xlsx build has no fs binding — hand it a buffer.
        const wb = xlsx.read(fs.readFileSync(full), { type: "buffer" });
        const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
        if (rows.length !== 10) throw new Error(`${file}: expected 10 rows, got ${rows.length}`);
        for (const h of HEADER) if (!(h in rows[0])) throw new Error(`${file}: missing column ${h}`);
        workbooks++;

        const chapterName = String(rows[0].chapter).trim();
        const title = String(rows[0].quiz_title).trim();
        const description = String(rows[0].quiz_description).trim();
        const duration = Number(rows[0].duration_minutes);

        const client = await pool.connect();
        try {
          await client.query("BEGIN");

          const existingChapter = await client.query(
            "SELECT id FROM chapters WHERE subject_id = $1 AND name = $2",
            [sid, chapterName]
          );
          let chapterId;
          if (existingChapter.rows.length > 0) {
            chapterId = existingChapter.rows[0].id;
          } else {
            const ins = await client.query(
              "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
              [sid, chapterName]
            );
            chapterId = ins.rows[0].id;
            chaptersCreated++;
          }

          const existingQuiz = await client.query(
            "SELECT id FROM quizzes WHERE chapter_id = $1 AND title = $2",
            [chapterId, title]
          );
          let quizId;
          if (existingQuiz.rows.length > 0) {
            quizId = existingQuiz.rows[0].id;
            await client.query("DELETE FROM questions WHERE quiz_id = $1", [quizId]);
            await client.query(
              `UPDATE quizzes SET description = $2, duration_minutes = $3, total_marks = $4,
                 created_by = COALESCE(created_by, $5), status = 'published', updated_at = NOW()
               WHERE id = $1`,
              [quizId, description, duration, rows.length, TEACHER_USER_ID]
            );
          } else {
            const ins = await client.query(
              `INSERT INTO quizzes (chapter_id, title, description, duration_minutes, total_marks, created_by, status)
               VALUES ($1, $2, $3, $4, $5, $6, 'published') RETURNING id`,
              [chapterId, title, description, duration, rows.length, TEACHER_USER_ID]
            );
            quizId = ins.rows[0].id;
            quizzesCreated++;
          }

          for (const row of rows) {
            await client.query(
              `INSERT INTO questions (
                 quiz_id, question_text, option_a, option_b, option_c, option_d,
                 correct_answer, question_order, explanation
               ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)`,
              [
                quizId,
                String(row.question_text).trim(),
                String(row.option_a).trim(),
                String(row.option_b).trim(),
                String(row.option_c).trim(),
                String(row.option_d).trim(),
                String(row.correct_answer).trim(),
                Number(row.question_order),
                String(row.explanation ?? "").trim() || null,
              ]
            );
            questionsInserted++;
          }

          await client.query("COMMIT");
          console.log(`  ✓ ${chapterName} [${rows[0].duration_minutes}min] — "${title}"`);
        } catch (err) {
          await client.query("ROLLBACK");
          console.error(`  ✗ ${chapterName} [${file}]: ${err.message}`);
          throw err;
        } finally {
          client.release();
        }
      }
    }
  }

  console.log(
    `\nDone: ${workbooks} workbooks, ${chaptersCreated} chapters created, ` +
      `${quizzesCreated} quizzes created, ${questionsInserted} questions inserted.`
  );

  for (const subject of SUBJECTS) {
    const sid = await subjectId("Class 10", subject.name);
    const summary = await pool.query(
      `SELECT ch.name AS chapter,
              count(DISTINCT q.id) FILTER (WHERE q.status = 'published') AS published,
              count(DISTINCT q.id) FILTER (WHERE q.status <> 'published') AS archived,
              count(qu.id) AS questions
       FROM chapters ch
       LEFT JOIN quizzes q ON q.chapter_id = ch.id
       LEFT JOIN questions qu ON qu.quiz_id = q.id
       WHERE ch.subject_id = $1
       GROUP BY ch.id, ch.name ORDER BY ch.id`,
      [sid]
    );
    const tot = summary.rows.reduce(
      (a, r) => ({ p: a.p + Number(r.published), ar: a.ar + Number(r.archived), qs: a.qs + Number(r.questions) }),
      { p: 0, ar: 0, qs: 0 }
    );
    console.log(
      `\n${subject.name}: ${summary.rows.length} chapters | ${tot.p} published quizzes | ` +
        `${tot.ar} archived legacy | ${tot.qs} question rows`
    );
  }

  await pool.end();
}

main().catch((err) => {
  console.error("\nSEED FAILED:", err.message);
  process.exit(1);
});