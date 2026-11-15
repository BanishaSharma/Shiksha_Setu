/**
 * ShikshaSetu Platform — Verification Suite for:
 * 1. Excel Quiz Import & Export (Template, Samples, Parsing, Multi-quiz grouping, Explanations, Punjabi)
 * 2. Complete Chapter-wise Quizzes across Classes 8, 9, and 10
 * 3. Gurmukhi Punjabi Unicode & Bilingual Integrity
 */

import pg from "../code/quiz-backend/node_modules/pg/lib/index.js";
import dotenv from "../code/quiz-backend/node_modules/dotenv/lib/main.js";
import * as xlsx from "../code/quiz-backend/node_modules/xlsx/xlsx.mjs";
import fs from "fs";
import path from "path";

dotenv.config({ path: "../code/quiz-backend/.env" });

const BASE_URL = process.env.API_BASE_URL || "http://localhost:5000";
const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  ✅ PASS: ${message}`);
    passed++;
  } else {
    console.error(`  ❌ FAIL: ${message}`);
    failed++;
  }
}

async function runVerification() {
  console.log("\n==================================================================");
  console.log("SHIKSHASETU — EXCEL IMPORT, CURRICULUM QUIZZES & PUNJABI VERIFICATION");
  console.log("==================================================================\n");

  // 1. Teacher Authentication
  console.log("--- TEST 1: Teacher Authentication ---");
  const teacherLogin = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "harpreet.math@punjab.gov.in", password: "Password@123" })
  });
  const teacherJson = await teacherLogin.json();
  assert(teacherLogin.status === 200 && teacherJson.data?.token, "Teacher (Harpreet Kaur) authenticated successfully");
  const teacherToken = teacherJson.data?.token;

  // 2. Download Official Template
  console.log("\n--- TEST 2: Official Excel Template Generation ---");
  const tplRes = await fetch(`${BASE_URL}/api/teacher/quizzes/template-excel`, {
    headers: { Authorization: `Bearer ${teacherToken}` }
  });
  assert(tplRes.status === 200, "Teacher downloads official quiz template with HTTP 200");
  const tplBuffer = Buffer.from(await tplRes.arrayBuffer());
  const tplWorkbook = xlsx.read(tplBuffer, { type: "buffer" });
  assert(tplWorkbook.SheetNames.includes("Quiz Questions"), "Template contains 'Quiz Questions' sheet");
  assert(tplWorkbook.SheetNames.includes("Instructions & Guide"), "Template contains 'Instructions & Guide' sheet");

  // Verify explanation columns exist in template
  const tplSheet = tplWorkbook.Sheets["Quiz Questions"];
  const tplRows = xlsx.utils.sheet_to_json(tplSheet);
  assert(tplRows.length >= 3, "Template contains pre-filled sample questions");
  assert(tplRows[0].explanation && tplRows[0].explanation_pa, "Template includes explanation and explanation_pa in Gurmukhi");

  // 3. Download Sample Quizzes
  console.log("\n--- TEST 3: Sample Quizzes Downloads ---");
  for (const level of ["easy", "medium", "hard", "class8-science", "class9-math", "class10-science"]) {
    const sRes = await fetch(`${BASE_URL}/api/teacher/quizzes/sample-excel/${level}`, {
      headers: { Authorization: `Bearer ${teacherToken}` }
    });
    assert(sRes.status === 200, `Sample quiz '${level}' downloaded successfully (HTTP 200)`);
  }

  // 4. Excel Import with Explanations & Gurmukhi Punjabi
  console.log("\n--- TEST 4: Excel Quiz Import with Explanations & Gurmukhi ---");
  // Build a test workbook in memory
  const testQuizRows = [
    {
      class: "Class 8",
      subject: "Science",
      chapter: "Force and Pressure",
      quiz_title: "Automated Excel Import Verification Quiz",
      quiz_description: "Testing automated spreadsheet ingestion with explanations and Gurmukhi script",
      duration_minutes: 15,
      question_order: 1,
      question_text: "What is the force exerted by the earth to pull objects towards itself called?",
      option_a: "Gravitational force",
      option_b: "Magnetic force",
      option_c: "Friction",
      option_d: "Electrostatic force",
      correct_answer: "A",
      explanation: "Gravity is an attractive force exerted by the earth on all bodies.",
      question_text_pa: "ਧਰਤੀ ਦੁਆਰਾ ਵਸਤੂਆਂ ਨੂੰ ਆਪਣੇ ਵੱਲ ਖਿੱਚਣ ਵਾਲੇ ਬਲ ਨੂੰ ਕੀ ਕਹਿੰਦੇ ਹਨ?",
      option_a_pa: "ਗੁਰੂਤਾਕਰਸ਼ਣ ਬਲ",
      option_b_pa: "ਚੁੰਬਕੀ ਬਲ",
      option_c_pa: "ਰਗੜ ਬਲ",
      option_d_pa: "ਸਥਿਰ ਬਿਜਲਈ ਬਲ",
      explanation_pa: "ਗੁਰੂਤਾ ਬਲ ਧਰਤੀ ਦੁਆਰਾ ਸਾਰੀਆਂ ਵਸਤੂਆਂ 'ਤੇ ਲਗਾਇਆ ਜਾਣ ਵਾਲਾ ਖਿੱਚ ਬਲ ਹੈ।"
    },
    {
      class: "Class 8",
      subject: "Science",
      chapter: "Force and Pressure",
      quiz_title: "Automated Excel Import Verification Quiz",
      quiz_description: "Testing automated spreadsheet ingestion with explanations and Gurmukhi script",
      duration_minutes: 15,
      question_order: 2,
      question_text: "Liquids exert pressure on the walls of their container:",
      option_a: "Only at the top",
      option_b: "In all directions equally at the same depth",
      option_c: "Only downwards",
      option_d: "No pressure is exerted",
      correct_answer: "B",
      explanation: "Liquid pressure increases with depth and acts equally in all lateral directions at a given depth.",
      question_text_pa: "ਤਰਲ ਪਦਾਰਥ ਬਰਤਨ ਦੀਆਂ ਕੰਧਾਂ 'ਤੇ ਦਬਾਅ ਕਿਵੇਂ ਪਾਉਂਦੇ ਹਨ?",
      option_a_pa: "ਸਿਰਫ਼ ਉੱਪਰਲੇ ਪਾਸੇ",
      option_b_pa: "ਇੱਕੋ ਡੂੰਘਾਈ 'ਤੇ ਸਾਰੀਆਂ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਬਰਾਬਰ",
      option_c_pa: "ਸਿਰਫ਼ ਹੇਠਾਂ ਵੱਲ",
      option_d_pa: "ਕੋਈ ਦਬਾਅ ਨਹੀਂ ਪਾਉਂਦੇ",
      explanation_pa: "ਤਰਲ ਪਦਾਰਥ ਕਿਸੇ ਨਿਸ਼ਚਿਤ ਡੂੰਘਾਈ 'ਤੇ ਸਾਰੀਆਂ ਦਿਸ਼ਾਵਾਂ ਵਿੱਚ ਇਕਸਾਰ ਦਬਾਅ ਪਾਉਂਦੇ ਹਨ।"
    }
  ];

  const testWb = xlsx.utils.book_new();
  const testWs = xlsx.utils.json_to_sheet(testQuizRows);
  xlsx.utils.book_append_sheet(testWb, testWs, "Questions");
  const testBuffer = xlsx.write(testWb, { type: "buffer", bookType: "xlsx" });

  // Use multipart form-data to upload
  const boundary = "----WebKitFormBoundary" + Math.random().toString(36).substring(2);
  const multipartBody = Buffer.concat([
    Buffer.from(`--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="test_quiz.xlsx"\r\nContent-Type: application/vnd.openxmlformats-officedocument.spreadsheetml.sheet\r\n\r\n`),
    testBuffer,
    Buffer.from(`\r\n--${boundary}--\r\n`)
  ]);

  const uploadRes = await fetch(`${BASE_URL}/api/teacher/quizzes/import-excel`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${teacherToken}`,
      "Content-Type": `multipart/form-data; boundary=${boundary}`
    },
    body: multipartBody
  });

  const uploadJson = await uploadRes.json();
  assert(uploadRes.status === 201 && uploadJson.success, "Excel quiz imported successfully (HTTP 201)");
  assert(uploadJson.data?.questionCount === 2, "Exact question count (2) imported");
  assert(uploadJson.data?.quizId > 0, `Quiz created with ID: ${uploadJson.data?.quizId}`);
  const importedQuizId = uploadJson.data?.quizId;

  // 5. Verify Ingested Questions & Explanations in Database
  console.log("\n--- TEST 5: Verify Stored Questions, Explanations & Punjabi Characters ---");
  const dbQ = await pool.query(
    "SELECT question_text, question_text_pa, explanation, explanation_pa FROM questions WHERE quiz_id = $1 ORDER BY question_order",
    [importedQuizId]
  );
  assert(dbQ.rows.length === 2, "Database contains 2 questions for imported quiz");
  assert(dbQ.rows[0].explanation.includes("Gravity is an attractive force"), "English explanation stored accurately");
  assert(dbQ.rows[0].explanation_pa.includes("ਗੁਰੂਤਾ ਬਲ"), "Punjabi explanation stored in authentic Gurmukhi script");
  assert(dbQ.rows[0].question_text_pa.includes("ਧਰਤੀ ਦੁਆਰਾ"), "Punjabi question text preserved with Unicode integrity");

  // 6. Complete Curriculum Coverage Check across Classes 8, 9, 10
  console.log("\n--- TEST 6: Complete Curriculum Coverage (Classes 8, 9, 10) ---");
  const classRows = await pool.query(`
    SELECT 
      c.name AS class_name, 
      s.name AS subject_name, 
      ch.name AS chapter_name,
      COUNT(DISTINCT q.id) AS quiz_count,
      COUNT(qu.id) AS question_count
    FROM classes c
    JOIN subjects s ON s.class_id = c.id
    JOIN chapters ch ON ch.subject_id = s.id
    LEFT JOIN quizzes q ON q.chapter_id = ch.id AND q.status = 'published'
    LEFT JOIN questions qu ON qu.quiz_id = q.id
    GROUP BY c.id, c.name, s.id, s.name, ch.id, ch.name
    ORDER BY c.id, s.id, ch.id;
  `);

  let allChaptersHaveQuizzes = true;
  for (const row of classRows.rows) {
    const hasQuizzes = parseInt(row.quiz_count) > 0;
    const hasQuestions = parseInt(row.question_count) > 0;
    if (!hasQuizzes || !hasQuestions) {
      allChaptersHaveQuizzes = false;
      console.error(`  ❌ MISSING: [${row.class_name}] ${row.subject_name} -> ${row.chapter_name} (Quizzes: ${row.quiz_count}, Qs: ${row.question_count})`);
    }
  }
  assert(allChaptersHaveQuizzes, `All ${classRows.rows.length} chapters across Classes 8, 9, and 10 have published quizzes with questions`);

  // 7. Student Quiz Experience & Scoring with Explanations
  console.log("\n--- TEST 7: Student Quiz Execution & Explanation Delivery ---");
  const studentLogin = await fetch(`${BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: "gurleen.class8@punjab.gov.in", password: "Password@123" })
  });
  const studentJson = await studentLogin.json();
  assert(studentLogin.status === 200 && studentJson.data?.token, "Class 8 student (Gurleen Kaur) authenticated");
  const studentToken = studentJson.data?.token;

  // Student fetches imported quiz questions
  const questionsRes = await fetch(`${BASE_URL}/api/quizzes/${importedQuizId}/questions`, {
    headers: { Authorization: `Bearer ${studentToken}` }
  });
  const questionsJson = await questionsRes.json();
  assert(questionsRes.status === 200, "Student fetches quiz questions");
  assert(questionsJson.data[0].questionTextPa && questionsJson.data[0].optionAPa, "Questions contain Gurmukhi Punjabi options for student");
  assert(!questionsJson.data[0].correctAnswer, "Security check: correct answers NOT leaked before submission");
  assert(!questionsJson.data[0].explanation, "Security check: explanations NOT leaked before submission");

  // Student submits answers
  const qList = questionsJson.data;
  const submitRes = await fetch(`${BASE_URL}/api/quizzes/${importedQuizId}/submit`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${studentToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      answers: [
        { questionId: qList[0].id, selectedAnswer: "A" }, // Correct
        { questionId: qList[1].id, selectedAnswer: "B" }  // Correct
      ]
    })
  });
  const submitJson = await submitRes.json();
  assert((submitRes.status === 201 || submitRes.status === 200) && submitJson.success, "Student submitted quiz attempt successfully (HTTP 201 Created)");
  assert(submitJson.data?.score === 2 && submitJson.data?.percentage === 100, "Server accurately scored attempt (2/2, 100%)");
  assert(submitJson.data?.results[0]?.explanation, "Server delivered English explanation after submission");
  assert(submitJson.data?.results[0]?.explanationPa, "Server delivered Gurmukhi Punjabi explanation after submission");

  // Clean up the temporary test quiz
  await pool.query("DELETE FROM questions WHERE quiz_id = $1", [importedQuizId]);
  await pool.query("DELETE FROM quiz_attempts WHERE quiz_id = $1", [importedQuizId]);
  await pool.query("DELETE FROM quizzes WHERE id = $1", [importedQuizId]);

  console.log("\n==================================================================");
  console.log(`SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log("==================================================================\n");

  await pool.end();
  if (failed > 0) process.exit(1);
}

runVerification().catch(err => {
  console.error("Verification failed with error:", err);
  process.exit(1);
});
