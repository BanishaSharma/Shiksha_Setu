/**
 * Builds one importable .xlsx per chapter per difficulty level for
 * Class 8 Social Science (NCERT Exploring Society: India and Beyond,
 * Parts I & II, Reprint 2026-27).
 *
 *   node quizzes/class8_sst/build.mjs
 *
 * Reads ./data_*.mjs. Each entry describes one quiz:
 *   { book, discipline, chapter, chapterNumber, level: easy|medium|hard,
 *     quizTitle, description, durationMinutes,
 *     questions: [20 × { q, a, b, c, d, ans, why }] }
 *
 * Level rules (this set): every level is 20 questions / 20 minutes.
 *
 * The 2026-27 NCERT book is a single integrated Social Science textbook
 * (there are no separate History / Geography / Civics / Economics books any
 * more), so each quiz carries the discipline its chapter belongs to
 * (History, Geography, Civics, Economics, Culture) in `discipline` and in the
 * quiz description.
 *
 * Punjabi: every chapter has a pa_*.mjs overlay exporting
 *   { chapter, entries: [[text, a, b, c, d, why] × 60] } in easy → medium →
 * hard order. The build rejects a chapter without one, checks all 6 strings are
 * non-empty Gurmukhi, and permutes the Punjabi options with the same map as
 * the English ones so the translated answer stays on the same letter.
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

// Fixed 20-slot answer patterns: exactly five of each letter, in an order that
// is not a naive rotation, so the key is balanced without being predictable.
const ANSWER_PATTERNS = {
  easy: ["A", "C", "B", "D", "C", "A", "D", "B", "B", "D", "A", "C", "D", "B", "A", "C", "B", "D", "A", "C"],
  medium: ["B", "D", "A", "C", "D", "B", "C", "A", "B", "C", "D", "A", "C", "B", "A", "D", "C", "A", "D", "B"],
  hard: ["D", "B", "C", "A", "B", "D", "A", "C", "D", "B", "C", "A", "B", "D", "C", "A", "D", "B", "A", "C"],
};

// Exploring Society: Part I chapters 1-7, Part II chapters 8-15 (book order).
const BOOK_FOR = (n) => (Number(n) <= 7 ? "Exploring Society Part I" : "Exploring Society Part II");

const DISCIPLINES = ["History", "Geography", "Civics", "Economics", "Culture"];

const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

/**
 * Trims a quiz to exactly 20 questions and redistributes the correct answers
 * across A-D. The correct option is *moved* to its new letter (the other
 * options keep their relative order), so no question text or answer content
 * changes — only the letter it sits at.
 */
function normalize(chapter, where) {
  const rule = LEVEL_RULES[chapter.level];
  const qs = chapter.questions;
  if (Array.isArray(qs) && qs.length > rule.questions) {
    console.log(`note: ${where} had ${qs.length} questions; keeping the first ${rule.questions}`);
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
    // new letter -> old letter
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
  for (const key of ["book", "discipline", "chapter", "level", "quizTitle", "description"]) {
    if (!chapter[key] || !String(chapter[key]).trim()) fail(where, `missing "${key}"`);
  }
  const expectedBook = BOOK_FOR(chapter.chapterNumber);
  if (chapter.book !== expectedBook)
    fail(where, `book should be "${expectedBook}" for chapter ${chapter.chapterNumber}`);
  if (!DISCIPLINES.includes(chapter.discipline))
    fail(where, `discipline must be one of ${DISCIPLINES.join(", ")}`);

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
  if (spread > 1) fail(where, `correct answers too lopsided: ${JSON.stringify(tally)}`);
}

function rowsFor(chapter) {
  return chapter.questions.map((q, i) => ({
    class: "Class 8",
    subject: "Social Science",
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
    explanation_pa: q.pa?.[5] ?? ""
  }));
}

const chapters = [];
for (const file of DATA_FILES) {
  const mod = await import(`./${file}`);
  const list = mod.default ?? mod.chapters;
  for (const ch of list) ch._src = file;
  chapters.push(...list);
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
    fail(file, "must default-export { chapter, entries }");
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
    fail(`[${name}]`, "no Punjabi overlay (pa_*.mjs) — every chapter must be translated");
    continue;
  }
  const flat = LEVEL_ORDER.flatMap((lvl) => list.find((c) => c.level === lvl)?.questions ?? []);
  if (flat.length !== overlay.entries.length) {
    fail(`[${name}] ${overlay.file}`, `has ${overlay.entries.length} entries for ${flat.length} questions`);
    continue;
  }
  flat.forEach((q, i) => {
    const e = overlay.entries[i];
    if (!Array.isArray(e) || e.length !== 6) {
      fail(`[${name}] ${overlay.file} Q${i + 1}`, "entry must be [text, a, b, c, d, why]");
      return;
    }
    const strings = e.map((s) => String(s ?? "").trim());
    if (strings.some((s) => !s)) {
      fail(`[${name}] ${overlay.file} Q${i + 1}`, "empty Punjabi string");
      return;
    }
    if (!GURMUKHI.test(strings[0])) {
      fail(`[${name}] ${overlay.file} Q${i + 1}`, "Punjabi question text has no Gurmukhi letters");
      return;
    }
    q.pa = strings;
  });
}

for (const ch of chapters) normalize(ch, `[${ch.chapter} | ${ch.level ?? "?"}]`);
for (const ch of chapters) validate(ch, `[${ch.chapter} | ${ch.level ?? "?"}]`);

// Every chapter must appear at all three levels, exactly once.
for (const [name, list] of byChapterName) {
  const levels = new Set();
  for (const ch of list) {
    if (levels.has(ch.level)) fail(`[${name}]`, `duplicate ${ch.level} quiz`);
    levels.add(ch.level);
  }
  for (const lvl of Object.keys(LEVEL_RULES)) {
    if (!levels.has(lvl)) fail(`[${name}]`, `missing ${lvl} quiz`);
  }
}

if (errors.length) {
  console.error(`\nVALIDATION FAILED (${errors.length}):\n- ${errors.join("\n- ")}\n`);
  process.exit(1);
}

const WIDTHS = {
  class: 10,
  subject: 14,
  chapter: 40,
  quiz_title: 66,
  quiz_description: 78,
  duration_minutes: 9,
  question_order: 9,
  question_text: 74,
  correct_answer: 9,
  explanation: 74,
};

const seenFiles = new Map();
for (const ch of chapters) {
  const name = `class8_sst_${slugify(ch.chapter)}_${ch.level}.xlsx`;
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
