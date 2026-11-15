import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
import dotenv from "../code/quiz-backend/node_modules/dotenv/lib/main.js";

dotenv.config({ path: "../code/quiz-backend/.env" });
const pool = new pg.Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});

const r = await pool.query(`
  SELECT s.name AS subject,
         count(DISTINCT ch.id) AS chapters,
         count(DISTINCT q.id) AS quizzes,
         count(qu.id) AS questions
  FROM subjects s
  JOIN classes c ON c.id = s.class_id
  LEFT JOIN chapters ch ON ch.subject_id = s.id
  LEFT JOIN quizzes q ON q.chapter_id = ch.id
  LEFT JOIN questions qu ON qu.quiz_id = q.id
  WHERE c.name = 'Class 10'
  GROUP BY s.name ORDER BY s.name`);
console.log(r.rows);

const lv = await pool.query(`
  SELECT s.name AS subject,
         CASE WHEN q.title LIKE '%(Easy Level)%' THEN 'easy'
              WHEN q.title LIKE '%(Medium Level)%' THEN 'medium'
              WHEN q.title LIKE '%(Hard Level)%' THEN 'hard'
              ELSE 'plain' END AS lvl,
         count(*) AS quizzes, count(qu.id) AS questions
  FROM quizzes q
  JOIN chapters ch ON ch.id = q.chapter_id
  JOIN subjects s ON s.id = ch.subject_id
  JOIN classes c ON c.id = s.class_id
  LEFT JOIN questions qu ON qu.quiz_id = q.id
  WHERE c.name = 'Class 10'
  GROUP BY 1, 2 ORDER BY 1, 2`);
console.log(lv.rows);
await pool.end();