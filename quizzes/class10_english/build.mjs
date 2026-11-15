/**
 * Builds one importable .xlsx per Class 10 English (NCERT) chapter.
 *
 *   node quizzes/class10_english/build.mjs
 *
 * Reads ./data_*.mjs, validates every quiz, and writes
 * quizzes/class10_english_<slug>.xlsx in the ShikshaSetu import format.
 * Column set matches GET /api/teacher/quizzes/template-excel; the Punjabi
 * (_pa) columns are optional in the importer, so this run is English only.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as xlsx from "../../ucs503p-202627_Student_Learning_Platform/code/quiz-backend/node_modules/xlsx/xlsx.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(HERE, "..");

// Any data_*.mjs module in this directory is picked up automatically.
const DATA_FILES = fs
  .readdirSync(HERE)
  .filter((f) => /^data_.*\.mjs$/.test(f))
  .sort();

const COLUMNS = [
  "class",
  "subject",
  "chapter",
  "quiz_title",
  "quiz_description",
  "duration_minutes",
  "question_order",
  "question_text",
  "option_a",
  "option_b",
  "option_c",
  "option_d",
  "correct_answer",
  "explanation",
];

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

// Fixed 20-slot answer pattern: five each of A-D, not a naive rotation,
// so the key is balanced without being predictable.
const ANSWER_PATTERN = [
  "C", "A", "D", "B", "B", "D", "A", "C", "D", "A",
  "B", "C", "A", "C", "B", "D", "B", "A", "C", "D",
];

/**
 * Trims a chapter to exactly 20 questions and redistributes the correct
 * answers across A-D. The correct option is *moved* to its new letter (the
 * other options keep their relative order), so no question text or answer
 * content changes — only the letter it sits at.
 */
function normalize(chapter, where) {
  const qs = chapter.questions;
  if (Array.isArray(qs) && qs.length > 20) {
    console.log(
      `note: ${where} had ${qs.length} questions; keeping the first 20`
    );
    chapter.questions = qs.slice(0, 20);
  }
  (chapter.questions ?? []).forEach((q, i) => {
    const target = ANSWER_PATTERN[i];
    if (q.ans === target) return;
    const byLetter = { A: q.a, B: q.b, C: q.c, D: q.d };
    const correct = byLetter[q.ans];
    const others = ["A", "B", "C", "D"]
      .filter((k) => k !== q.ans)
      .map((k) => byLetter[k]);
    const slots = ["A", "B", "C", "D"].filter((k) => k !== target);
    const moved = { [target]: correct };
    slots.forEach((k, j) => (moved[k] = others[j]));
    q.a = moved.A;
    q.b = moved.B;
    q.c = moved.C;
    q.d = moved.D;
    q.ans = target;
  });
}

function validate(chapter, where) {
  for (const key of ["book", "chapter", "quizTitle", "description"]) {
    if (!chapter[key] || !String(chapter[key]).trim()) fail(where, `missing "${key}"`);
  }
  const qs = chapter.questions;
  if (!Array.isArray(qs) || qs.length !== 20) {
    fail(where, `expected exactly 20 questions, got ${qs?.length ?? 0}`);
    return;
  }
  const seen = new Set();
  const answerTally = { A: 0, B: 0, C: 0, D: 0 };
  qs.forEach((q, i) => {
    const at = `${where} Q${i + 1}`;
    for (const k of ["q", "a", "b", "c", "d", "ans", "why"]) {
      if (!q[k] || !String(q[k]).trim()) fail(at, `empty "${k}"`);
    }
    if (!/^[ABCD]$/.test(q.ans)) fail(at, `answer must be A-D, got "${q.ans}"`);
    else answerTally[q.ans]++;
    const opts = [q.a, q.b, q.c, q.d].map((o) => String(o ?? "").trim().toLowerCase());
    if (new Set(opts).size !== 4) fail(at, "options are not four distinct values");
    const norm = String(q.q).trim().toLowerCase();
    if (seen.has(norm)) fail(at, "duplicate question text in this chapter");
    seen.add(norm);
  });
  const spread = Math.max(...Object.values(answerTally)) - Math.min(...Object.values(answerTally));
  if (spread > 9) fail(where, `correct answers too lopsided: ${JSON.stringify(answerTally)}`);
}

function rowsFor(chapter) {
  return chapter.questions.map((q, i) => ({
    class: "Class 10",
    subject: "English",
    chapter: chapter.chapter,
    quiz_title: chapter.quizTitle,
    quiz_description: chapter.description,
    duration_minutes: chapter.durationMinutes ?? 20,
    question_order: i + 1,
    question_text: q.q,
    option_a: q.a,
    option_b: q.b,
    option_c: q.c,
    option_d: q.d,
    correct_answer: q.ans,
    explanation: q.why,
  }));
}

const chapters = [];
for (const file of DATA_FILES) {
  const mod = await import(`./${file}`);
  chapters.push(...(mod.default ?? mod.chapters));
}

const seenSlugs = new Map();
for (const ch of chapters)
  normalize(ch, `[${ch.book}] ${ch.chapter}`);
for (const ch of chapters) validate(ch, `[${ch.book}] ${ch.chapter}`);
if (errors.length) {
  console.error(`\nVALIDATION FAILED (${errors.length}):\n- ${errors.join("\n- ")}\n`);
  process.exit(1);
}

for (const ch of chapters) {
  const slug = slugify(ch.chapter);
  if (seenSlugs.has(slug)) {
    console.error(`Slug collision: "${ch.chapter}" vs "${seenSlugs.get(slug)}"`);
    process.exit(1);
  }
  seenSlugs.set(slug, ch.chapter);

  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(rowsFor(ch), { header: COLUMNS });
  ws["!cols"] = COLUMNS.map((c) => ({
    wch: {
      class: 10,
      subject: 10,
      chapter: 30,
      quiz_title: 46,
      quiz_description: 60,
      duration_minutes: 9,
      question_order: 9,
      question_text: 60,
      correct_answer: 9,
      explanation: 60,
    }[c] ?? 32,
  }));
  xlsx.utils.book_append_sheet(wb, ws, "Quiz Questions");

  const out = path.join(OUT_DIR, `class10_english_${slug}.xlsx`);
  const buf = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });
  fs.writeFileSync(out, buf);
  console.log(`wrote ${path.relative(process.cwd(), out)}  (20 questions)`);
}

console.log(`\n${chapters.length} chapters, ${chapters.length * 20} questions written.`);
