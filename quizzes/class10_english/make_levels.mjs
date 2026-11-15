// Splits the existing 20-question English chapter banks into the EASY and
// MEDIUM levelled quizzes.
//
//   node quizzes/class10_english/make_levels.mjs
//
// EASY_INDEXES[chapter] lists the 10 indices (into the source chapter's
// questions array, first 20 only) that form the easy quiz — direct recall of
// plot, names, numbers and plain word meanings. The other 10 form the medium
// quiz — inference, theme, technique and vocabulary in context. The hard quiz
// is authored by hand in level_eng_hard_*.mjs.
//
// Writes ./level_eng_easy.mjs and ./level_eng_medium.mjs.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));

const EASY_INDEXES = {
  // First Flight — poems
  "Dust of Snow": [0, 1, 2, 3, 5, 10, 11, 12, 13, 15],
  "Fire and Ice": [0, 2, 3, 4, 8, 9, 10, 12, 13, 15],
  "A Tiger in the Zoo": [0, 1, 2, 3, 4, 6, 7, 9, 10, 15],
  "How to Tell Wild Animals": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  "The Ball Poem": [0, 1, 2, 3, 7, 9, 12, 14, 15, 17],
  "Amanda!": [0, 1, 3, 4, 5, 6, 7, 8, 9, 16],
  "The Trees": [0, 1, 2, 3, 5, 6, 7, 11, 15, 19],
  Fog: [0, 1, 2, 3, 4, 5, 6, 8, 9, 12],
  "The Tale of Custard the Dragon": [0, 1, 2, 3, 4, 5, 6, 9, 11, 18],
  "For Anne Gregory": [0, 1, 2, 3, 4, 6, 7, 8, 9, 10],
  // First Flight — prose
  "A Letter to God": [0, 1, 2, 3, 4, 5, 7, 8, 9, 19],
  "Nelson Mandela: Long Walk to Freedom": [0, 1, 2, 3, 4, 5, 6, 10, 14, 19],
  "Two Stories about Flying": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  "From the Diary of Anne Frank": [2, 3, 5, 6, 7, 8, 9, 10, 15, 17],
  "Glimpses of India": [0, 1, 2, 3, 4, 5, 6, 7, 10, 19],
  "Mijbil the Otter": [0, 2, 3, 4, 5, 6, 7, 8, 9, 18],
  "Madam Rides the Bus": [0, 1, 2, 3, 4, 5, 6, 7, 8, 10],
  "The Sermon at Benares": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  "The Proposal": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  // Footprints Without Feet
  "A Triumph of Surgery": [0, 1, 2, 3, 4, 5, 6, 8, 9, 16],
  "The Thief's Story": [0, 1, 2, 3, 5, 6, 7, 8, 9, 10],
  "The Midnight Visitor": [0, 3, 4, 5, 6, 7, 9, 10, 13, 16],
  "A Question of Trust": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  "Footprints without Feet": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  "The Making of a Scientist": [0, 3, 4, 5, 6, 7, 8, 9, 10, 13],
  "The Necklace": [0, 1, 2, 4, 5, 6, 8, 9, 10, 14],
  Bholi: [0, 1, 2, 3, 4, 5, 6, 7, 8, 15],
  "The Book That Saved the Earth": [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
};

const LEVEL_RULES = {
  easy: { minutes: 15, suffix: "(Easy Level)", note: "Foundation level — 10 questions, 15 minutes." },
  medium: { minutes: 15, suffix: "(Medium Level)", note: "Intermediate level — 10 questions, 15 minutes." },
};

const sources = [];
for (const f of fs.readdirSync(HERE).filter((f) => /^data_/.test(f)).sort()) {
  const mod = await import(`./${f}`);
  sources.push(...(mod.default ?? []));
}

const qdump = (qs) =>
  qs
    .map(
      (q) =>
        `      { q: ${JSON.stringify(q.q)}, a: ${JSON.stringify(q.a)}, b: ${JSON.stringify(q.b)}, c: ${JSON.stringify(q.c)}, d: ${JSON.stringify(q.d)}, ans: ${JSON.stringify(q.ans)}, why: ${JSON.stringify(q.why)} }`
    )
    .join(",\n");

const errors = [];
for (const level of ["easy", "medium"]) {
  const rule = LEVEL_RULES[level];
  const out = [
    "// Class 10 English — NCERT First Flight / Footprints Without Feet (Reprint 2026-27) — " +
      level.toUpperCase() +
      " level.",
    "// 10 questions / " + rule.minutes + " minutes per chapter.",
    "// Generated from the verified chapter banks by make_levels.mjs — edit that, not this.",
    "",
    "export default [",
  ];
  for (const ch of sources) {
    const easyIdx = EASY_INDEXES[ch.chapter];
    if (!easyIdx) {
      errors.push(`no easy-index list for chapter "${ch.chapter}"`);
      continue;
    }
    if (new Set(easyIdx).size !== 10) errors.push(`${ch.chapter}: easy index list is not 10 unique entries`);
    const all = ch.questions.slice(0, 20);
    if (easyIdx.some((i) => i > 19)) errors.push(`${ch.chapter}: easy index out of first-20 range`);
    const easy = easyIdx.map((i) => all[i]);
    const medium = all.filter((_, i) => !easyIdx.includes(i));
    if (easy.some((q) => !q)) errors.push(`${ch.chapter}: index out of range`);
    if (medium.length !== 10) errors.push(`${ch.chapter}: medium set has ${medium.length} questions`);
    const qs = level === "easy" ? easy : medium;
    const base = String(ch.quizTitle).replace(/\s*Quiz$/, "");
    out.push(
      "  {",
      `    book: ${JSON.stringify(ch.book)},`,
      `    section: ${JSON.stringify(ch.section)},`,
      `    chapter: ${JSON.stringify(ch.chapter)},`,
      `    level: ${JSON.stringify(level)},`,
      `    quizTitle: ${JSON.stringify(`${base} ${rule.suffix}`)},`,
      `    description: ${JSON.stringify(`${rule.note} ${ch.description}`)},`,
      `    durationMinutes: ${rule.minutes},`,
      "    questions: [",
      qdump(qs),
      "    ],",
      "  },"
    );
  }
  out.push("];", "");
  if (errors.length) {
    console.error("ERRORS:\n- " + errors.join("\n- "));
    process.exit(1);
  }
  const target = path.join(HERE, `level_eng_${level}.mjs`);
  fs.writeFileSync(target, out.join("\n"));
  console.log(`wrote ${path.relative(process.cwd(), target)}  (${sources.length} chapters × 10)`);
}