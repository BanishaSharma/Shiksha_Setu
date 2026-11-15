/**
 * Verify the seeded Class 10 Mathematics levelled quizzes: every DB question
 * must match the corresponding workbook row exactly (text, options, answer
 * letter, explanation, order), every chapter must hold exactly 3 quizzes
 * (easy/medium/hard, 10 questions each, 15/15/20 minutes), the legacy rows
 * must be gone, and each answer key must be near-balanced.
 *
 *   node verify_class10_maths_quizzes.mjs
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
     WHERE c.name = 'Class 10' AND s.name = 'Mathematics'`
  );
  if (subject.rows.length !== 1) throw new Error("Class 10 Mathematics subject missing");
  const subjectId = subject.rows[0].id;

  const files = fs
    .readdirSync(WORKBOOK_DIR)
    .filter((f) => /^class10_maths_.*\.xlsx$/.test(f))
    .sort();
  if (files.length !== 42) fail(`expected 42 workbooks, found ${files.length}`);

  let checkedRows = 0;
  let chaptersSeen = 0;
  const quizzesPerChapter = new Map();

  for (const file of files) {
    const wb = xlsx.read(fs.readFileSync(path.join(WORKBOOK_DIR, file)), { type: "buffer" });
    const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
    const chapterName = String(rows[0].chapter).trim();
    const title = String(rows[0].quiz_title).trim();
    const at = `${file}`;

    const ch = await pool.query(
      "SELECT id FROM chapters WHERE subject_id = $1 AND name = $2",
      [subjectId, chapterName]
    );
    if (ch.rows.length === 0) { fail(`${at}: chapter "${chapterName}" not in DB`); continue; }
    if (ch.rows.length > 1) fail(`${at}: duplicate chapters named "${chapterName}"`);
    chaptersSeen++;
    quizzesPerChapter.set(ch.rows[0].id, (quizzesPerChapter.get(ch.rows[0].id) ?? 0) + 1);

    const qz = await pool.query(
      `SELECT id, description, duration_minutes, total_marks, status, created_by
       FROM quizzes WHERE chapter_id = $1 AND title = $2`,
      [ch.rows[0].id, title]
    );
    if (qz.rows.length === 0) { fail(`${at}: quiz "${title}" not in DB`); continue; }
    if (qz.rows.length > 1) fail(`${at}: duplicate quizzes titled "${title}"`);
    const quiz = qz.rows[0];
    if (quiz.status !== "published") fail(`${title}: status is ${quiz.status}`);
    if (Number(quiz.total_marks) !== 10) fail(`${title}: total_marks is ${quiz.total_marks}, expected 10`);
    if (Number(quiz.duration_minutes) !== Number(rows[0].duration_minutes))
      fail(`${title}: duration ${quiz.duration_minutes} != workbook ${rows[0].duration_minutes}`);
    if (quiz.description !== String(rows[0].quiz_description))
      fail(`${title}: description mismatch`);

    const expectedMinutes = /\(Easy Level\)|\(Medium Level\)/.test(title) ? 15 : 20;
    if (Number(quiz.duration_minutes) !== expectedMinutes)
      fail(`${title}: level requires ${expectedMinutes} minutes, got ${quiz.duration_minutes}`);

    const dbQ = await pool.query(
      `SELECT question_text, option_a, option_b, option_c, option_d,
              correct_answer, question_order, explanation
       FROM questions WHERE quiz_id = $1 ORDER BY question_order`,
      [quiz.id]
    );
    if (dbQ.rows.length !== 10) fail(`${title}: ${dbQ.rows.length} questions in DB, expected 10`);

    const tally = { A: 0, B: 0, C: 0, D: 0 };
    rows.forEach((src, i) => {
      const got = dbQ.rows[i];
      const where = `${title} #${i + 1}`;
      if (!got) return;
      if (got.question_text !== String(src.question_text)) fail(`${where}: question text differs`);
      if (got.option_a !== String(src.option_a) || got.option_b !== String(src.option_b) ||
          got.option_c !== String(src.option_c) || got.option_d !== String(src.option_d))
        fail(`${where}: options differ`);
      if (got.correct_answer !== String(src.correct_answer))
        fail(`${where}: correct_answer ${got.correct_answer} != ${src.correct_answer}`);
      else tally[got.correct_answer]++;
      if (Number(got.question_order) !== Number(src.question_order))
        fail(`${where}: question_order differs`);
      if (String(got.explanation ?? "") !== String(src.explanation || ""))
        fail(`${where}: explanation differs`);
      checkedRows++;
    });

    const vals = Object.values(tally);
    if (Math.max(...vals) - Math.min(...vals) > 1)
      fail(`${title}: answer key too lopsided: ${JSON.stringify(tally)}`);
  }

  for (const [id, n] of quizzesPerChapter)
    if (n !== 3) fail(`chapter id ${id} has ${n} seeded quizzes, expected 3 (easy/medium/hard)`);

  // Structure: exactly 14 chapters / 42 quizzes / 420 questions under this subject.
  const struct = await pool.query(
    `SELECT (SELECT count(*) FROM chapters WHERE subject_id = $1) AS chapters,
            (SELECT count(*) FROM quizzes q JOIN chapters ch ON ch.id = q.chapter_id
              WHERE ch.subject_id = $1) AS quizzes,
            (SELECT count(*) FROM questions z JOIN quizzes q ON q.id = z.quiz_id
              JOIN chapters ch ON ch.id = q.chapter_id WHERE ch.subject_id = $1) AS questions`,
    [subjectId]
  );
  const s = struct.rows[0];
  console.log(`Class 10 Mathematics: ${s.chapters} chapters, ${s.quizzes} quizzes, ${s.questions} questions`);
  if (Number(s.chapters) !== 14) fail(`expected 14 chapters, found ${s.chapters}`);
  if (Number(s.quizzes) !== 42) fail(`expected 42 quizzes, found ${s.quizzes}`);
  if (Number(s.questions) !== 420) fail(`expected 420 questions, found ${s.questions}`);

  // Legacy cleanup checks.
  const legacy10 = await pool.query(
    `SELECT q.title FROM quizzes q JOIN chapters ch ON ch.id = q.chapter_id
      WHERE ch.subject_id = $1 AND (q.total_marks <> 10 OR q.duration_minutes NOT IN (15, 20))`,
    [subjectId]
  );
  if (legacy10.rows.length)
    fail(`legacy/off-spec Class 10 quizzes remain: ${legacy10.rows.map((r) => r.title).join("; ")}`);

  const subject9 = await pool.query(
    `SELECT s.id FROM subjects s JOIN classes c ON c.id = s.class_id
     WHERE c.name = 'Class 9' AND s.name = 'Mathematics'`
  );
  if (subject9.rows.length === 1) {
    const legacy9 = await pool.query(
      `SELECT name FROM chapters WHERE subject_id = $1 AND name IN ('Number Systems', 'Polynomials')`,
      [subject9.rows[0].id]
    );
    if (legacy9.rows.length)
      fail(`legacy Class 9 chapters still present: ${legacy9.rows.map((r) => r.name).join(", ")}`);
  }

  const totals = await pool.query(
    `SELECT (SELECT count(*) FROM chapters) AS chapters,
            (SELECT count(*) FROM quizzes) AS quizzes,
            (SELECT count(*) FROM questions) AS questions`
  );
  console.log(
    `DB totals: ${totals.rows[0].chapters} chapters, ` +
      `${totals.rows[0].quizzes} quizzes, ${totals.rows[0].questions} questions`
  );

  if (problems.length) {
    console.error(`\nVERIFY FAILED (${problems.length}):\n- ${problems.join("\n- ")}\n`);
    process.exit(1);
  }
  console.log(
    `\nOK: ${chaptersSeen} chapters matched, 42 quizzes (14 × easy/medium/hard), ` +
      `${checkedRows} question rows match the workbooks.`
  );
  await pool.end();
}

main().catch((err) => {
  console.error("Verification failed:", err);
  process.exit(1);
});
