// Dumps a compact index of every existing English question so levels can be split.
//   node quizzes/class10_english/inventory.mjs
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const files = fs.readdirSync(HERE).filter((f) => /^data_/.test(f)).sort();

let out = "";
for (const f of files) {
  const mod = await import(`./${f}`);
  for (const ch of mod.default) {
    out += `\n## ${ch.chapter}  (${ch.questions.length}q)\n`;
    ch.questions.forEach((q, i) => {
      out += `${String(i).padStart(2, "0")} [${q.ans}] ${q.q.replace(/\s+/g, " ").slice(0, 110)}\n`;
    });
  }
}
fs.writeFileSync(path.join(HERE, "inventory.txt"), out);
console.log(`wrote inventory.txt (${out.split("\n").length} lines)`);
