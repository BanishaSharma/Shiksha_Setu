import fs from "node:fs";
import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
const env = Object.fromEntries(
  fs.readFileSync("../code/quiz-backend/.env", "utf8").split(/\r?\n/).filter((l) => l.includes("=")).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]),
);
const c = new pg.Client({ host: env.PGHOST, port: +env.PGPORT, user: env.PGUSER, password: env.PGPASSWORD, database: env.PGDATABASE });
await c.connect();
for (const t of ["quizzes", "questions", "chapters", "subjects"]) {
  const r = await c.query(
    "select column_name, data_type from information_schema.columns where table_name = $1 order by ordinal_position",
    [t],
  );
  console.log("==", t, "==");
  console.log(r.rows.map((x) => x.column_name + ":" + x.data_type).join(", "));
}
await c.end();
