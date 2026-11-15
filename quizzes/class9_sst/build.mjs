/**
 * Builds one importable .xlsx per chapter per difficulty level for
 * Class 9 Social Science (NCERT Understanding Society: India and Beyond,
 * Part 1 (2026) and Part 2 (2026)).
 *
 *   node quizzes/class9_sst/build.mjs
 *
 * This set is grouped by discipline — History, Geography, Civics
 * (Political Science) and Economics — which the NCERT book prints as section
 * headings inside its two parts. The discipline is carried in the chapter name
 * ("Geography: Oceans and Life"), in `discipline`, and in the quiz description,
 * and the seeder creates chapters in discipline order so the students' chapter
 * list is grouped too.
 *
 * Every chapter file exports one object:
 *   { book, discipline, chapter, chapterTitle, chapterNumber, quizzes }
 * where `quizzes` holds easy / medium / hard, 20 questions each, 20 minutes.
 *
 * Punjabi: each question carries an inline `pa` array
 *   [text, a, b, c, d, why]
 * in the same option order as the English strings, so normalize() can move the
 * correct answer's letter in both languages together.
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

const LEVELS = ["easy", "medium", "hard"];
const LEVEL_LABEL = { easy: "Easy", medium: "Medium", hard: "Hard" };
const LEVEL_FOCUS = {
  easy: "Recall and identify key terms, people, places and processes",
  medium: "Apply the concepts, explain processes and compare cases",
  hard: "Analyse, evaluate and solve multi-step or source-based problems",
};
const QUESTIONS = 20;
const MINUTES = 20;
const EXPECTED_CHAPTERS = 15;

const DISCIPLINES = ["Introduction", "Geography", "History", "Civics", "Economics"];
const BOOKS = ["Part I", "Part II"];

// Fixed 20-slot answer patterns: exactly five of each letter, in an order that
// is not a naive rotation, so the key is balanced without being predictable.
const ANSWER_PATTERNS = {
  easy: ["A", "C", "B", "D", "C", "A", "D", "B", "B", "D", "A", "C", "D", "B", "A", "C", "B", "D", "A", "C"],
  medium: ["B", "D", "A", "C", "D", "B", "C", "A", "B", "C", "D", "A", "C", "B", "A", "D", "C", "A", "D", "B"],
  hard: ["D", "B", "C", "A", "B", "D", "A", "C", "D", "B", "C", "A", "B", "D", "C", "A", "D", "B", "A", "C"],
};

const GURMUKHI = /[\u0A00-\u0A7F]/;
const slugify = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

const errors = [];
const fail = (where, msg) => errors.push(`${where}: ${msg}`);

/**
 * Trims a quiz to exactly 20 questions and spreads the correct answers A-D.
 * The correct option is *moved* to its new letter (the other options keep their
 * relative order) in English and Punjabi together, so no content changes.
 */
function normalize(level, questions, where) {
  if (questions.length > QUESTIONS) {
    console.log(`note: ${where} had ${questions.length} questions; keeping the first ${QUESTIONS}`);
    questions.length = QUESTIONS;
  }
  const pattern = ANSWER_PATTERNS[level];
  const LETTERS = ["A", "B", "C", "D"];
  questions.forEach((q, i) => {
    const target = pattern[i];
    if (q.ans === target) return;
    const byLetter = { A: q.a, B: q.b, C: q.c, D: q.d };
    const others = LETTERS.filter((k) => k !== q.ans);
    const slots = LETTERS.filter((k) => k !== target);
    const map = { [target]: q.ans };
    slots.forEach((k, j) => (map[k] = others[j]));
    q.a = byLetter[map.A];
    q.b = byLetter[map.B];
    q.c = byLetter[map.C];
    q.d = byLetter[map.D];
    const [text, pa, pb, pc, pd, why] = q.pa;
    const paByLetter = { A: pa, B: pb, C: pc, D: pd };
    q.pa = [text, paByLetter[map.A], paByLetter[map.B], paByLetter[map.C], paByLetter[map.D], why];
    q.ans = target;
  });
}

