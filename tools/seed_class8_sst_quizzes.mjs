/**
 * Seed the Class 8 Social Science (NCERT Exploring Society: India and Beyond,
 * Parts I & II, 2026-27) levelled quizzes into the backend DB.
 *
 *   node seed_class8_sst_quizzes.mjs
 *
 * Source of truth: the workbooks in quizzes/class8_sst_<slug>_<level>.xlsx
 * (built and validated by quizzes/class8_sst/build.mjs).
 *
 * 15 chapters (Part I ch 1-7, Part II ch 8-15) × 3 levels (easy / medium / hard),
 * 20 questions and 20 minutes each = 45 quizzes, 900 questions,
 * created_by = user 11 (Harpreet Kaur, Class 8 teacher), status 'published',
 * total_marks = 20, one transaction per workbook.
 *
 * The chapter's discipline (History / Geography / Civics / Economics / Culture)
 * is carried in the quiz description: Class 8 has one integrated Social Science
 * textbook, not separate History, Geography, Civics and Economics books.
 * The Punjabi columns (question_text_pa, option_*_pa, explanation_pa) come from
 * the pa_*.mjs overlays in quizzes/class8_sst and are updated in place, so quiz
 * and question ids — and every existing attempt — survive a re-seed.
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

// Exploring Society chapter order (Part I: 1-7, Part II: 8-15).
const CHAPTER_SLUGS = [
  "natural_resources_and_their_use",
  "reshaping_india_s_political_map",
  "the_rise_of_the_marathas",
  "the_colonial_era_in_india",
  "universal_franchise_and_india_s_electoral_system",
  "the_parliamentary_system_legislature_and_executive",
  "factors_of_production",
  "world_geography_some_glimpses",
  "india_s_long_road_to_independence",
  "a_journey_through_indian_architecture",
  "the_role_of_the_judiciary_in_our_society",
  "citizenship_rights_and_duties",
  "dynamics_of_population",
  "india_s_urban_landscape",
  "cultural_currents_13th_to_17th_centuries",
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
  console.log("=== SEEDING CLASS 8 SOCIAL SCIENCE (EXPLORING SOCIETY) LEVELLED QUIZZES ===");

  const sst8 = await subjectId("Class 8", "Social Science");
  console.log(`subject: Class 8 Social Science id ${sst8}\n`);

  let chaptersCreated = 0, quizzesCreated = 0, quizzesUpdated = 0,
      questionsInserted = 0, questionsUpdated = 0, workbooks = 0;

  for (const slug of CHAPTER_SLUGS) {
    for (const level of LEVELS) {
      const name = `class8_sst_${slug}_${level}.xlsx`;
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
          [sst8, chapterName]
        );
        let chapterId;
        if (existingChapter.rows.length > 0) {
          chapterId = existingChapter.rows[0].id;
        } else {
          const ins = await client.query(
            "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
            [sst8, chapterName]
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
          // Keep question ids (and any attempt history) when the quiz already
          // has the right number of questions: update them in place by order.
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
           count(*) FILTER (WHERE qu.explanation IS NULL AND qu.id IS NOT NULL)::integer AS missing_why
    FROM chapters ch
    LEFT JOIN quizzes q ON q.chapter_id = ch.id
    LEFT JOIN questions qu ON qu.quiz_id = q.id
    WHERE ch.subject_id = $1
    GROUP BY ch.id, ch.name
    ORDER BY ch.id`, [sst8]);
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

main().catch(async (err) => {
  console.error(err);
  await pool.end();
  process.exit(1);
});
