/**
 * Seed the Class 9 Social Science (NCERT Understanding Society: India and
 * Beyond, Part 1 and Part 2, 2026-27) levelled quizzes into the backend DB.
 *
 *   node seed_class9_sst_quizzes.mjs
 *
 * Source of truth: quizzes/class9_sst_<slug>_<level>.xlsx, built and validated
 * by quizzes/class9_sst/build.mjs from the data_ch*.mjs chapter files.
 *
 * Chapters are seeded in discipline order — History, Geography, Civics,
 * Economics — matching the order of the data files, so the students' chapter
 * list stays grouped by discipline. Each chapter has easy / medium / hard,
 * 20 questions and 20 minutes each, created_by = user 12 (Manjit Singh,
 * Class 9 teacher), status 'published', total_marks = 20.
 *
 * Re-running is safe: chapters and quizzes are found by name, existing
 * questions are updated in place (quiz and question ids — and any attempt
 * history — survive), and only missing rows are inserted.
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
const DATA_DIR = path.resolve(HERE, "quizzes/class9_sst");
const TEACHER_USER_ID = 12; // Manjit Singh — Class 9 teacher
const LEVELS = ["easy", "medium", "hard"];

const HEADER = [
  "class", "subject", "chapter", "quiz_title", "quiz_description",
  "duration_minutes", "question_order", "question_text",
  "option_a", "option_b", "option_c", "option_d",
  "correct_answer", "explanation",
  "question_text_pa", "option_a_pa", "option_b_pa", "option_c_pa",
  "option_d_pa", "explanation_pa",
];

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");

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

/** Chapter files in display order, each with its slugified title. */
async function chapterList() {
  const files = fs
    .readdirSync(DATA_DIR)
    .filter((f) => /^data_.*\.mjs$/.test(f))
    .sort();
  const out = [];
  for (const f of files) {
    const mod = await import(`./quizzes/class9_sst/${f}`);
    const ch = mod.default;
    out.push({
      file: f,
      chapter: ch.chapter,
      discipline: ch.discipline,
      slug: slugify(ch.chapterTitle),
    });
  }
  return out;
}

async function main() {
  console.log("=== SEEDING CLASS 9 SOCIAL SCIENCE LEVELLED QUIZZES ===");

  const sst9 = await subjectId("Class 9", "Social Science");
  console.log(`subject: Class 9 Social Science id ${sst9}\n`);

  let chaptersCreated = 0, quizzesCreated = 0, quizzesUpdated = 0,
      questionsInserted = 0, questionsUpdated = 0, workbooks = 0;

  for (const meta of await chapterList()) {
    for (const level of LEVELS) {
      const name = `class9_sst_${meta.slug}_${level}.xlsx`;
      const file = path.join(WORKBOOK_DIR, name);
      if (!fs.existsSync(file)) {
        console.warn(`  ! missing workbook ${name} — skipped`);
        continue;
      }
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
          [sst9, chapterName]
        );
        let chapterId;
        if (existingChapter.rows.length > 0) {
          chapterId = existingChapter.rows[0].id;
        } else {
          const ins = await client.query(
            "INSERT INTO chapters (subject_id, name) VALUES ($1, $2) RETURNING id",
            [sst9, chapterName]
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
        console.log(`  OK ${chapterName} [${level}] — quiz ${quizId}: ${title}`);
      } catch (err) {
        await client.query("ROLLBACK");
        console.error(`  FAIL ${chapterName} [${level}]: ${err.message}`);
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

  const summary = await pool.query(
    `SELECT ch.name AS chapter,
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
      ORDER BY ch.id`,
    [sst9]
  );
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
