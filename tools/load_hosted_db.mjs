/**
 * Copies the local ShikshaSetu database into a hosted PostgreSQL instance
 * (Neon, Supabase, RDS ...).
 *
 *   1. create the schema on the target:  DATABASE_URL=<target> npm run db:migrate
 *   2. copy the data:                    node tools/load_hosted_db.mjs
 *
 * Source comes from code/quiz-backend/.env (PGHOST/PGUSER/... or DATABASE_URL).
 * Target comes from TARGET_DATABASE_URL, so the local settings are never
 * overwritten and the two connections stay separate.
 *
 * Tables are copied in foreign-key order and existing rows are left alone
 * (ON CONFLICT DO NOTHING), so the script is safe to re-run.
 */
import path from "node:path";
import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
import dotenv from "../code/quiz-backend/node_modules/dotenv/lib/main.js";

const ROOT = path.resolve(import.meta.dirname, "..");
dotenv.config({ path: path.join(ROOT, "code/quiz-backend/.env"), quiet: true });

const sourceConfig = process.env.DATABASE_URL_LOCAL
  ? { connectionString: process.env.DATABASE_URL_LOCAL }
  : process.env.PGHOST
    ? {
        host: process.env.PGHOST,
        port: Number(process.env.PGPORT || 5432),
        user: process.env.PGUSER,
        password: process.env.PGPASSWORD,
        database: process.env.PGDATABASE
      }
    : { connectionString: process.env.DATABASE_URL };

// DATABASE_URL is only used as the target when the source comes from PGHOST/
// PGDATABASE, so a .env holding just the hosted URL works out of the box.
const targetUrl =
  process.env.TARGET_DATABASE_URL || process.env.DATABASE_URL_TARGET || process.env.DATABASE_URL;
if (!targetUrl) {
  console.error("TARGET_DATABASE_URL is not set (the hosted database connection string).");
  process.exit(1);
}

const source = new pg.Client(sourceConfig);
const target = new pg.Client({ connectionString: targetUrl, max: 2 });
await source.connect();
await target.connect();

const LABEL = "source";
const lab = (c) => (c === source ? LABEL : "target");

async function listTables(client) {
  const { rows } = await client.query(
    `select table_name from information_schema.tables
      where table_schema = 'public' and table_type = 'BASE TABLE'
        and table_name not in ('schema_migrations')`
  );
  return rows.map((r) => r.table_name);
}

async function fkEdges(client, tables) {
  const { rows } = await client.query(
    `select tc.table_name as child, ccu.table_name as parent
       from information_schema.table_constraints tc
       join information_schema.constraint_column_usage ccu on ccu.constraint_name = tc.constraint_name
      where tc.constraint_type = 'FOREIGN KEY' and tc.table_schema = 'public'`
  );
  return rows.filter((r) => tables.includes(r.child) && tables.includes(r.parent));
}

/** Parents before children, so inserts never hit a missing foreign key. */
function orderTables(tables, edges) {
  const parents = new Map(tables.map((t) => [t, new Set()]));
  for (const { child, parent } of edges) {
    if (child !== parent) parents.get(child).add(parent);
  }
  const ordered = [];
  const seen = new Set();
  const visit = (t, stack = new Set()) => {
    if (seen.has(t) || stack.has(t)) return;
    stack.add(t);
    for (const p of parents.get(t)) visit(p, stack);
    seen.add(t);
    ordered.push(t);
  };
  tables.forEach((t) => visit(t));
  return ordered;
}

const quote = (id) => '"' + id.replace(/"/g, '""') + '"';

const sourceTables = await listTables(source);
const targetTables = new Set(await listTables(target));
const missing = sourceTables.filter((t) => !targetTables.has(t));
if (missing.length) {
  console.error(
    `Target is missing ${missing.length} table(s): ${missing.join(", ")}.\n` +
      "Run the migrations against the target first: DATABASE_URL=<target> npm run db:migrate"
  );
  await source.end();
  await target.end();
  process.exit(1);
}

const ordered = orderTables(sourceTables, await fkEdges(source, sourceTables));
console.log(`Target: ${new URL(targetUrl).host}${new URL(targetUrl).pathname}`);
console.log(`Copying ${ordered.length} tables in dependency order...\n`);

let copied = 0;
const summary = [];

for (const table of ordered) {
  const { rows, fields } = await source.query(`select * from ${quote(table)}`);
  if (rows.length === 0) {
    summary.push([table, 0, 0]);
    continue;
  }
  const columns = fields.map((f) => f.name);
  const columnList = columns.map(quote).join(", ");

  // Multi-row inserts: one round trip per batch instead of one per row. The
  // hosted database is usually far away, so round-trip count dominates.
  const BATCH = Math.max(1, Math.min(200, Math.floor(30000 / columns.length)));
  const serialize = (v) =>
    v !== null && typeof v === "object" && !(v instanceof Date) && !Buffer.isBuffer(v)
      ? JSON.stringify(v)
      : v;

  let inserted = 0;
  for (let i = 0; i < rows.length; i += BATCH) {
    const chunk = rows.slice(i, i + BATCH);
    const params = [];
    const tuples = chunk.map(
      (row) =>
        "(" +
        columns
          .map((c) => {
            params.push(serialize(row[c]));
            return `$${params.length}`;
          })
          .join(", ") +
        ")"
    );
    const sql =
      `insert into ${quote(table)} (${columnList}) values ${tuples.join(", ")} on conflict do nothing`;
    try {
      const res = await target.query(sql, params);
      inserted += res.rowCount ?? 0;
    } catch (err) {
      console.error(`\nFailed on ${table}: ${err.message}`);
      console.error(`Rows ${i + 1}-${i + chunk.length} of the table failed.`);
      await source.end();
      await target.end();
      process.exit(1);
    }
    process.stdout.write(`\r  ${table}: ${Math.min(i + BATCH, rows.length)}/${rows.length}   `);
  }
  copied += inserted;
  summary.push([table, rows.length, inserted]);
  process.stdout.write(`\r  ${table}: ${inserted}/${rows.length} inserted            \n`);
}

// Keep sequences ahead of the copied ids so new inserts do not collide.
for (const table of ordered) {
  const hasId = await source.query(
    `select 1 from information_schema.columns
      where table_schema='public' and table_name=$1 and column_name='id' limit 1`,
    [table]
  );
  if (hasId.rowCount === 0) continue;
  try {
    await target.query(
      `select setval(pg_get_serial_sequence($1, 'id'),
                     greatest((select coalesce(max(id), 1) from ${quote(table)}), 1))`,
      [table]
    );
  } catch {
    /* table has no serial id */
  }
}

const counts = [];
for (const table of ordered) {
  const { rows } = await target.query(`select count(*)::int n from ${quote(table)}`);
  counts.push(`${table}=${rows[0].n}`);
}

console.log(`\nInserted ${copied} rows.`);
console.log("Target counts: " + counts.join(", "));

const check = async (client, table) => (await client.query(`select count(*)::int n from ${quote(table)}`)).rows[0].n;
for (const table of ["users", "quizzes", "questions"]) {
  if (!ordered.includes(table)) continue;
  const [a, b] = [await check(source, table), await check(target, table)];
  console.log(`  ${table}: source ${a} / target ${b} ${a === b ? "OK" : "MISMATCH"}`);
}

await source.end();
await target.end();
