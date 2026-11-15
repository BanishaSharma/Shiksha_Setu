/**
 * Seed the Class 8 Science (NCERT Curiosity, Textbook of Science for Grade 8,
 * Reprint 2026-27) quizzes into the backend DB.
 *
 *   node seed_class8_science_quizzes.mjs
 *
 * Source of truth: the workbooks in quizzes/class8_science_<slug>.xlsx
 * (built and validated by quizzes/class8_science/build.mjs).
 *
 * 13 chapters × 1 quiz, 20 questions / 20 minutes / 20 marks each
 * = 13 quizzes, 260 questions, created_by = user 11 (Harpreet Kaur, Class 8
 * teacher), status 'published', one transaction per workbook.
 *
 * The chapter's discipline (Physics / Chemistry / Biology / Earth Science /
 * General Science) is carried in the quiz description.
 * The Punjabi columns (question_text_pa, option_*_pa, explanation_pa) come from
 * the pa_*.mjs overlays and are updated in place, so quiz and question ids —
 * and every existing attempt — survive a re-seed.
 *
 * Chapters are created in book order so the ids follow the textbook.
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

// Curiosity chapter order 1-13.
const CHAPTER_SLUGS = [
  "exploring_the_investigative_world_of_science",
  "the_invisible_living_world_beyond_our_naked_eye",
  "health_the_ultimate_treasure",
  "electricity_magnetic_and_heating_effects",
  "exploring_forces",
  "pressure_winds_storms_and_cyclones",
  "particulate_nature_of_matter",
  "nature_of_matter_elements_compounds_and_mixtures",
  "the_amazing_world_of_solutes_solvents_and_solutions",
  "light_mirrors_and_lenses",
  "keeping_time_with_the_skies",
  "how_nature_works_in_harmony",
  "our_home_earth_a_unique_life_sustaining_planet",
];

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
  console.log("=== SEEDING CLASS 8 SCIENCE (CURIOSITY) QUIZZES ===");

  const science8 = await subjectId("Class 8", "Science");
  console.log(`subject: Class 8 Science id ${science8}\n`);

  let chaptersCreated = 0, quizzesCreated = 0, quizzesUpdated = 0,
      questionsInserted = 0, questionsUpdated = 0, workbooks = 0;

  const LEVELS = ["easy", "medium", "hard"];
  const targets = CHAPTER_SLUGS.flatMap((slug) =>
    LEVELS.map((level) => `class8_science_${slug}_${level}.xlsx`)
  );

  for (const name of targets) {
    const file = path.join(WORKBOOK_DIR, name);
    if (!fs.existsSync(file)) throw new Error(`Workbook not found: ${file}`);
    const wb = xlsx.read(fs.readFileSync(file), { type: "buffer" });
    const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
    if (rows.length !== 20) throw new Error(`${name}: expected 20 rows, got ${rows.length}`);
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
        [science8, chapterName]
      );
      let chapterId;
      if (existingChapter.rows.length > 0) {
        chapterId = existingChapter.rows[0].id;
      } else {
        const ins = await client.query(
          "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
          [science8, chapterName]
        );
        chapterId = ins.rows[0].id;
        chaptersCreated++;
      }

      const existingQuiz = await client.query(
        "SELECT id FROM quizzes WHERE chapter_id = $1 AND title = $2",
        [chapterId, title]
      );
      let quizId;
      let keepQuestions = false;
      if (existingQuiz.rows.length > 0) {
        quizId = existingQuiz.rows[0].id;
        const count = await client.query(
          "SELECT count(*)::int AS n FROM questions WHERE quiz_id = $1",
          [quizId]
        );
        keepQuestions = count.rows[0].n === rows.length;
        if (!keepQuestions)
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
        const vals = [
          String(row.question_text).trim(),
          String(row.option_a).trim(),
          String(row.option_b).trim(),
          String(row.option_c).trim(),
          String(row.option_d).trim(),
          String(row.correct_answer).trim(),
          Number(row.question_order),
          String(row.explanation ?? "").trim() || null,
          String(row.question_text_pa ?? "").trim() || null,
          String(row.option_a_pa ?? "").trim() || null,
          String(row.option_b_pa ?? "").trim() || null,
          String(row.option_c_pa ?? "").trim() || null,
          String(row.option_d_pa ?? "").trim() || null,
          String(row.explanation_pa ?? "").trim() || null,
        ];
        if (keepQuestions) {
          const upd = await client.query(
            `UPDATE questions SET
               question_text = $1, option_a = $2, option_b = $3, option_c = $4,
               option_d = $5, correct_answer = $6, question_order = $7, explanation = $8,
               question_text_pa = $9, option_a_pa = $10, option_b_pa = $11,
               option_c_pa = $12, option_d_pa = $13, explanation_pa = $14
             WHERE quiz_id = $15 AND question_order = $7`,
            [...vals, quizId]
          );
          if (upd.rowCount !== 1)
            throw new Error(`quiz ${quizId} Q${row.question_order}: updated ${upd.rowCount} rows`);
          questionsUpdated++;
        } else {
          await client.query(
            `INSERT INTO questions (
               question_text, option_a, option_b, option_c, option_d,
               correct_answer, question_order, explanation,
               question_text_pa, option_a_pa, option_b_pa, option_c_pa,
               option_d_pa, explanation_pa, quiz_id
             ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`,
            [...vals, quizId]
          );
          questionsInserted++;
        }
      }

      await client.query("COMMIT");
      console.log(`  ✓ ${chapterName} — quiz ${quizId}: "${title}"`);
    } catch (err) {
      await client.query("ROLLBACK");
      console.error(`  ✗ ${chapterName}: ${err.message}`);
      throw err;
    } finally {
      client.release();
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
           count(qu.question_text_pa) AS pa,
           min(q.duration_minutes) AS min_dur,
           max(q.duration_minutes) AS max_dur
    FROM chapters ch
    LEFT JOIN quizzes q ON q.chapter_id = ch.id
    LEFT JOIN questions qu ON qu.quiz_id = q.id
    WHERE ch.subject_id = $1
    GROUP BY ch.id, ch.name
    ORDER BY ch.id`, [science8]);
  console.log("\nDB state (chapter | quizzes | questions | with Punjabi | durations):");
  for (const r of summary.rows)
    console.log(`  ${r.chapter} | ${r.quizzes} | ${r.questions} | ${r.pa} | ${r.min_dur}-${r.max_dur} min`);
  const total = summary.rows.reduce(
    (acc, r) => ({ qz: acc.qz + Number(r.quizzes), qs: acc.qs + Number(r.questions), pa: acc.pa + Number(r.pa) }),
    { qz: 0, qs: 0, pa: 0 }
  );
  console.log(`  TOTAL: ${summary.rows.length} chapters, ${total.qz} quizzes, ${total.qs} questions, ${total.pa} translated`);

  await pool.end();
}

main().catch(async (err) => {
  console.error(err);
  await pool.end();
  process.exit(1);
});
