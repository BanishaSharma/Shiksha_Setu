# Week 2 : Batch Excel (.xlsx) Question Bank Ingestion & Header Normalization

# Excel Parser Hardening

## Error:

Teacher dashboard failed silently or threw uncaught exceptions when importing NCERT question spreadsheets:

> TypeError: Cannot read properties of undefined (reading 'toString')
> at parseQuizSheet (excel.service.ts:42)

## Relevant Context

The spreadsheet parser expected rigid column headers (`Question`, `A`, `B`, `C`, `D`, `Answer`). However, teacher-created spreadsheets contained varied bilingual headers (`Question / ਪ੍ਰਸ਼ਨ`, `Option A`, `Correct Option`, or extra whitespace):

``` typescript
const rawQuestion = row['Question'];
const optionA = row['A'].toString();
```

## Key Observation

Variations in teacher input formats, non-string cell values, and trailing empty spreadsheet rows caused index lookups to return `undefined`, crashing the parser.

## Solution

Implemented fuzzy header normalization and row-level schema validation before executing an atomic database transaction:

``` typescript
const normalizeHeader = (h: string) => h.toLowerCase().trim().replace(/[^a-z0-9]/g, '');

// Row-level schema validation with bilingual fallback
const stem = row['question'] || row['questionprashan'] || row['stem'];
const correctKey = (row['answer'] || row['correctoption'] || '').toString().trim().toUpperCase();

if (!['A', 'B', 'C', 'D'].includes(correctKey)) {
  diagnostics.push({ row: rowIdx, error: `Invalid correct option '${correctKey}'. Must be A, B, C, or D.` });
}
```

**Because**

Normalizing cell headers and validating rows before executing a SQL transaction (`BEGIN ... COMMIT / ROLLBACK`) guarantees that malformed rows produce actionable diagnostic reports for teachers, and prevents corrupted or partial quiz records from entering the database.
