// Splits the existing 20-question Science chapter banks into the EASY and
// MEDIUM levelled quizzes.
//
//   node quizzes/class10_science/make_levels.mjs
//
// EASY_INDEXES[chapter] lists the 10 indices (into the source chapter's
// questions array) that form the easy quiz; the remaining 10 form the medium
// quiz. The hard quiz is authored by hand in level_sci_hard.mjs.
//
// Writes ./level_sci_easy.mjs and ./level_sci_medium.mjs.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));

const EASY_INDEXES = {
  "Chemical Reactions and Equations": [2, 3, 4, 5, 10, 12, 13, 14, 17, 19],
  "Acids, Bases and Salts": [0, 1, 2, 3, 6, 7, 8, 9, 11, 18],
  "Metals and Non-metals": [0, 2, 4, 6, 7, 11, 12, 15, 16, 18],
  "Carbon and its Compounds": [0, 1, 2, 3, 4, 5, 6, 11, 16, 17],
  "Life Processes": [1, 2, 3, 4, 5, 6, 13, 14, 15, 16],
  "Control and Coordination": [0, 1, 3, 4, 5, 6, 7, 9, 12, 15],
  "How do Organisms Reproduce?": [0, 3, 4, 5, 6, 7, 13, 15, 18, 19],
  Heredity: [1, 2, 3, 6, 7, 11, 12, 13, 15, 18],
  "Light - Reflection and Refraction": [0, 1, 2, 3, 4, 5, 6, 10, 11, 12],
  "The Human Eye and the Colourful World": [0, 1, 2, 3, 4, 5, 6, 7, 11, 12],
  Electricity: [0, 1, 2, 3, 4, 5, 6, 11, 12, 13],
  "Magnetic Effects of Electric Current": [0, 1, 2, 3, 4, 5, 6, 8, 9, 10],
  "Our Environment": [0, 1, 2, 4, 6, 7, 8, 9, 11, 17],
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
  qs.map((q) => `      { q: ${JSON.stringify(q.q)}, a: ${JSON.stringify(q.a)}, b: ${JSON.stringify(q.b)}, c: ${JSON.stringify(q.c)}, d: ${JSON.stringify(q.d)}, ans: ${JSON.stringify(q.ans)}, why: ${JSON.stringify(q.why)} }`).join(",\n");

const errors = [];
for (const level of ["easy", "medium"]) {
  const rule = LEVEL_RULES[level];
  const out = [
    "// Class 10 Science — NCERT Science (Reprint 2026-27) — " + level.toUpperCase() + " level.",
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
    const easy = easyIdx.map((i) => all[i]);
    const medium = all.filter((_, i) => !easyIdx.includes(i));
    if (easy.some((q) => !q)) errors.push(`${ch.chapter}: index out of range`);
    if (medium.length !== 10) errors.push(`${ch.chapter}: medium set has ${medium.length} questions`);
    const qs = level === "easy" ? easy : medium;
    const base = String(ch.quizTitle).replace(/\s*Quiz$/, "");
    out.push(
      "  {",
      `    book: ${JSON.stringify(ch.book ?? "Science")},`,
      `    chapter: ${JSON.stringify(ch.chapter)},`,
      `    level: ${JSON.stringify(level)},`,
      `    quizTitle: ${JSON.stringify(`${base} ${rule.suffix}`)},`,
      `    description: ${JSON.stringify(`${rule.note} ${ch.description}`)},`,
      `    durationMinutes: ${rule.minutes},`,
      "    questions: [",
      qdump(qs),
      "    ],",
      "  },",
    );
  }
  out.push("];", "");
  if (errors.length) {
    console.error("ERRORS:\n- " + errors.join("\n- "));
    process.exit(1);
  }
  const target = path.join(HERE, `level_sci_${level}.mjs`);
  fs.writeFileSync(target, out.join("\n"));
  console.log(`wrote ${path.relative(process.cwd(), target)}  (${sources.length} chapters × 10)`);
}
