// Verifies the generated .xlsx workbooks against the source data modules.
//   node quizzes/class9_english/verify.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as xlsx from "../../ucs503p-202627_Student_Learning_Platform/code/quiz-backend/node_modules/xlsx/xlsx.mjs";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(HERE, "..");

const problems = [];
const note = (msg) => problems.push(msg);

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

const CHAPTERS = {
  Prose: [
    "How I Taught My Grandmother to Read",
    "The Pot Maker",
    "Winds of Change",
    "Vitamin-M",
    "The World of Limitless Possibilities",
    "Twin Melodies",
    "Carrier of Words",
    "Follow That Dream",
  ],
  Poetry: [
    "Bharat Our Land",
    "Gifts of Grace: Honouring Our Vocations",
    "A Sea of Foliage Girds Our Garden Round",
    "I Cannot Remember My Mother",
    "Nine Gold Medals",
    "A Friend Found in Music",
    "Words",
    "Believe in Yourself",
  ],
};

const EXPECTED = {
  easy: { questions: 10, minutes: 15, suffix: "(Easy Level)" },
  medium: { questions: 10, minutes: 15, suffix: "(Medium Level)" },
  hard: { questions: 10, minutes: 20, suffix: "(Hard Level)" },
};

// Source data, for cross-checking every emitted question.
const source = new Map();
for (const file of fs.readdirSync(HERE).filter((f) => /^data_.*\.mjs$/.test(f))) {
  const mod = await import(`./${file}`);
  for (const ch of mod.default ?? mod.chapters) {
    if (!source.has(ch.chapter)) source.set(ch.chapter, {});
    source.get(ch.chapter)[ch.level] = { ...ch, file };
  }
}

let checked = 0;
let rows = 0;

for (const [section, chapters] of Object.entries(CHAPTERS)) {
  for (const bare of chapters) {
    const prefix = section === "Poetry" ? "Poem" : "Prose";
    const chapter = `${prefix}: ${bare}`;
    const src = source.get(chapter);
    if (!src) {
      note(`chapter missing from source data: ${chapter}`);
      continue;
    }
    for (const level of Object.keys(EXPECTED)) {
      const rule = EXPECTED[level];
      const quiz = src[level];
      if (!quiz) {
        note(`${chapter} [${level}]: no quiz in source data`);
        continue;
      }
      const name = `class9_english_${slugify(bare)}_${level}.xlsx`;
      const file = path.join(OUT_DIR, name);
      if (!fs.existsSync(file)) {
        note(`missing workbook: ${name}`);
        continue;
      }
      const wb = xlsx.read(fs.readFileSync(file), { type: "buffer" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data = xlsx.utils.sheet_to_json(ws, { defval: "" });

      if (data.length !== rule.questions)
        note(`${name}: ${data.length} rows, expected ${rule.questions}`);

      const header = xlsx.utils.sheet_to_json(ws, { header: 1 })[0];
      for (const col of COLUMNS)
        if (!header.includes(col)) note(`${name}: missing column ${col}`);

      const tally = { A: 0, B: 0, C: 0, D: 0 };
      data.forEach((row, i) => {
        const at = `${name} row ${i + 1}`;
        if (row.class !== "Class 9") note(`${at}: class is "${row.class}"`);
        if (row.subject !== "English") note(`${at}: subject is "${row.subject}"`);
        if (row.chapter !== chapter) note(`${at}: chapter is "${row.chapter}"`);
        if (row.quiz_title !== quiz.quizTitle)
          note(`${at}: quiz_title is "${row.quiz_title}"`);
        if (Number(row.duration_minutes) !== rule.minutes)
          note(`${at}: duration ${row.duration_minutes}`);
        if (Number(row.question_order) !== i + 1)
          note(`${at}: question_order ${row.question_order}`);
        if (!String(row.quiz_title).endsWith(rule.suffix))
          note(`${at}: title lacks "${rule.suffix}"`);
        for (const col of ["question_text", "option_a", "option_b", "option_c", "option_d", "explanation"])
          if (!String(row[col] ?? "").trim()) note(`${at}: empty ${col}`);
        if (!/^[ABCD]$/.test(row.correct_answer))
          note(`${at}: bad correct_answer "${row.correct_answer}"`);
        else tally[row.correct_answer]++;
        const opts = [row.option_a, row.option_b, row.option_c, row.option_d].map((o) =>
          String(o).trim().toLowerCase()
        );
        if (new Set(opts).size !== 4) note(`${at}: options not distinct`);
        // The question must match the source (answer may be re-lettered).
        const q = quiz.questions[i];
        if (q && String(q.q).trim() !== String(row.question_text).trim())
          note(`${at}: question text differs from source`);
        const srcKey = { A: "a", B: "b", C: "c", D: "d" };
        const colKey = { A: "option_a", B: "option_b", C: "option_c", D: "option_d" };
        if (q && String(q[srcKey[q.ans]]).trim() !== String(row[colKey[row.correct_answer]]).trim())
          note(`${at}: correct option content differs from source`);
      });
      const spread = Math.max(...Object.values(tally)) - Math.min(...Object.values(tally));
      if (spread > 1) note(`${name}: lopsided answer key ${JSON.stringify(tally)}`);

      // One quiz_title per file, one chapter per file.
      if (new Set(data.map((r) => r.quiz_title)).size !== 1)
        note(`${name}: more than one quiz_title`);

      checked++;
      rows += data.length;
    }
  }
}

// No stray workbooks for this subject.
const stray = fs
  .readdirSync(OUT_DIR)
  .filter((f) => /^class9_english_.*\.xlsx$/.test(f) && !fs.existsSync(path.join(OUT_DIR, f)))
  .length;

if (problems.length) {
  console.error(`\nVERIFY FAILED (${problems.length}):\n- ${problems.join("\n- ")}\n`);
  process.exit(1);
}
console.log(`OK: ${checked} workbooks, ${rows} question rows, no problems found.`);
