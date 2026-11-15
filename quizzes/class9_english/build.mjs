/**
 * Builds one importable .xlsx per chapter per difficulty level for
 * Class 9 English (NCERT Kaveri, Reprint 2026-27).
 *
 *   node quizzes/class9_english/build.mjs
 *
 * Reads ./data_*.mjs. Each entry describes one quiz:
 *   { book, section, chapter, level: easy|medium|hard, quizTitle, description,
 *     durationMinutes, questions: [10 × { q, a, b, c, d, ans, why }] }
 *
 * The book has two sections — Prose and Poetry — carried in the chapter name
 * as a prefix ("Prose: The Pot Maker", "Poem: Words"), because the platform
 * schema has no unit/section level between subject and chapter.
 *
 * Level rules (from the spec):
 *   easy   — 10 questions, 15 minutes
 *   medium — 10 questions, 15 minutes
 *   hard   — 10 questions, 20 minutes
 *
 * Writes quizzes/class9_english_<slug>_<level>.xlsx in the ShikshaSetu import
 * format (column set matches GET /api/teacher/quizzes/template-excel; the
 * Punjabi (_pa) columns are optional, so this run is English only).
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as xlsx from "../../ucs503p-202627_Student_Learning_Platform/code/quiz-backend/node_modules/xlsx/xlsx.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(HERE, "..");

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

const LEVEL_RULES = {
  easy: { questions: 10, minutes: 15, suffix: "(Easy Level)" },
  medium: { questions: 10, minutes: 15, suffix: "(Medium Level)" },
  hard: { questions: 10, minutes: 20, suffix: "(Hard Level)" },
};

// Fixed 10-slot answer patterns: 2–3 of each letter, not a naive rotation,
// so the key is balanced without being predictable.
const ANSWER_PATTERNS = {
  easy: ["A", "C", "B", "D", "C", "A", "D", "B", "B", "D"],
  medium: ["B", "D", "A", "C", "D", "B", "C", "A", "B", "C"],
  hard: ["D", "B", "C", "A", "B", "D", "A", "C", "D", "B"],
};

// Section → the prefix each chapter name must carry, so the book's two
// sections survive into the flat chapter list the platform stores.
const SECTIONS = {
  Prose: "Prose",
  Poetry: "Poem",
};

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

/**
 * Trims a quiz to exactly 10 questions and redistributes the correct
 * answers across A–D. The correct option is *moved* to its new letter (the
 * other options keep their relative order), so no question text or answer
 * content changes — only the letter it sits at.
 */
