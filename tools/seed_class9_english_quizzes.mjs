/**
 * Seed the Class 9 English (NCERT Kaveri, Reprint 2026-27) levelled quizzes
 * into the backend DB.
 *
 *   node seed_class9_english_quizzes.mjs
 *
 * Source of truth: the verified workbooks in ../quizzes/class9_english_<slug>_<level>.xlsx
 * (built and read-back-verified by quizzes/class9_english/build.mjs + verify.mjs).
 *
 * 16 chapters (8 prose + 8 poems) × 3 levels (easy 10q/15min,
 * medium 10q/15min, hard 10q/20min) = 48 quizzes, 480 questions,
 * created_by = user 12 (Manjit Singh, Class 9 teacher), status 'published',
 * total_marks = 10, one transaction per workbook.
 *
 * Chapters are created in book order — Prose 1–8, then Poetry 1–8 — so the
 * ids group the two sections, and each chapter name carries its section as a
 * prefix ("Prose: The Pot Maker", "Poem: Words") because the schema has no
 * section/unit level.
 *
 * The legacy Beehive chapter ("The Fun They Had") is left untouched: it has
 * no attempts, but removing existing content is not this script's job.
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
const TEACHER_USER_ID = 12; // Manjit Singh — Class 9 teacher

// Prose 1–8 then Poetry 1–8, in the order they appear in Kaveri.
const CHAPTER_SLUGS = [
  // Prose
  "how_i_taught_my_grandmother_to_read",
  "the_pot_maker",
  "winds_of_change",
  "vitamin_m",
  "the_world_of_limitless_possibilities",
  "twin_melodies",
  "carrier_of_words",
  "follow_that_dream",
  // Poetry
  "bharat_our_land",
  "gifts_of_grace_honouring_our_vocations",
  "a_sea_of_foliage_girds_our_garden_round",
  "i_cannot_remember_my_mother",
  "nine_gold_medals",
  "a_friend_found_in_music",
  "words",
  "believe_in_yourself",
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

async function main() {
  console.log("=== SEEDING CLASS 9 ENGLISH (NCERT KAVERI) LEVELLED QUIZZES ===");

  const eng9 = await subjectId("Class 9", "English");
  console.log(`subject: Class 9 English id ${eng9}\n`);

  let chaptersCreated = 0, quizzesCreated = 0, quizzesUpdated = 0,
      questionsInserted = 0, workbooks = 0;

  for (const slug of CHAPTER_SLUGS) {
    for (const level of LEVELS) {
      const name = `class9_english_${slug}_${level}.xlsx`;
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
          [eng9, chapterName]
        );
        let chapterId;
        if (existingChapter.rows.length > 0) {
          chapterId = existingChapter.rows[0].id;
        } else {
          const ins = await client.query(
            "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
            [eng9, chapterName]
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
           max(q.duration_minutes) AS max_dur
    FROM chapters ch
    LEFT JOIN quizzes q ON q.chapter_id = ch.id
    LEFT JOIN questions qu ON qu.quiz_id = q.id
    WHERE ch.subject_id = $1
    GROUP BY ch.id, ch.name
    ORDER BY ch.id`, [eng9]);
  console.log("\nDB state (chapter | quizzes | questions | durations):");
  for (const r of summary.rows)
    console.log(`  ${r.chapter} | ${r.quizzes} | ${r.questions} | ${r.min_dur}-${r.max_dur} min`);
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
