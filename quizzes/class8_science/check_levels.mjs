/**
 * Quick structural check for the medium/hard level files (used while writing
 * them; build.mjs is the authoritative validator).
 *
 *   node quizzes/class8_science/check_levels.mjs
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const files = fs.readdirSync(HERE).filter((f) => /^data_.*_levels\.mjs$/.test(f)).sort();
const paFiles = fs.readdirSync(HERE).filter((f) => /^pa_.*_levels\.mjs$/.test(f)).sort();
const GURMUKHI = /[\u0A00-\u0A7F]/;

const problems = [];
const paByChapter = new Map();
for (const f of paFiles) {
  const pa = (await import(`./${f}`)).default;
  if (!pa?.chapter) problems.push(`${f}: no chapter`);
  else paByChapter.set(pa.chapter, { f, pa });
}

for (const f of files) {
  const list = (await import(`./${f}`)).default;
  if (!Array.isArray(list) || list.length !== 2) {
    problems.push(`${f}: expected array of 2 quizzes, got ${list?.length}`);
    continue;
  }
  const overlay = paByChapter.get(list[0].chapter);
  if (!overlay) { problems.push(`${f}: no pa overlay for "${list[0].chapter}"`); continue; }
  for (const q of list) {
    const lvl = q.level;
    const paList = lvl === "medium" ? overlay.pa.medium : overlay.pa.hard;
    if (q.questions?.length !== 20) problems.push(`${f} ${lvl}: ${q.questions?.length} questions`);
    if (!paList) { problems.push(`${f} ${lvl}: overlay has no ${lvl}`); continue; }
    if (paList.length !== q.questions.length) problems.push(`${f} ${lvl}: pa ${paList.length} vs ${q.questions.length}`);
    q.questions.forEach((x, i) => {
      for (const k of ["q", "a", "b", "c", "d", "ans", "why"]) if (!x[k]) problems.push(`${f} ${lvl} Q${i + 1}: empty ${k}`);
      if (new Set([x.a, x.b, x.c, x.d].map((s) => String(s).toLowerCase())).size !== 4) problems.push(`${f} ${lvl} Q${i + 1}: duplicate options`);
      const e = paList[i];
      if (!Array.isArray(e) || e.length !== 6) problems.push(`${f} ${lvl} Q${i + 1}: pa entry not 6 items`);
      else if (e.some((s) => !String(s ?? "").trim())) problems.push(`${f} ${lvl} Q${i + 1}: empty pa string`);
      else if (!GURMUKHI.test(e[0])) problems.push(`${f} ${lvl} Q${i + 1}: pa question not Gurmukhi`);
    });
  }
}
console.log(`${files.length} level files, ${paFiles.length} pa level files, ${problems.length} problem(s)`);
if (problems.length) console.log(problems.slice(0, 40).join("\n"));
