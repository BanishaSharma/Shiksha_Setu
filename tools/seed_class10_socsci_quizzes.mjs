/**
 * Seed the Class 10 Social Science (NCERT) levelled quizzes into the backend DB.
 *
 *   node seed_class10_socsci_quizzes.mjs
 *
 * Source of truth: the verified workbooks in ../quizzes/class10_socsci_<slug>_<level>.xlsx
 * (built and read-back-verified by quizzes/class10_socsci/build.mjs + verify.mjs).
 *
 * Phase 1 — cleanup (user-approved): wipes the legacy chapter "The Rise of
 *   Nationalism in Europe" under Class 10 Social Science, which held 3 small
 *   demo quizzes (3, 5 and 3 questions, one self-described as "Sample ... not a
 *   complete official syllabus"). Chapters cascade to quizzes, questions and
 *   attempts. One transaction — a failure leaves the DB untouched.
 *
 * Phase 2 — seed: 22 NCERT chapters × 3 levels (easy 10q/15min,
 *   medium 10q/15min, hard 10q/20min) = 66 quizzes, 660 questions,
 *   created_by = user 1, status 'published', total_marks = 10,
 *   one transaction per workbook.
 *
 * Chapters are created in NCERT section order — History (5), Geography (7),
 *   Civics (5), Economics (5) — so chapter ids group the four sections, and
 *   each chapter name carries its section as a prefix
 *   ("Civics: Federalism") because the schema has no section/unit level.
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

// NCERT section order (History → Geography → Civics → Economics) × level order.
const CHAPTER_SLUGS = [
  // History — India and the Contemporary World – II
  "history_the_rise_of_nationalism_in_europe",
  "history_nationalism_in_india",
  "history_the_making_of_a_global_world",
  "history_the_age_of_industrialisation",
  "history_print_culture_and_the_modern_world",
  // Geography — Contemporary India – II
  "geography_resources_and_development",
  "geography_forest_and_wildlife_resources",
  "geography_water_resources",
  "geography_agriculture",
  "geography_minerals_and_energy_resources",
  "geography_manufacturing_industries",
  "geography_lifelines_of_national_economy",
  // Civics — Democratic Politics – II
  "civics_power_sharing",
  "civics_federalism",
  "civics_gender_religion_and_caste",
  "civics_political_parties",
  "civics_outcomes_of_democracy",
  // Economics — Understanding Economic Development – II
  "economics_development",
  "economics_sectors_of_the_indian_economy",
  "economics_money_and_credit",
  "economics_globalisation_and_the_indian_economy",
  "economics_consumer_rights",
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

async function cleanup(soc10) {
  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const before = await client.query(
      `SELECT (SELECT count(*) FROM quizzes WHERE chapter_id IN
                 (SELECT id FROM chapters WHERE subject_id = $1)) AS qz,
              (SELECT count(*) FROM questions WHERE quiz_id IN
                 (SELECT id FROM quizzes WHERE chapter_id IN
                   (SELECT id FROM chapters WHERE subject_id = $1))) AS qs`,
      [soc10]
    );
    const legacy = await client.query(
      `SELECT id, name FROM chapters WHERE subject_id = $1 AND name = $2`,
      [soc10, "The Rise of Nationalism in Europe"]
    );

    // Legacy demo chapter only — the seeded chapters carry the section prefix.
    const del = await client.query(
      "DELETE FROM chapters WHERE subject_id = $1 AND name = $2",
      [soc10, "The Rise of Nationalism in Europe"]
    );

    console.log(
      `cleanup: Class 10 Social Science held ${before.rows[0].qz} quizzes / ` +
        `${before.rows[0].qs} questions\n` +
        (legacy.rows.length
          ? `         removed legacy chapter "${legacy.rows[0].name}" ` +
            `(${del.rowCount} chapter row, cascaded quizzes/questions/attempts)`
          : "         no legacy chapter present — nothing removed")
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
  console.log("=== SEEDING CLASS 10 SOCIAL SCIENCE (NCERT) LEVELLED QUIZZES ===");

  const soc10 = await subjectId("Class 10", "Social Science");
  console.log(`subject: Class 10 Social Science id ${soc10}`);

  await cleanup(soc10);

  let chaptersCreated = 0, quizzesCreated = 0, questionsInserted = 0, workbooks = 0;

  for (const slug of CHAPTER_SLUGS) {
    for (const level of LEVELS) {
      const name = `class10_socsci_${slug}_${level}.xlsx`;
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
          [soc10, chapterName]
        );
        let chapterId;
        if (existingChapter.rows.length > 0) {
          chapterId = existingChapter.rows[0].id;
        } else {
          const ins = await client.query(
            "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
            [soc10, chapterName]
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
        console.log(`  ✓ ${chapterName} [${level}] — quiz "${title}"`);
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
      `${quizzesCreated} quizzes created, ${questionsInserted} questions inserted.`
  );

  // Summary by section
  const summary = await pool.query(`
    SELECT ch.name AS chapter,
           count(DISTINCT q.id) AS quizzes,
           count(qu.id) AS questions
    FROM chapters ch
    LEFT JOIN quizzes q ON q.chapter_id = ch.id
    LEFT JOIN questions qu ON qu.quiz_id = q.id
    WHERE ch.subject_id = $1
    GROUP BY ch.id, ch.name
    ORDER BY ch.id`,
    [soc10]
  );
  console.log("\nDB state (chapter | quizzes | questions):");
  for (const r of summary.rows)
    console.log(`  ${r.chapter} | ${r.quizzes} | ${r.questions}`);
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