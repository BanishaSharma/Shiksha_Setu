// Applies Punjabi translations to Class 10 questions from data_pa_class10/*.mjs
// Each batch module default-exports an array of:
//   { id, q, a, b, c, d, why? }   (all Punjabi Gurmukhi strings)
// Safe to re-run: batches are applied by question id, so completed work is kept.

import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import pg from '../code/quiz-backend/node_modules/pg/lib/index.js';
import dotenv from '../code/quiz-backend/node_modules/dotenv/lib/main.js';

dotenv.config({ path: '../code/quiz-backend/.env' });

const DIR = '../data_pa_class10';
const GURMUKHI = /[\u0A00-\u0A7F]/;

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const class10 = new Set(
  (
    await client.query(`
      select qq.id
      from questions qq
      join quizzes q on q.id = qq.quiz_id
      join chapters ch on ch.id = q.chapter_id
      join subjects s on s.id = ch.subject_id
      join classes c on c.id = s.class_id
      where c.name ilike '%10%'`)
  ).rows.map((r) => r.id)
);

if (!fs.existsSync(DIR)) {
  console.error(`missing folder ${DIR}`);
  process.exit(1);
}

const files = fs.readdirSync(DIR).filter((f) => f.endsWith('.mjs')).sort();
let applied = 0;
const problems = [];

for (const file of files) {
  const mod = await import(pathToFileURL(path.resolve(DIR, file)).href + `?v=${Date.now()}`);
  const rows = mod.default;
  let count = 0;

  for (const [i, row] of rows.entries()) {
    const at = `${file}#${i + 1} (id ${row?.id})`;
    const fields = ['q', 'a', 'b', 'c', 'd'];
    if (!Number.isInteger(row?.id) || !class10.has(row.id)) {
      problems.push(`${at}: not a Class 10 question id`);
      continue;
    }
    const missing = fields.filter((f) => typeof row[f] !== 'string' || !row[f].trim());
    if (missing.length) {
      problems.push(`${at}: empty ${missing.join(',')}`);
      continue;
    }
    // Options may legitimately be numerals or symbols (years, formulas), so only
    // the question stem must contain Gurmukhi.
    if (!GURMUKHI.test(row.q)) {
      problems.push(`${at}: question stem has no Gurmukhi`);
      continue;
    }

    await client.query(
      `update questions
          set question_text_pa = $2, option_a_pa = $3, option_b_pa = $4,
              option_c_pa = $5, option_d_pa = $6,
              explanation_pa = coalesce($7, explanation_pa)
        where id = $1`,
      [row.id, row.q.trim(), row.a.trim(), row.b.trim(), row.c.trim(), row.d.trim(), row.why?.trim() || null]
    );
    applied += 1;
    count += 1;
  }

  console.log(`${file.padEnd(24)} ${count}/${rows.length} applied`);
}

const done = (
  await client.query(`
    select count(*)::int as total, count(qq.question_text_pa)::int as done
    from questions qq
    join quizzes q on q.id = qq.quiz_id
    join chapters ch on ch.id = q.chapter_id
    join subjects s on s.id = ch.subject_id
    join classes c on c.id = s.class_id
    where c.name ilike '%10%'`)
).rows[0];

console.log(`\napplied ${applied} updates · Class 10 coverage ${done.done}/${done.total}`);
if (problems.length) {
  console.log(`\nskipped ${problems.length}:`);
  for (const p of problems.slice(0, 25)) console.log('  - ' + p);
}

await client.end();
process.exit(problems.length ? 1 : 0);
