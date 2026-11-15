/**
 * Seed the 13 Class 10 Science (NCERT) chapter quizzes into the backend DB.
 *
 *   node seed_class10_science_quizzes.mjs
 *
 * Source of truth: the verified workbooks in ../quizzes/class10_science_*.xlsx
 * (built and read-back-verified by quizzes/class10_science/build.mjs + verify.mjs).
 *
 * - Creates the missing chapters under the Class 10 Science subject.
 * - One quiz per chapter, created_by = user 1 (Gurpreet Singh, Class 10 teacher),
 *   status 'published', total_marks = 20 — matching seed_verified_curriculum_quizzes.mjs.
 * - For "Light - Reflection and Refraction" the two pre-existing quizzes
 *   (a 4-question one with our exact title, and a 5-question "Light Practice")
 *   are replaced: the matching one is refreshed in place, the extra one is removed,
 *   per the owner's instruction.
 * - Everything runs inside one transaction per chapter, so a failure leaves no
 *   half-seeded chapter behind.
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

// NCERT Science (Reprint 2026-27) chapter order.
const WORKBOOK_SLUGS = [
  "chemical_reactions_and_equations",
  "acids_bases_and_salts",
  "metals_and_non_metals",
  "carbon_and_its_compounds",
  "life_processes",
  "control_and_coordination",
  "how_do_organisms_reproduce",
  "heredity",
  "light_reflection_and_refraction",
  "the_human_eye_and_the_colourful_world",
  "electricity",
  "magnetic_effects_of_electric_current",
  "our_environment",
];

// Chapters where stale pre-existing quizzes should be removed (owner-approved).
const REPLACE_ALL_QUIZZES_FOR = new Set(["Light - Reflection and Refraction"]);

const HEADER = [
  "class", "subject", "chapter", "quiz_title", "quiz_description",
  "duration_minutes", "question_order", "question_text",
  "option_a", "option_b", "option_c", "option_d",
  "correct_answer", "explanation",
];

async function main() {
  console.log("=== SEEDING CLASS 10 SCIENCE (NCERT) QUIZZES ===");

  const classRow = await pool.query("SELECT id FROM classes WHERE name = $1", ["Class 10"]);
  if (classRow.rows.length !== 1) throw new Error("Class 10 not found in classes table");
  const subjectRow = await pool.query(
    "SELECT id FROM subjects WHERE class_id = $1 AND name = $2",
    [classRow.rows[0].id, "Science"]
  );
  if (subjectRow.rows.length !== 1) throw new Error("Class 10 Science subject not found");
  const subjectId = subjectRow.rows[0].id;
  console.log(`Subject: Class 10 Science (id ${subjectId}), teacher user id ${TEACHER_USER_ID}`);

  let chaptersCreated = 0, quizzesCreated = 0, quizzesReplaced = 0,
      quizzesDeleted = 0, questionsInserted = 0;

  for (const slug of WORKBOOK_SLUGS) {
    const file = path.join(WORKBOOK_DIR, `class10_science_${slug}.xlsx`);
    if (!fs.existsSync(file)) throw new Error(`Workbook not found: ${file}`);
    // The ESM xlsx build has no fs binding — hand it a buffer.
    const wb = xlsx.read(fs.readFileSync(file), { type: "buffer" });
    const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
    if (rows.length !== 20) throw new Error(`${slug}: expected 20 rows, got ${rows.length}`);
    for (const h of HEADER) if (!(h in rows[0])) throw new Error(`${slug}: missing column ${h}`);

    const chapterName = String(rows[0].chapter).trim();
    const title = String(rows[0].quiz_title).trim();
    const description = String(rows[0].quiz_description).trim();
    const duration = Number(rows[0].duration_minutes) || 20;

    const client = await pool.connect();
    try {
      await client.query("BEGIN");

      // 1. Chapter — create it if this NCERT chapter is not in the catalogue yet.
      let chapterId;
      const existingChapter = await client.query(
        "SELECT id FROM chapters WHERE subject_id = $1 AND name = $2",
        [subjectId, chapterName]
      );
      if (existingChapter.rows.length > 0) {
        chapterId = existingChapter.rows[0].id;
      } else {
        const inserted = await client.query(
          "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
          [subjectId, chapterName]
        );
        chapterId = inserted.rows[0].id;
        chaptersCreated++;
      }

      // 2. Remove any stale quizzes on this chapter that are not ours (approved).
      if (REPLACE_ALL_QUIZZES_FOR.has(chapterName)) {
        const stale = await client.query(
          "SELECT id, title FROM quizzes WHERE chapter_id = $1 AND title <> $2",
          [chapterId, title]
        );
        for (const q of stale.rows) {
          await client.query("DELETE FROM questions WHERE quiz_id = $1", [q.id]);
          await client.query("DELETE FROM quizzes WHERE id = $1", [q.id]);
          quizzesDeleted++;
          console.log(`  removed stale quiz id ${q.id}: "${q.title}"`);
        }
      }

      // 3. Quiz — reuse on title match (replace its questions), else create.
      let quizId;
      const existingQuiz = await client.query(
        "SELECT id FROM quizzes WHERE chapter_id = $1 AND title = $2",
        [chapterId, title]
      );
      if (existingQuiz.rows.length > 0) {
        quizId = existingQuiz.rows[0].id;
        const removed = await client.query("DELETE FROM questions WHERE quiz_id = $1", [quizId]);
        await client.query(
          `UPDATE quizzes SET description = $2, duration_minutes = $3, total_marks = $4,
             created_by = COALESCE(created_by, $5), status = 'published', updated_at = NOW()
           WHERE id = $1`,
          [quizId, description, duration, rows.length, TEACHER_USER_ID]
        );
        quizzesReplaced++;
        console.log(
          `  refreshed quiz id ${quizId} (${removed.rowCount} old question(s) removed): ${title}`
        );
      } else {
        const inserted = await client.query(
          `INSERT INTO quizzes (chapter_id, title, description, duration_minutes, total_marks, created_by, status)
           VALUES ($1, $2, $3, $4, $5, $6, 'published') RETURNING id`,
          [chapterId, title, description, duration, rows.length, TEACHER_USER_ID]
        );
        quizId = inserted.rows[0].id;
        quizzesCreated++;
      }

      // 4. Questions — straight from the verified workbook rows.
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
      console.log(`chapter "${chapterName}" -> quiz id ${quizId} (20 questions)`);
    } catch (err) {
      await client.query("ROLLBACK");
      throw new Error(`${slug}: ${err.message}`);
    } finally {
      client.release();
    }
  }

  console.log(
    `\nSummary: ${chaptersCreated} chapter(s) created, ${quizzesCreated} quiz(s) created, ` +
      `${quizzesReplaced} quiz(s) refreshed, ${quizzesDeleted} stale quiz(s) removed, ` +
      `${questionsInserted} questions inserted.`
  );
  await pool.end();
}

main().catch((err) => {
  console.error("Seeding failed:", err);
  process.exit(1);
});