function validateQuestion(q, at) {
  for (const k of ["q", "a", "b", "c", "d", "ans", "why"]) {
    if (!q[k] || !String(q[k]).trim()) fail(at, `empty "${k}"`);
  }
  if (!/^[ABCD]$/.test(q.ans)) fail(at, `answer must be A-D, got "${q.ans}"`);
  const opts = [q.a, q.b, q.c, q.d].map((o) => String(o ?? "").trim().toLowerCase());
  if (new Set(opts).size !== 4) fail(at, "options are not four distinct values");
  if (/\boption [A-D]\b/i.test(String(q.why)))
    fail(at, `explanation references an option letter: "${q.why}"`);

  if (!Array.isArray(q.pa) || q.pa.length !== 6) {
    fail(at, "missing inline Punjabi `pa` array of [text, a, b, c, d, why]");
    return;
  }
  const strings = q.pa.map((s) => String(s ?? "").trim());
  if (strings.some((s) => !s)) {
    fail(at, "empty Punjabi string");
    return;
  }
  if (!GURMUKHI.test(strings[0])) fail(at, "Punjabi question text has no Gurmukhi letters");
}

function validateChapter(ch, where) {
  for (const key of ["book", "discipline", "chapter", "chapterTitle", "chapterNumber"]) {
    if (!ch[key] || !String(ch[key]).trim()) fail(where, `missing "${key}"`);
  }
  if (!BOOKS.includes(ch.book)) fail(where, `book must be one of ${BOOKS.join(", ")}`);
  if (!DISCIPLINES.includes(ch.discipline))
    fail(where, `discipline must be one of ${DISCIPLINES.join(", ")}`);
  if (!String(ch.chapter).startsWith(`${ch.discipline}:`))
    fail(where, `chapter name must start with "${ch.discipline}:" so it groups by discipline`);
  const maxChapter = ch.book === "Part I" ? 9 : 15;
  if (Number(ch.chapterNumber) < 1 || Number(ch.chapterNumber) > maxChapter)
    fail(where, `chapterNumber must be between 1 and ${maxChapter} for ${ch.book}`);

  const seenInChapter = new Map();
  for (const level of LEVELS) {
    const qs = ch.quizzes?.[level];
    const at = `${where} | ${level}`;
    if (!Array.isArray(qs) || qs.length !== QUESTIONS) {
      fail(at, `expected exactly ${QUESTIONS} questions, got ${qs?.length ?? 0}`);
      continue;
    }
    const tally = { A: 0, B: 0, C: 0, D: 0 };
    qs.forEach((q, i) => {
      const qat = `${at} Q${i + 1}`;
      validateQuestion(q, qat);
      if (/^[ABCD]$/.test(q.ans)) tally[q.ans]++;
      const key = String(q.q).trim().toLowerCase();
      if (seenInChapter.has(key)) fail(qat, `duplicates ${seenInChapter.get(key)} in the same chapter`);
      else seenInChapter.set(key, qat);
    });
    const spread = Math.max(...Object.values(tally)) - Math.min(...Object.values(tally));
    if (spread > 1) fail(at, `correct answers too lopsided: ${JSON.stringify(tally)}`);
  }
  for (const level of Object.keys(ch.quizzes ?? {})) {
    if (!LEVELS.includes(level)) fail(where, `unknown level "${level}"`);
  }
  for (const level of LEVELS) {
    if (!ch.quizzes?.[level]) fail(where, `missing ${level} quiz`);
  }
}

