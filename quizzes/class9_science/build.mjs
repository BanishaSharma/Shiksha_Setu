/**
 * Builds one importable .xlsx per chapter per difficulty level for
 * Class 9 Science (NCERT "Exploration", 2026-27 syllabus).
 *
 *   node quizzes/class9_science/build.mjs
 *
 * Reads ./data_*.mjs. Each entry describes one quiz:
 *   { book, chapter, level: easy|medium|hard, quizTitle, description,
 *     durationMinutes, questions: [20 × { q, a, b, c, d, ans, why }] }
 *
 * Level rules for this subject (from the request):
 *   easy   — 20 questions, 20 minutes
 *   medium — 20 questions, 20 minutes
 *   hard   — 20 questions, 20 minutes
 *
 * Writes quizzes/class9_science_<slug>_<level>.xlsx in the ShikshaSetu
 * import format (column set matches GET /api/teacher/quizzes/template-excel).
 *
 * Punjabi: every chapter has a pa_*.mjs overlay holding the Gurmukhi text of
 * its 60 questions (easy Q1–20, medium Q1–20, hard Q1–20 — the same order as
 * the data file). The overlay fills the question_text_pa / option_*_pa /
 * explanation_pa columns; a chapter without an overlay is rejected so nothing
 * ships half-translated.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as xlsx from "../../code/quiz-backend/node_modules/xlsx/xlsx.mjs";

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
  "question_text_pa",
  "option_a_pa",
  "option_b_pa",
  "option_c_pa",
  "option_d_pa",
  "explanation_pa",
];

const LEVEL_RULES = {
  easy: { questions: 20, minutes: 20, suffix: "(Easy Level)" },
  medium: { questions: 20, minutes: 20, suffix: "(Medium Level)" },
  hard: { questions: 20, minutes: 20, suffix: "(Hard Level)" },
};

// Fixed 20-slot answer patterns: five of each letter, not a naive rotation,
// so the key is balanced without being predictable.
const ANSWER_PATTERNS = {
  easy: ["A", "C", "B", "D", "C", "A", "D", "B", "B", "D", "A", "C", "B", "D", "A", "C", "D", "B", "C", "A"],
  medium: ["B", "D", "A", "C", "D", "B", "C", "A", "B", "C", "A", "D", "B", "C", "A", "D", "C", "A", "D", "B"],
  hard: ["D", "B", "C", "A", "B", "D", "A", "C", "D", "B", "C", "A", "D", "C", "B", "A", "C", "D", "A", "B"],
};

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

/**
 * Trims a quiz to exactly 20 questions and redistributes the correct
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
  const LETTERS = ["A", "B", "C", "D"];
  (chapter.questions ?? []).forEach((q, i) => {
    const target = pattern[i];
    if (q.ans === target) return;
    const byLetter = { A: q.a, B: q.b, C: q.c, D: q.d };
    const others = LETTERS.filter((k) => k !== q.ans);
    const slots = LETTERS.filter((k) => k !== target);
    // new letter -> old letter. The same map is applied to the Punjabi
    // options so the two languages keep identical option order.
    const map = { [target]: q.ans };
    slots.forEach((k, j) => (map[k] = others[j]));
    q.a = byLetter[map.A];
    q.b = byLetter[map.B];
    q.c = byLetter[map.C];
    q.d = byLetter[map.D];
    if (q.pa) {
      const [text, pa, pb, pc, pd, why] = q.pa;
      const paByLetter = { A: pa, B: pb, C: pc, D: pd };
      q.pa = [text, paByLetter[map.A], paByLetter[map.B], paByLetter[map.C], paByLetter[map.D], why];
    }
    q.ans = target;
  });
}

function validate(chapter, where) {
  for (const key of ["book", "chapter", "level", "quizTitle", "description"]) {
    if (!chapter[key] || !String(chapter[key]).trim())
      fail(where, `missing "${key}"`);
  }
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
  });
  const spread = Math.max(...Object.values(tally)) - Math.min(...Object.values(tally));
  if (spread > 1)
    fail(where, `correct answers too lopsided for 20 questions: ${JSON.stringify(tally)}`);
}

function rowsFor(chapter) {
  return chapter.questions.map((q, i) => ({
    class: "Class 9",
    subject: "Science",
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
    question_text_pa: q.pa?.[0] ?? "",
    option_a_pa: q.pa?.[1] ?? "",
    option_b_pa: q.pa?.[2] ?? "",
    option_c_pa: q.pa?.[3] ?? "",
    option_d_pa: q.pa?.[4] ?? "",
    explanation_pa: q.pa?.[5] ?? "",
  }));
}

const chapters = [];
for (const file of DATA_FILES) {
  const mod = await import(`./${file}`);
  chapters.push(...(mod.default ?? mod.chapters));
}

// --- Punjabi overlays -----------------------------------------------------
const PA_FILES = fs
  .readdirSync(HERE)
  .filter((f) => /^pa_.*\.mjs$/.test(f))
  .sort();

const GURMUKHI = /[\u0A00-\u0A7F]/;
const paByChapter = new Map();
for (const file of PA_FILES) {
  const mod = await import(`./${file}`);
  const pa = mod.default ?? mod.pa;
  if (!pa?.chapter || !Array.isArray(pa.entries)) {
    fail(file, 'must default-export { chapter, entries }');
    continue;
  }
  paByChapter.set(pa.chapter, { file, entries: pa.entries });
}

const LEVEL_ORDER = ["easy", "medium", "hard"];
const byChapterName = new Map();
for (const ch of chapters) {
  if (!byChapterName.has(ch.chapter)) byChapterName.set(ch.chapter, []);
  byChapterName.get(ch.chapter).push(ch);
}

for (const [name, list] of byChapterName) {
  const overlay = paByChapter.get(name);
  if (!overlay) {
    fail(`[${name}]`, 'no Punjabi overlay (pa_*.mjs) — every chapter must be translated');
    continue;
  }
  const flat = LEVEL_ORDER.flatMap(
    (lvl) => list.find((c) => c.level === lvl)?.questions ?? []
  );
  if (flat.length !== overlay.entries.length) {
    fail(
      `[${name}] ${overlay.file}`,
      `has ${overlay.entries.length} entries for ${flat.length} questions`
    );
    continue;
  }
  flat.forEach((q, i) => {
    const e = overlay.entries[i];
    if (!Array.isArray(e) || e.length !== 6) {
      fail(`[${name}] ${overlay.file} Q${i + 1}`, 'entry must be [text, a, b, c, d, why]');
      return;
    }
    const strings = e.map((s) => String(s ?? '').trim());
    if (strings.some((s) => !s)) {
      fail(`[${name}] ${overlay.file} Q${i + 1}`, 'empty Punjabi string');
      return;
    }
    if (!GURMUKHI.test(strings[0])) {
      fail(`[${name}] ${overlay.file} Q${i + 1}`, 'Punjabi question text has no Gurmukhi letters');
      return;
    }
    q.pa = strings;
  });
}

const seenFiles = new Map();
for (const ch of chapters)
  normalize(ch, `[${ch.chapter} | ${ch.level ?? "?"}]`);
for (const ch of chapters) validate(ch, `[${ch.chapter} | ${ch.level ?? "?"}]`);
if (errors.length) {
  console.error(`\nVALIDATION FAILED (${errors.length}):\n- ${errors.join("\n- ")}\n`);
  process.exit(1);
}

const WIDTHS = {
  class: 10,
  subject: 12,
  chapter: 40,
  quiz_title: 72,
  quiz_description: 70,
  duration_minutes: 9,
  question_order: 9,
  question_text: 70,
  correct_answer: 9,
  explanation: 70,
};

for (const ch of chapters) {
  const name = `class9_science_${slugify(ch.chapter)}_${ch.level}.xlsx`;
  if (seenFiles.has(name)) {
    console.error(`Duplicate workbook name: ${name} (${ch.chapter} / ${ch.level})`);
    process.exit(1);
  }
  seenFiles.set(name, ch.chapter);

  const wb = xlsx.utils.book_new();
  const ws = xlsx.utils.json_to_sheet(rowsFor(ch), { header: COLUMNS });
  ws["!cols"] = COLUMNS.map((c) => ({ wch: WIDTHS[c] ?? 32 }));
  xlsx.utils.book_append_sheet(wb, ws, "Quiz Questions");

  const out = path.join(OUT_DIR, name);
  const buf = xlsx.write(wb, { type: "buffer", bookType: "xlsx" });
  fs.writeFileSync(out, buf);
  console.log(`wrote ${path.relative(process.cwd(), out)}  (${ch.level}, 20 questions)`);
}

console.log(
  `\n${chapters.length} quizzes (${chapters.length / 3} chapters × 3 levels), ` +
    `${chapters.length * 20} questions written.`
);
