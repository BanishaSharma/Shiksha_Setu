import "dotenv/config";
import { pool, closePool } from "./index.js";

const quizzes = await pool.query(`
  SELECT id, chapter_id, title, total_marks, status
  FROM quizzes
  WHERE id BETWEEN 13 AND 27
  ORDER BY id
`);
console.log("Quizzes 13-27:");
console.table(quizzes.rows);

const extrema = await pool.query(`
  SELECT MAX(id) AS max_quiz FROM quizzes
`);
const extremaQ = await pool.query(`
  SELECT MAX(id) AS max_question FROM questions
`);
console.log(extrema.rows[0], extremaQ.rows[0]);

const c10math = await pool.query(`
  SELECT q.id, q.title, COUNT(qs.id)::int AS n
  FROM quizzes q
  JOIN chapters ch ON ch.id = q.chapter_id
  JOIN subjects s ON s.id = ch.subject_id
  LEFT JOIN questions qs ON qs.quiz_id = q.id
  WHERE s.class_id = 3 AND s.name = 'Mathematics'
  GROUP BY q.id, q.title
  ORDER BY q.id
`);
console.log("Class 10 Mathematics quizzes:");
console.table(c10math.rows);

await closePool();