function normalize(chapter, where) {
  const rule = LEVEL_RULES[chapter.level];
  const qs = chapter.questions;
  if (Array.isArray(qs) && qs.length > rule.questions) {
    console.log(
      `note: ${where} had ${qs.length} questions; keeping the first ${rule.questions}`
    );
    chapter.questions = qs.slice(0, rule.questions);
  }
  const pattern = ANSWER_PATTERNS[chapter.level];
  (chapter.questions ?? []).forEach((q, i) => {
    const target = pattern[i];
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
  for (const key of ["book", "section", "chapter", "level", "quizTitle", "description"]) {
    if (!chapter[key] || !String(chapter[key]).trim())
      fail(where, `missing "${key}"`);
  }
  if (!SECTIONS[chapter.section])
    fail(where, `unknown section "${chapter.section}" (expected ${Object.keys(SECTIONS).join("/")})`);
  else if (!String(chapter.chapter).startsWith(`${SECTIONS[chapter.section]}:`))
    fail(where, `chapter "${chapter.chapter}" must start with "${SECTIONS[chapter.section]}:"`);

  const rule = LEVEL_RULES[chapter.level];
  if (!rule) {
    fail(where, `unknown level "${chapter.level}"`);
    return;
  }
  if (Number(chapter.durationMinutes) !== rule.minutes)
    fail(where, `level ${chapter.level} must be ${rule.minutes} minutes, got ${chapter.durationMinutes}`);
  if (!String(chapter.quizTitle).endsWith(rule.suffix))
    fail(where, `quizTitle must end with "${rule.suffix}"`);

  const qs = chapter.questions;
  if (!Array.isArray(qs) || qs.length !== rule.questions) {
    fail(where, `expected exactly ${rule.questions} questions, got ${qs?.length ?? 0}`);
    return;
  }
  const seen = new Set();
  const tally = { A: 0, B: 0, C: 0, D: 0 };
  qs.forEach((q, i) => {
    const at = `${where} Q${i + 1}`;
    for (const k of ["q", "a", "b", "c", "d", "ans", "why"]) {
      if (!q[k] || !String(q[k]).trim()) fail(at, `empty "${k}"`);
    }
    if (!/^[ABCD]$/.test(q.ans)) fail(at, `answer must be A-D, got "${q.ans}"`);
    else tally[q.ans]++;
    const opts = [q.a, q.b, q.c, q.d].map((o) => String(o ?? "").trim().toLowerCase());
    if (new Set(opts).size !== 4) fail(at, "options are not four distinct values");
    const norm = String(q.q).trim().toLowerCase();
    if (seen.has(norm)) fail(at, "duplicate question text in this quiz");
    seen.add(norm);
    // Explanations must not depend on the answer letter — normalize() moves it.
    if (/\boption [A-D]\b/i.test(String(q.why)))
      fail(at, `explanation references an option letter: "${q.why}"`);
  });
  const spread = Math.max(...Object.values(tally)) - Math.min(...Object.values(tally));
  if (spread > 1)
    fail(where, `correct answers too lopsided for 10 questions: ${JSON.stringify(tally)}`);
}

function rowsFor(chapter) {
  return chapter.questions.map((q, i) => ({
    class: "Class 9",
    subject: "English",
    chapter: chapter.chapter,
    quiz_title: chapter.quizTitle,
    quiz_description: chapter.description,
    duration_minutes: chapter.durationMinutes,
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
  const list = mod.default ?? mod.chapters;
  for (const ch of list) ch._src = file;
  chapters.push(...list);
}

for (const ch of chapters)
  normalize(ch, `[${ch.chapter} | ${ch.level ?? "?"}]`);
for (const ch of chapters) validate(ch, `[${ch.chapter} | ${ch.level ?? "?"}]`);

// Every chapter must appear at all three levels, exactly once.
const byChapter = new Map();
for (const ch of chapters) {
  if (!byChapter.has(ch.chapter)) byChapter.set(ch.chapter, new Set());
  const set = byChapter.get(ch.chapter);
  if (set.has(ch.level)) fail(`[${ch.chapter}]`, `duplicate ${ch.level} quiz`);
  set.add(ch.level);
}
for (const [chapter, levels] of byChapter) {
  for (const lvl of Object.keys(LEVEL_RULES)) {
    if (!levels.has(lvl)) fail(`[${chapter}]`, `missing ${lvl} quiz`);
  }
}

if (errors.length) {
  console.error(`\nVALIDATION FAILED (${errors.length}):\n- ${errors.join("\n- ")}\n`);
  process.exit(1);
}

const WIDTHS = {
  class: 10,
  subject: 15,
  chapter: 44,
  quiz_title: 62,
  quiz_description: 70,
  duration_minutes: 9,
  question_order: 9,
  question_text: 70,
  correct_answer: 9,
  explanation: 70,
};

const seenFiles = new Map();
for (const ch of chapters) {
  const bare = ch.chapter.replace(/^[A-Za-z]+:\s*/, "");
  const name = `class9_english_${slugify(bare)}_${ch.level}.xlsx`;
  if (seenFiles.has(name)) {
    console.error(`Duplicate workbook name: ${name} (${ch.chapter} / ${ch.level})`);
    process.exit(1);
  }
  seenFiles.set(name, ch.chapter);

  const rows = rowsFor(ch);
  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(rows, { header: COLUMNS });
  ws["!cols"] = COLUMNS.map((c) => ({ wch: WIDTHS[c] ?? 32 }));
  xlsx.utils.book_append_sheet(wb, ws, "Quiz Questions");

  const out = path.join(OUT_DIR, name);
  const buf = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });
  fs.writeFileSync(out, buf);
  console.log(`wrote ${path.relative(process.cwd(), out)}  (${ch.level}, 10 questions)`);
}

const chapterCount = byChapter.size;
console.log(
  `\n${chapters.length} quizzes (${chapterCount} chapters × 3 levels), ` +
    `${chapters.length * 10} questions written.`
);
