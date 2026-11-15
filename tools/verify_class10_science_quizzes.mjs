/**
 * Verify the seeded Class 10 Science quizzes: every DB question must match the
 * corresponding verified workbook row exactly (text, options, answer letter,
 * explanation, order), every chapter/quiz must exist with 20 questions, and
 * each quiz's answer key must be balanced 5/5/5/5.
 *
 *   node verify_class10_science_quizzes.mjs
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

const problems = [];
const fail = (msg) => problems.push(msg);

async function main() {
  const subject = await pool.query(
    `SELECT s.id FROM subjects s JOIN classes c ON c.id = s.class_id
     WHERE c.name = 'Class 10' AND s.name = 'Science'`
  );
  if (subject.rows.length !== 1) throw new Error("Class 10 Science subject missing");
  const subjectId = subject.rows[0].id;

  const files = fs
    .readdirSync(WORKBOOK_DIR)
    .filter((f) => /^class10_science_.*\.xlsx$/.test(f))
    .sort();
  if (files.length !== 13) fail(`expected 13 workbooks, found ${files.length}`);

  let checkedRows = 0;
  let chaptersSeen = 0;

  for (const file of files) {
    const wb = xlsx.read(fs.readFileSync(path.join(WORKBOOK_DIR, file)), { type: "buffer" });
    const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
    const chapterName = String(rows[0].chapter).trim();
    const title = String(rows[0].quiz_title).trim();

    const ch = await pool.query(
      "SELECT id FROM chapters WHERE subject_id = $1 AND name = $2",
      [subjectId, chapterName]
    );
    if (ch.rows.length === 0) { fail(`${file}: chapter "${chapterName}" not in DB`); continue; }
    if (ch.rows.length > 1) fail(`${file}: duplicate chapters named "${chapterName}"`);
    chaptersSeen++;

    const qz = await pool.query(
      `SELECT id, title, description, duration_minutes, total_marks, status, created_by
       FROM quizzes WHERE chapter_id = $1 AND title = $2`,
      [ch.rows[0].id, title]
    );
    if (qz.rows.length === 0) { fail(`${file}: quiz "${title}" not in DB`); continue; }
    if (qz.rows.length > 1) fail(`${file}: duplicate quizzes titled "${title}"`);
    const quiz = qz.rows[0];
    if (quiz.status !== "published") fail(`${title}: status is ${quiz.status}`);
    if (Number(quiz.total_marks) !== 20) fail(`${title}: total_marks is ${quiz.total_marks}`);
    if (Number(quiz.duration_minutes) !== Number(rows[0].duration_minutes))
      fail(`${title}: duration mismatch`);
    if (quiz.description !== String(rows[0].quiz_description))
      fail(`${title}: description mismatch`);

    const dbQ = await pool.query(
      `SELECT question_text, option_a, option_b, option_c, option_d,
              correct_answer, question_order, explanation
       FROM questions WHERE quiz_id = $1 ORDER BY question_order`,
      [quiz.id]
    );
    if (dbQ.rows.length !== 20) fail(`${title}: ${dbQ.rows.length} questions in DB, expected 20`);

    const tally = { A: 0, B: 0, C: 0, D: 0 };
    rows.forEach((src, i) => {
      const at = `${title} #${i + 1}`;
      const got = dbQ.rows[i];
      if (!got) return;
      if (got.question_text !== String(src.question_text)) fail(`${at}: question text differs`);
      if (got.option_a !== String(src.option_a) || got.option_b !== String(src.option_b) ||
          got.option_c !== String(src.option_c) || got.option_d !== String(src.option_d))
        fail(`${at}: options differ`);
      if (got.correct_answer !== String(src.correct_answer))
        fail(`${at}: correct_answer ${got.correct_answer} != ${src.correct_answer}`);
      else tally[got.correct_answer]++;
      if (Number(got.question_order) !== Number(src.question_order))
        fail(`${at}: question_order differs`);
      if (String(got.explanation ?? "") !== String(src.explanation || ""))
        fail(`${at}: explanation differs`);
      checkedRows++;
    });

    const vals = Object.values(tally);
    if (Math.max(...vals) - Math.min(...vals) !== 0)
      fail(`${title}: answer key not balanced: ${JSON.stringify(tally)}`);
  }

  // Sanity: no stale quizzes left on the replaced chapter, and totals look right.
  const lightCh = await pool.query(
    "SELECT id FROM chapters WHERE subject_id = $1 AND name = $2",
    [subjectId, "Light - Reflection and Refraction"]
  );
  if (lightCh.rows.length === 1) {
    const others = await pool.query(
      "SELECT id, title FROM quizzes WHERE chapter_id = $1",
      [lightCh.rows[0].id]
    );
    if (others.rows.length !== 1)
      fail(`Light chapter has ${others.rows.length} quizzes, expected exactly 1`);
  }

  const totals = await pool.query(
    `SELECT (SELECT count(*) FROM chapters) AS chapters,
            (SELECT count(*) FROM quizzes) AS quizzes,
            (SELECT count(*) FROM questions) AS questions`
  );
  console.log(`DB totals: ${totals.rows[0].chapters} chapters, ` +
    `${totals.rows[0].quizzes} quizzes, ${totals.rows[0].questions} questions`);
  const sciChapters = await pool.query(
    "SELECT count(*) FROM chapters WHERE subject_id = $1", [subjectId]
  );
  console.log(`Class 10 Science chapters: ${sciChapters.rows[0].count}`);
  const sciQuizzes = await pool.query(
    `SELECT count(*) FROM quizzes q JOIN chapters ch ON ch.id = q.chapter_id
     WHERE ch.subject_id = $1 AND q.title LIKE 'Class 10 Science:%'`, [subjectId]
  );
  console.log(`Class 10 Science quizzes titled "Class 10 Science: …": ${sciQuizzes.rows[0].count}`);

  if (chaptersSeen !== 13) fail(`only ${chaptersSeen}/13 chapters matched in DB`);

  if (problems.length) {
    console.error(`\nVERIFY FAILED (${problems.length}):\n- ${problems.join("\n- ")}\n`);
    process.exit(1);
  }
  console.log(`\nOK: ${chaptersSeen} chapters, 13 quizzes, ${checkedRows} question rows match the workbooks.`);
  await pool.end();
}

main().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
