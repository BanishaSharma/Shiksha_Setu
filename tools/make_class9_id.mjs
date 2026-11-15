/**
 * Creates a ready-to-use Class 9 student login ("id") so the Class 9 quizzes
 * can be opened and attempted from the student dashboard.
 *
 *   node make_class9_id.mjs
 *
 * Idempotent: re-running it resets the password of the same account instead
 * of creating a duplicate.
 */
import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
import bcrypt from "../code/quiz-backend/node_modules/bcryptjs/index.js";
import dotenv from "../code/quiz-backend/node_modules/dotenv/lib/main.js";

dotenv.config({ path: "../code/quiz-backend/.env" });

const pool = new pg.Pool({
  host: process.env.PGHOST,
  port: Number(process.env.PGPORT),
  user: process.env.PGUSER,
  password: process.env.PGPASSWORD,
  database: process.env.PGDATABASE,
});

const NAME = "Class 9 Demo Student";
const EMAIL = "class9.demo@punjab.gov.in";
const PASSWORD = "Class9@2026";
const ROLL = "9001";
const SECTION = "A";

async function main() {
  const classRow = await pool.query(`SELECT id FROM classes WHERE name = 'Class 9'`);
  if (classRow.rows.length !== 1) throw new Error("Class 9 not found in classes table");
  const classId = classRow.rows[0].id;

  const hash = await bcrypt.hash(PASSWORD, 10);
  const client = await pool.connect();
  let userId;
  try {
    await client.query("BEGIN");

    const existing = await client.query(`SELECT id FROM users WHERE email = $1`, [EMAIL]);
    if (existing.rows.length > 0) {
      userId = existing.rows[0].id;
      await client.query(
        `UPDATE users SET name = $2, password_hash = $3, role = 'student',
           is_active = true, status = 'active', updated_at = NOW() WHERE id = $1`,
        [userId, NAME, hash]
      );
      await client.query(
        `UPDATE students SET class_id = $2, roll_number = $3, section = $4 WHERE user_id = $1`,
        [userId, classId, ROLL, SECTION]
      );
      console.log(`updated existing user ${userId}`);
    } else {
      const ins = await client.query(
        `INSERT INTO users (name, email, password_hash, role, is_active, status)
         VALUES ($1, $2, $3, 'student', true, 'active') RETURNING id`,
        [NAME, EMAIL, hash]
      );
      userId = ins.rows[0].id;
      console.log(`created user ${userId}`);
    }

    const stu = await client.query(`SELECT id FROM students WHERE user_id = $1`, [userId]);
    if (stu.rows.length === 0) {
      await client.query(
        `INSERT INTO students (user_id, class_id, roll_number, section)
         VALUES ($1, $2, $3, $4)`,
        [userId, classId, ROLL, SECTION]
      );
      console.log(`created student row for class ${classId}`);
    }

    await client.query("COMMIT");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }

  // Confirm the account can see the Class 9 quizzes.
  const check = await pool.query(
    `SELECT count(*) AS quizzes, coalesce(sum(q.total_marks), 0) AS marks
     FROM quizzes q
     JOIN chapters ch ON ch.id = q.chapter_id
     JOIN subjects s ON s.id = ch.subject_id
     WHERE s.class_id = $1 AND q.status = 'published'`,
    [classId]
  );

  console.log(`\nClass 9 student login ready:
  email     : ${EMAIL}
  password  : ${PASSWORD}
  class     : Class 9 (id ${classId}), roll ${ROLL}, section ${SECTION}
  published quizzes visible: ${check.rows[0].quizzes}`);

  await pool.end();
}

main().catch((err) => {
  console.error("\nFAILED:", err.message);
  process.exit(1);
});