function rowsFor(ch, level) {
  const title = `Class 9 Social Science: ${ch.chapterTitle} (${LEVEL_LABEL[level]} Level)`;
  const description =
    `NCERT Class 9 Understanding Society: India and Beyond, ${ch.book}, ` +
    `Chapter ${ch.chapterNumber} — ${ch.chapterTitle} (${ch.discipline}). ` +
    `${LEVEL_FOCUS[level]}. (20 questions, 20 minutes)`;
  return ch.quizzes[level].map((q, i) => ({
    class: "Class 9",
    subject: "Social Science",
    chapter: ch.chapter,
    quiz_title: title,
    quiz_description: description,
    duration_minutes: MINUTES,
    question_order: i + 1,
    question_text: q.q,
    option_a: q.a,
    option_b: q.b,
    option_c: q.c,
    option_d: q.d,
    correct_answer: q.ans,
    explanation: q.why,
    question_text_pa: q.pa[0],
    option_a_pa: q.pa[1],
    option_b_pa: q.pa[2],
    option_c_pa: q.pa[3],
    option_d_pa: q.pa[4],
    explanation_pa: q.pa[5],
  }));
}

const chapters = [];
for (const file of DATA_FILES) {
  const mod = await import(`./${file}`);
  const ch = mod.default ?? mod.chapter;
  if (!ch || typeof ch !== "object") {
    fail(file, "must default-export one chapter object");
    continue;
  }
  ch._src = file;
  chapters.push(ch);
}

if (chapters.length > EXPECTED_CHAPTERS) {
  fail("chapters", `expected at most ${EXPECTED_CHAPTERS} chapter files, found ${chapters.length}`);
}
if (chapters.length < EXPECTED_CHAPTERS) {
  console.warn(
    `warning: only ${chapters.length} of ${EXPECTED_CHAPTERS} chapters are present; ` +
      "building the chapters that exist."
  );
}

const seenNames = new Set();
for (const ch of chapters) {
  if (seenNames.has(ch.chapter)) fail(ch._src, `duplicate chapter name "${ch.chapter}"`);
  seenNames.add(ch.chapter);
  // normalize() first: it trims to 20 and spreads the answer letters, and the
  // validation below checks that balanced result.
  for (const level of LEVELS) {
    if (Array.isArray(ch.quizzes?.[level])) normalize(level, ch.quizzes[level], `[${ch.chapter} | ${level}]`);
  }
  validateChapter(ch, `[${ch.chapter}]`);
}

if (errors.length) {
  console.error(`\nVALIDATION FAILED (${errors.length}):\n- ${errors.join("\n- ")}\n`);
  process.exit(1);
}

const WIDTHS = {
  class: 10,
  subject: 14,
  chapter: 46,
  quiz_title: 70,
  quiz_description: 96,
  duration_minutes: 9,
  question_order: 9,
  question_text: 74,
  correct_answer: 9,
  explanation: 74,
};

const written = [];
for (const ch of chapters) {
  for (const level of LEVELS) {
    const name = `class9_sst_${slugify(ch.chapterTitle)}_${level}.xlsx`;
    if (written.includes(name)) {
      console.error(`Duplicate workbook name: ${name}`);
      process.exit(1);
    }
    const wb = xlsx.utils.book_new();
    const ws = xlsx.utils.json_to_sheet(rowsFor(ch, level), { header: COLUMNS });
    ws["!cols"] = COLUMNS.map((c) => ({ wch: WIDTHS[c] ?? 32 }));
    xlsx.utils.book_append_sheet(wb, ws, "Quiz Questions");

    const out = path.join(OUT_DIR, name);
    fs.writeFileSync(out, xlsx.write(wb, { type: "buffer", bookType: "xlsx" }));
    written.push(name);
    console.log(`wrote ${path.relative(process.cwd(), out)}  (${level}, 20 questions)`);
  }
}

const byDiscipline = {};
for (const ch of chapters) byDiscipline[ch.discipline] = (byDiscipline[ch.discipline] ?? 0) + 1;
console.log(
  `\n${chapters.length} chapters, ${written.length} quizzes, ${written.length * QUESTIONS} questions written.`
);
console.log(
  "by discipline: " +
    Object.entries(byDiscipline)
      .map(([d, n]) => `${d} ${n}`)
      .join(", ")
);
