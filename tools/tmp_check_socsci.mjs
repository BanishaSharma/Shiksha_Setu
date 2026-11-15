import fs from "node:fs";
import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";

const env = Object.fromEntries(
  fs
    .readFileSync("../code/quiz-backend/.env", "utf8")
    .split(/\r?\n/)
    .filter((l) => l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]),
);

const c = new pg.Client({
  host: env.PGHOST,
  port: +env.PGPORT,
  user: env.PGUSER,
  password: env.PGPASSWORD,
  database: env.PGDATABASE,
});
await c.connect();

const summary = await c.query(
  `SELECT s.name AS subject, cl.name AS class,
          count(distinct ch.id) AS chapters,
          count(distinct q.id)  AS quizzes,
          count(distinct qq.id) AS questions
   FROM subjects s
   JOIN classes cl ON cl.id = s.class_id
   LEFT JOIN chapters ch ON ch.subject_id = s.id
   LEFT JOIN quizzes q ON q.chapter_id = ch.id
   LEFT JOIN questions qq ON qq.quiz_id = q.id
   WHERE s.name ILIKE '%social%' OR s.name ILIKE '%soc%'
   GROUP BY 1, 2 ORDER BY 1, 2`,
);
console.table(summary.rows);

const byDiff = await c.query(
  `SELECT q.difficulty, count(distinct q.id) AS quizzes, count(qq.id) AS questions
   FROM quizzes q
   JOIN chapters ch ON ch.id = q.chapter_id
   JOIN subjects s ON s.id = ch.subject_id
   LEFT JOIN questions qq ON qq.quiz_id = q.id
   WHERE s.name ILIKE '%social%' OR s.name ILIKE '%soc%'
   GROUP BY 1 ORDER BY 1`,
);
console.table(byDiff.rows);

const perSection = await c.query(
  `SELECT ch.name AS chapter, q.difficulty, count(qq.id) AS questions
   FROM quizzes q
   JOIN chapters ch ON ch.id = q.chapter_id
   JOIN subjects s ON s.id = ch.subject_id
   LEFT JOIN questions qq ON qq.quiz_id = q.id
   WHERE (s.name ILIKE '%social%' OR s.name ILIKE '%soc%')
   GROUP BY 1, 2 ORDER BY 1, 2`,
);
console.table(perSection.rows);

const bad = await c.query(
  `SELECT q.id, q.title, count(qq.id) AS n
   FROM quizzes q
   JOIN chapters ch ON ch.id = q.chapter_id
   JOIN subjects s ON s.id = ch.subject_id
   LEFT JOIN questions qq ON qq.quiz_id = q.id
   WHERE (s.name ILIKE '%social%' OR s.name ILIKE '%soc%')
   GROUP BY 1, 2 HAVING count(qq.id) <> 10`,
);
console.log("quizzes without exactly 10 questions:", bad.rows.length);
console.table(bad.rows);

await c.end();
