/**
 * Seed the Class 9 Science (NCERT "Exploration", 2026-27) levelled quizzes
 * into the backend DB.
 *
 *   node seed_class9_science_quizzes.mjs
 *
 * Source of truth: the verified workbooks in ../quizzes/
 *   class9_science_<slug>_<level>.xlsx   (13 chapters × 3 levels = 39)
 * built and read-back-verified by quizzes/class9_science/build.mjs.
 *
 * Every level is 20 questions / 20 minutes: easy, medium and hard all carry
 * duration_minutes = 20 and total_marks = 20, created_by = user 12 (Manjit
 * Singh, Class 9 teacher), status 'published', one transaction per workbook.
 *
 * Chapters are created in book order (NCERT Exploration Chapter 1 → 13) so
 * the ids follow the textbook. Re-running is safe: an existing quiz with the
 * same title has its questions replaced, and chapter names are reused.
 *
 * The legacy Class 9 Science chapter "Matter in Our Surroundings" (old
 * syllabus) is left untouched — removing existing content is not this
 * script's job.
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
const TEACHER_USER_ID = 12; // Manjit Singh — Class 9 teacher
const EXPECTED_ROWS = 20;

// NCERT Exploration, Chapters 1–13, in book order.
const CHAPTER_SLUGS = [
  "exploring_entering_the_world_of_secondary_science",
  "cell_the_building_block_of_life",
  "tissues_in_action",
  "describing_motion_around_us",
  "exploring_mixtures_and_their_separation",
  "how_forces_affect_motion",
  "work_energy_and_simple_machines",
  "journey_inside_the_atom",
  "atomic_foundation_of_matter",
  "sound_waves_characteristics_and_applications",
  "reproduction_how_life_continues",
  "patterns_in_life_diversity_and_classification",
  "earth_as_a_system_energy_matter_and_life",
];
const LEVELS = ["easy", "medium", "hard"];

const HEADER = [
  "class", "subject", "chapter", "quiz_title", "quiz_description",
  "duration_minutes", "question_order", "question_text",
  "option_a", "option_b", "option_c", "option_d",
  "correct_answer", "explanation",
  "question_text_pa", "option_a_pa", "option_b_pa", "option_c_pa",
  "option_d_pa", "explanation_pa",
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
  console.log("=== SEEDING CLASS 9 SCIENCE (NCERT EXPLORATION) LEVELLED QUIZZES ===");

  const sci9 = await subjectId("Class 9", "Science");
  console.log(`subject: Class 9 Science id ${sci9}\n`);

  let chaptersCreated = 0, quizzesCreated = 0, quizzesUpdated = 0,
      questionsInserted = 0, questionsUpdated = 0, workbooks = 0;

  for (const slug of CHAPTER_SLUGS) {
    for (const level of LEVELS) {
      const name = `class9_science_${slug}_${level}.xlsx`;
      const file = path.join(WORKBOOK_DIR, name);
      if (!fs.existsSync(file)) throw new Error(`Workbook not found: ${file}`);
      // The ESM xlsx build has no fs binding — hand it a buffer.
      const wb = xlsx.read(fs.readFileSync(file), { type: "buffer" });
      const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
      if (rows.length !== EXPECTED_ROWS)
        throw new Error(`${name}: expected ${EXPECTED_ROWS} rows, got ${rows.length}`);
      for (const h of HEADER) if (!(h in rows[0])) throw new Error(`${name}: missing column ${h}`);
      workbooks++;

      const chapterName = String(rows[0].chapter).trim();
      const title = String(rows[0].quiz_title).trim();
      const description = String(rows[0].quiz_description).trim();
      const duration = Number(rows[0].duration_minutes);
      if (duration !== 20) throw new Error(`${name}: duration must be 20, got ${duration}`);

      const client = await pool.connect();
      try {
        await client.query("BEGIN");

        const existingChapter = await client.query(
          "SELECT id FROM chapters WHERE subject_id = $1 AND name = $2",
          [sci9, chapterName]
        );
        let chapterId;
        if (existingChapter.rows.length > 0) {
          chapterId = existingChapter.rows[0].id;
        } else {
          const ins = await client.query(
            "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
            [sci9, chapterName]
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

        // Prefer updating the existing rows in place (keeps question ids, so
        // any attempts that reference them stay valid). Only rebuild the set
        // when the stored row count no longer matches the workbook.
        const existingQs = await client.query(
          "SELECT id, question_order FROM questions WHERE quiz_id = $1",
          [quizId]
        );
        const idByOrder = new Map(
          existingQs.rows.map((r) => [Number(r.question_order), r.id])
        );
        const updateInPlace = idByOrder.size === rows.length;
        if (!updateInPlace && existingQs.rows.length > 0)
          await client.query("DELETE FROM questions WHERE quiz_id = $1", [quizId]);

        for (const row of rows) {
          const values = [
            String(row.question_text).trim(),
            String(row.option_a).trim(),
            String(row.option_b).trim(),
            String(row.option_c).trim(),
            String(row.option_d).trim(),
            String(row.correct_answer).trim(),
            Number(row.question_order),
            String(row.explanation ?? "").trim() || null,
            String(row.question_text_pa).trim(),
            String(row.option_a_pa).trim(),
            String(row.option_b_pa).trim(),
            String(row.option_c_pa).trim(),
            String(row.option_d_pa).trim(),
            String(row.explanation_pa ?? "").trim() || null,
          ];
          const existingId = idByOrder.get(Number(row.question_order));
          if (updateInPlace && existingId) {
            await client.query(
              `UPDATE questions SET
                 question_text = $1, option_a = $2, option_b = $3, option_c = $4,
                 option_d = $5, correct_answer = $6, question_order = $7,
                 explanation = $8, question_text_pa = $9, option_a_pa = $10,
                 option_b_pa = $11, option_c_pa = $12, option_d_pa = $13,
                 explanation_pa = $14
               WHERE id = $15`,
              [...values, existingId]
            );
            questionsUpdated++;
          } else {
            await client.query(
              `INSERT INTO questions (
                 question_text, option_a, option_b, option_c, option_d,
                 correct_answer, question_order, explanation, question_text_pa,
                 option_a_pa, option_b_pa, option_c_pa, option_d_pa,
                 explanation_pa, quiz_id
               ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12,
                         $13, $14, $15)`,
              [...values, quizId]
            );
            questionsInserted++;
          }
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
      `${questionsInserted} questions inserted, ${questionsUpdated} updated.`
  );

  const summary = await pool.query(`
    SELECT ch.name AS chapter,
           count(DISTINCT q.id) AS quizzes,
           count(qu.id) AS questions,
           min(q.duration_minutes) AS min_dur,
           max(q.duration_minutes) AS max_dur,
           min(q.total_marks) AS min_marks,
           max(q.total_marks) AS max_marks,
           bool_and(q.status = 'published') AS all_published
    FROM chapters ch
    JOIN quizzes q ON q.chapter_id = ch.id
    LEFT JOIN questions qu ON qu.quiz_id = q.id
    WHERE ch.subject_id = $1 AND q.title LIKE 'Class 9 Science:%Level)%'
    GROUP BY ch.id, ch.name
    ORDER BY ch.id
  `, [sci9]);
  console.table(summary.rows);

  const totals = await pool.query(`
    SELECT count(DISTINCT q.id) AS quizzes, count(qu.id) AS questions
    FROM quizzes q
    LEFT JOIN questions qu ON qu.quiz_id = q.id
    WHERE q.title LIKE 'Class 9 Science:%Level)%'
  `);
  console.log(`\nTotal levelled Class 9 Science quizzes: ${totals.rows[0].quizzes}, ` +
    `questions: ${totals.rows[0].questions}`);

  await pool.end();
}

main().catch(async (err) => {
  console.error(err);
  try { await pool.end(); } catch {}
  process.exit(1);
});
