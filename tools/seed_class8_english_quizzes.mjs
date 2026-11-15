/**
 * Seed the Class 8 English (NCERT Poorvi, Reprint 2026-27) levelled quizzes
 * into the backend DB.
 *
 *   node seed_class8_english_quizzes.mjs
 *
 * Source of truth: the workbooks in quizzes/class8_english_<slug>_<level>.xlsx
 * (built and validated by quizzes/class8_english/build.mjs).
 *
 * 15 chapters × 3 levels (easy, medium, hard — 20 questions / 20 minutes each)
 * = 45 quizzes, 900 questions, created_by = user 11 (Harpreet Kaur, Class 8
 * teacher), status 'published', total_marks = 20, one transaction per workbook.
 *
 * Chapters are created in book order (Poorvi units 1–5, three chapters each) so
 * the ids follow the textbook. The legacy Honeydew chapter "The Best Christmas
 * Present in the World" is left untouched.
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
const WORKBOOK_DIR = path.resolve(HERE, "quizzes");
const TEACHER_USER_ID = 11; // Harpreet Kaur — Class 8 teacher

// Poorvi, chapters 1–15 in book order.
const CHAPTERS = [
  "The Wit that Won Hearts",
  "A Concrete Example",
  "Wisdom Paves the Way",
  "A Tale of Valour: Major Somnath Sharma and the Battle of Badgam",
  "Somebody's Mother",
  "Verghese Kurien: I Too Had a Dream",
  "The Case of the Fifth Word",
  "The Magic Brush of Dreams",
  "Spectacular Wonders",
  "The Cherry Tree",
  "Harvest Hymn",
  "Waiting for the Rain",
  "Feathered Friend",
  "Magnifying Glass",
  "Bibha Chowdhuri: The Beam of Light that Lit the Path for Women in Indian Science",
];
const LEVELS = ["easy", "medium", "hard"];

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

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

async function main() {
  console.log("=== SEEDING CLASS 8 ENGLISH (NCERT POORVI) LEVELLED QUIZZES ===");

  const eng8 = await subjectId("Class 8", "English");
  console.log(`subject: Class 8 English id ${eng8}\n`);

  let chaptersCreated = 0, quizzesCreated = 0, quizzesUpdated = 0,
      questionsInserted = 0, workbooks = 0;

  for (const chapterName of CHAPTERS) {
    for (const level of LEVELS) {
      const name = `class8_english_${slugify(chapterName)}_${level}.xlsx`;
      const file = path.join(WORKBOOK_DIR, name);
      if (!fs.existsSync(file)) throw new Error(`Workbook not found: ${file}`);
      // The ESM xlsx build has no fs binding — hand it a buffer.
      const wb = xlsx.read(fs.readFileSync(file), { type: "buffer" });
      const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
      if (rows.length !== 20) throw new Error(`${name}: expected 20 rows, got ${rows.length}`);
      for (const h of HEADER) if (!(h in rows[0])) throw new Error(`${name}: missing column ${h}`);
      workbooks++;

      const title = String(rows[0].quiz_title).trim();
      const description = String(rows[0].quiz_description).trim();
      const duration = Number(rows[0].duration_minutes);
      if (duration !== 20) throw new Error(`${name}: expected 20 minutes, got ${duration}`);
      if (String(rows[0].chapter).trim() !== chapterName)
        throw new Error(`${name}: chapter mismatch "${rows[0].chapter}"`);

      const client = await pool.connect();
      try {
        await client.query("BEGIN");

        const existingChapter = await client.query(
          "SELECT id FROM chapters WHERE subject_id = $1 AND name = $2",
          [eng8, chapterName]
        );
        let chapterId;
        if (existingChapter.rows.length > 0) {
          chapterId = existingChapter.rows[0].id;
        } else {
          const ins = await client.query(
            "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
            [eng8, chapterName]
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
          quizzesUpdated++;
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
        console.log(`  ✓ ${chapterName} [${level}] — quiz ${quizId}: "${title}"`);
      } catch (err) {
        await client.query("ROLLBACK");
        console.error(`  ✗ ${chapterName} [${level}]: ${err.message}`);
        throw err;
      } finally {
        client.release();
      }
    }
  }

  console.log(
    `\nDone: ${workbooks} workbooks, ${chaptersCreated} chapters created, ` +
      `${quizzesCreated} quizzes created, ${quizzesUpdated} updated, ` +
      `${questionsInserted} questions inserted.`
  );

  const summary = await pool.query(`
    SELECT ch.name AS chapter,
           count(DISTINCT q.id) AS quizzes,
           count(qu.id) AS questions,
           min(q.duration_minutes) AS min_dur,
           max(q.duration_minutes) AS max_dur,
           count(qu.id) FILTER (WHERE qu.explanation IS NULL) AS missing_why
    FROM chapters ch
    LEFT JOIN quizzes q ON q.chapter_id = ch.id
    LEFT JOIN questions qu ON qu.quiz_id = q.id
    WHERE ch.subject_id = $1
    GROUP BY ch.id, ch.name
    ORDER BY ch.id`, [eng8]);
  console.log("\nDB state (chapter | quizzes | questions | durations | missing explanations):");
  for (const r of summary.rows)
    console.log(`  ${r.chapter} | ${r.quizzes} | ${r.questions} | ${r.min_dur}-${r.max_dur} min | ${r.missing_why}`);
  const total = summary.rows.reduce(
    (acc, r) => ({ qz: acc.qz + Number(r.quizzes), qs: acc.qs + Number(r.questions) }),
    { qz: 0, qs: 0 }
  );
  console.log(`  TOTAL: ${summary.rows.length} chapters, ${total.qz} quizzes, ${total.qs} questions`);

  await pool.end();
}

main().catch((err) => {
  console.error("\nSEED FAILED:", err.message);
  process.exit(1);
});
