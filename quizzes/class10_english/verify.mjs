// Verifies the generated .xlsx workbooks against the source data modules.
//   node quizzes/class10_english/verify.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as xlsx from "../../ucs503p-202627_Student_Learning_Platform/code/quiz-backend/node_modules/xlsx/xlsx.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(HERE, "..");

const problems = [];
const fail = (msg) => problems.push(msg);

// Rebuild the expected chapter list exactly like build.mjs does.
const ANSWER_PATTERN = [
  "C", "A", "D", "B", "B", "D", "A", "C", "D", "A",
  "B", "C", "A", "C", "B", "D", "B", "A", "C", "D",
];
const files = fs.readdirSync(HERE).filter((f) => /^data_.*\.mjs$/.test(f)).sort();
const chapters = [];
for (const f of files) chapters.push(...(await import(`./${f}`)).default);

const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "");
const HEADER = [
  "class", "subject", "chapter", "quiz_title", "quiz_description",
  "duration_minutes", "question_order", "question_text",
  "option_a", "option_b", "option_c", "option_d",
  "correct_answer", "explanation",
];

let checked = 0;
for (const ch of chapters) {
  const file = path.join(OUT_DIR, `class10_english_${slugify(ch.chapter)}.xlsx`);
  if (!fs.existsSync(file)) { fail(`missing workbook: ${file}`); continue; }
  // The ESM build of xlsx has no fs binding, so hand it a buffer.
  const wb = xlsx.read(fs.readFileSync(file), { type: "buffer" });
  const rows = xlsx.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
  const label = ch.chapter;
  if (rows.length !== 20) fail(`${label}: workbook has ${rows.length} rows, expected 20`);

  // Expected (post-normalisation) questions from the source modules.
  const expected = ch.questions.slice(0, 20);
  const tally = { A: 0, B: 0, C: 0, D: 0 };

  rows.forEach((r, i) => {
    const at = `${label} row ${i + 1}`;
    const keys = Object.keys(r);
    for (const h of HEADER) if (!keys.includes(h)) fail(`${at}: missing column "${h}"`);
    const src = expected[i];
    if (r.question_text !== src.q) fail(`${at}: question text mismatch`);
    if (Number(r.question_order) !== i + 1) fail(`${at}: question_order is ${r.question_order}`);
    if (r.class !== "Class 10" || r.subject !== "English") fail(`${at}: class/subject wrong`);
    if (r.chapter !== ch.chapter) fail(`${at}: chapter "${r.chapter}" != "${ch.chapter}"`);
    if (r.quiz_title !== ch.quizTitle) fail(`${at}: quiz_title mismatch`);

    const opts = { A: r.option_a, B: r.option_b, C: r.option_c, D: r.option_d };
    const ans = r.correct_answer;
    if (!/^[ABCD]$/.test(ans)) fail(`${at}: bad correct_answer "${ans}"`);
    else tally[ans]++;

    // Content preservation: option sets must match the source, and the
    // letter in correct_answer must point at the source's correct option.
    const srcOpts = [src.a, src.b, src.c, src.d].map((s) => String(s).trim());
    const gotOpts = [r.option_a, r.option_b, r.option_c, r.option_d].map((s) => String(s).trim());
    if (srcOpts.slice().sort().join("\u0000") !== gotOpts.slice().sort().join("\u0000"))
      fail(`${at}: option set changed`);
    const srcCorrect = String({ A: src.a, B: src.b, C: src.c, D: src.d }[src.ans]).trim();
    if (String(opts[ans] ?? "").trim() !== srcCorrect)
      fail(`${at}: answer letter points at wrong option (expected "${srcCorrect}")`);
    if (r.explanation !== src.why) fail(`${at}: explanation mismatch`);
    if (String(r.quiz_description).trim() !== ch.description) fail(`${at}: description mismatch`);
    if (Number(r.duration_minutes) !== (ch.durationMinutes ?? 20)) fail(`${at}: duration wrong`);
    checked++;
  });

  const spread = Math.max(...Object.values(tally)) - Math.min(...Object.values(tally));
  if (spread !== 0) fail(`${label}: answer key not balanced: ${JSON.stringify(tally)}`);
}

if (problems.length) {
  console.error(`\nVERIFY FAILED (${problems.length}):\n- ${problems.join("\n- ")}\n`);
  process.exit(1);
}
console.log(`OK: ${chapters.length} workbooks, ${checked} question rows verified.`);
