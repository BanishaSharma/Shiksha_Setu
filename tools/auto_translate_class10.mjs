// Translates Class 10 quiz questions to Punjabi with an OpenAI-compatible API and
// writes them straight into the questions table. Resumable: it only picks rows
// whose question_text_pa is still empty, so it can be stopped and re-run.
//
//   set OPENAI_API_KEY=...      (or put it in code/quiz-backend/.env)
//   node auto_translate_class10.mjs               # translate everything left
//   node auto_translate_class10.mjs --limit 100   # small run first
//   node auto_translate_class10.mjs --dry-run     # show the request only
//
// Optional: AI_BASE_URL (default https://freebuff.com/api/v1/paid),
//           AI_MODEL    (default gpt-4o-mini)

import pg from '../code/quiz-backend/node_modules/pg/lib/index.js';
import dotenv from '../code/quiz-backend/node_modules/dotenv/lib/main.js';

dotenv.config({ path: '../code/quiz-backend/.env' });

const args = process.argv.slice(2);
const dryRun = args.includes('--dry-run');
const limitArg = args.indexOf('--limit');
const limit = limitArg >= 0 ? Number(args[limitArg + 1]) : Infinity;

const BASE = (process.env.AI_BASE_URL || 'https://freebuff.com/api/v1/paid').replace(/\/$/, '');
const MODEL = process.env.AI_MODEL || 'gpt-4o-mini';
const KEY = process.env.OPENAI_API_KEY;
const BATCH = 8;
const GURMUKHI = /[\u0A00-\u0A7F]/;

if (!KEY && !dryRun) {
  console.error('OPENAI_API_KEY is not set — add it to code/quiz-backend/.env or the environment.');
  process.exit(1);
}

const client = new pg.Client({ connectionString: process.env.DATABASE_URL });
await client.connect();

const pending = (
  await client.query(
    `
    select qq.id, qq.question_text, qq.option_a, qq.option_b, qq.option_c, qq.option_d, qq.explanation
    from questions qq
    join quizzes q on q.id = qq.quiz_id
    join chapters ch on ch.id = q.chapter_id
    join subjects s on s.id = ch.subject_id
    join classes c on c.id = s.class_id
    where c.name ilike '%10%' and qq.question_text_pa is null
    order by qq.quiz_id, qq.question_order`
  )
).rows;

console.log(`pending Class 10 questions: ${pending.length}`);
const work = Number.isFinite(limit) ? pending.slice(0, limit) : pending;

const systemPrompt = `You translate Indian school quiz questions into Punjabi (Gurmukhi script).
Rules:
- Translate meaning, not words. Keep numbers, formulas, chemical symbols and option A-D letters unchanged.
- Proper nouns (people, places, books) are written in Gurmukhi as pronounced.
- Keep each option short and parallel to the English option.
- Reply with ONLY a JSON array, one object per input question, keys: id, q, a, b, c, d.
  Each value is a Punjabi string. No commentary, no markdown fences.`;

async function translateBatch(batch) {
  const payload = batch.map((r) => ({
    id: r.id,
    question: r.question_text,
    options: [r.option_a, r.option_b, r.option_c, r.option_d]
  }));

  const body = {
    model: MODEL,
    temperature: 0.2,
    messages: [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: JSON.stringify(payload) }
    ]
  };

  if (dryRun) {
    console.log(JSON.stringify(body, null, 1).slice(0, 600));
    return [];
  }

  const res = await fetch(`${BASE}/chat/completions`, {
    method: 'POST',
    headers: { 'content-type': 'application/json', authorization: `Bearer ${KEY}` },
    body: JSON.stringify(body)
  });
  if (!res.ok) throw new Error(`API ${res.status}: ${(await res.text()).slice(0, 200)}`);

  const json = await res.json();
  const text = json.choices?.[0]?.message?.content || '';
  const start = text.indexOf('[');
  const end = text.lastIndexOf(']');
  if (start < 0 || end < 0) throw new Error('model did not return a JSON array');
  return JSON.parse(text.slice(start, end + 1));
}

let done = 0;
let failed = 0;

for (let i = 0; i < work.length; i += BATCH) {
  const batch = work.slice(i, i + BATCH);
  try {
    const rows = await translateBatch(batch);
    for (const row of rows) {
      const valid =
        row &&
        Number.isInteger(row.id) &&
        GURMUKHI.test(String(row.q || '')) &&
        ['a', 'b', 'c', 'd'].every((k) => String(row[k] || '').trim());
      if (!valid) {
        failed += 1;
        continue;
      }
      await client.query(
        `update questions set question_text_pa=$2, option_a_pa=$3, option_b_pa=$4,
                option_c_pa=$5, option_d_pa=$6 where id=$1`,
        [row.id, row.q.trim(), row.a.trim(), row.b.trim(), row.c.trim(), row.d.trim()]
      );
      done += 1;
    }
  } catch (err) {
    failed += batch.length;
    console.error(`batch at ${i} failed: ${err.message}`);
    await new Promise((r) => setTimeout(r, 2000));
  }
  console.log(`progress ${i + batch.length}/${work.length} · translated ${done} · failed ${failed}`);
}

const left = (
  await client.query(`
    select count(*)::int as n
    from questions qq
    join quizzes q on q.id = qq.quiz_id
    join chapters ch on ch.id = q.chapter_id
    join subjects s on s.id = ch.subject_id
    join classes c on c.id = s.class_id
    where c.name ilike '%10%' and qq.question_text_pa is null`)
).rows[0].n;

console.log(`\ntranslated ${done}, failed ${failed}, still missing ${left}`);
await client.end();
