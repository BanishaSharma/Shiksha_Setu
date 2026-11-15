/**
 * Seed the Class 10 Mathematics (NCERT) levelled quizzes into the backend DB.
 *
 *   node seed_class10_maths_quizzes.mjs
 *
 * Source of truth: the verified workbooks in ../quizzes/class10_maths_<slug>_<level>.xlsx
 * (built and read-back-verified by quizzes/class10_maths/build.mjs + verify.mjs).
 *
 * Phase 1 — cleanup (explicitly approved): wipes every existing chapter under
 *   Class 10 Mathematics (the stray "Real Numbers" chapter holding 23 legacy /
 *   duplicate quizzes, incl. the 21 same-titled 20-question level quizzes), and
 *   removes the two stray Class 9 Mathematics chapters "Number Systems" and
 *   "Polynomials" with their legacy quizzes. Chapters cascade to quizzes,
 *   questions and attempts. One transaction — a failure leaves the DB untouched.
 *
 * Phase 2 — seed: 14 NCERT chapters × 3 levels (easy 10q/15min,
 *   medium 10q/15min, hard 10q/20min) = 42 quizzes, 420 questions,
 *   created_by = user 1, status 'published', total_marks = 10,
 *   one transaction per workbook.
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

// NCERT curriculum order × level order (easy, medium, hard).
const CHAPTER_SLUGS = [
  "real_numbers",
  "polynomials",
  "pair_of_linear_equations_in_two_variables",
  "quadratic_equations",
  "arithmetic_progressions",
  "triangles",
  "coordinate_geometry",
  "introduction_to_trigonometry",
  "some_applications_of_trigonometry",
  "circles",
  "areas_related_to_circles",
  "surface_areas_and_volumes",
  "statistics",
  "probability",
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

async function cleanup(math10, math9) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const legacy9 = await client.query(
      `SELECT id, name FROM chapters
       WHERE subject_id = $1 AND name IN ('Number Systems', 'Polynomials')`,
      [math9]
    );
    const before = await client.query(
      `SELECT (SELECT count(*) FROM quizzes WHERE chapter_id IN
                 (SELECT id FROM chapters WHERE subject_id = $1)) AS qz,
              (SELECT count(*) FROM questions WHERE quiz_id IN
                 (SELECT id FROM quizzes WHERE chapter_id IN
                   (SELECT id FROM chapters WHERE subject_id = $1))) AS qs`,
      [math10]
    );

    // Class 10 Mathematics: remove every existing chapter (cascades quizzes,
    // questions, attempts).
    const ch10 = await client.query("DELETE FROM chapters WHERE subject_id = $1", [math10]);
    // The two approved legacy Class 9 chapters (also cascade).
    const ch9 = await client.query(
      `DELETE FROM chapters WHERE subject_id = $1 AND name IN ('Number Systems', 'Polynomials')`,
      [math9]
    );

    console.log(
      `cleanup: removed ${ch10.rowCount} Class 10 Mathematics chapter(s) ` +
        `(${before.rows[0].qz} quizzes, ${before.rows[0].qs} questions)` +
        (legacy9.rows.length
          ? `\n         removed legacy Class 9 chapter(s): ${legacy9.rows.map((r) => r.name).join(", ")} (${ch9.rowCount})`
          : "")
    );

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

async function main() {
  console.log("=== SEEDING CLASS 10 MATHEMATICS (NCERT) LEVELLED QUIZZES ===");

  const math10 = await subjectId("Class 10", "Mathematics");
  const math9 = await subjectId("Class 9", "Mathematics");
  console.log(`subjects: Class 10 Mathematics id ${math10}, Class 9 Mathematics id ${math9}`);

  await cleanup(math10, math9);

  let chaptersCreated = 0, quizzesCreated = 0, questionsInserted = 0, workbooks = 0;

  for (const slug of CHAPTER_SLUGS) {
    for (const level of LEVELS) {
      const name = `class10_maths_${slug}_${level}.xlsx`;
      const file = path.join(WORKBOOK_DIR, name);
      if (!fs.existsSync(file)) throw new Error(`Workbook not found: ${file}`);
      // The ESM xlsx build has no fs binding — hand it a buffer.
      const wb = xlsx.read(fs.readFileSync(file), { type: "buffer" });
      const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
      if (rows.length !== 10) throw new Error(`${name}: expected 10 rows, got ${rows.length}`);
      for (const h of HEADER) if (!(h in rows[0])) throw new Error(`${name}: missing column ${h}`);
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
          [math10, chapterName]
        );
        let chapterId;
        if (existingChapter.rows.length > 0) {
          chapterId = existingChapter.rows[0].id;
        } else {
          const ins = await client.query(
            "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
            [math10, chapterName]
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
              String(row.question_text),
              String(row.option_a),
              String(row.option_b),
              String(row.option_c),
              String(row.option_d),
              String(row.correct_answer),
              Number(row.question_order),
              String(row.explanation || ""),
            ]
          );
          questionsInserted++;
        }

        await client.query("COMMIT");
        console.log(`  ${level.padEnd(7)} "${chapterName}" -> quiz id ${quizId} (10 questions, ${duration} min)`);
      } catch (err) {
        await client.query("ROLLBACK");
        throw new Error(`${name}: ${err.message}`);
      } finally {
        client.release();
      }
    }
  }

  console.log(
    `\nSummary: ${workbooks} workbooks, ${chaptersCreated} chapter(s) created, ` +
      `${quizzesCreated} quiz(zes) created, ${questionsInserted} questions inserted.`
  );
  await pool.end();
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
