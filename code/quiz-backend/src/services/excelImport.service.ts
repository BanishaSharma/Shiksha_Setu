import * as xlsx from "xlsx";
import { getClient, query } from "../db/index.js";
import { createQuiz, createQuestion } from "../db/queries.js";
import { AppError } from "../middleware/errorHandler.js";

export interface ExcelImportResult {
  importedCount: number;
  questionCount: number;
  failedCount: number;
  errors: { row: number; reason: string }[];
  quizId?: number;
  quizIds?: number[];
  quizzesCreated?: number;
}

export interface ExcelImportOptions {
  chapterId?: number;
  title?: string;
  durationMinutes?: number;
}

/**
 * Normalizes all keys of an Excel row object by stripping non-alphanumerics,
 * converting to lowercase, and trimming string values.
 */
function normalizeRowKeys(rawRow: Record<string, any>): Record<string, any> {
  const norm: Record<string, any> = {};
  for (const [k, v] of Object.entries(rawRow)) {
    if (k == null) continue;
    const cleanKey = String(k).toLowerCase().replace(/[^a-z0-9]/g, "");
    norm[cleanKey] = typeof v === "string" ? v.trim() : v;
  }
  return norm;
}

/**
 * Helper to fetch a value from normalized row by testing multiple candidate keys.
 */
function getVal(row: Record<string, any>, ...keys: string[]): any {
  for (const k of keys) {
    const cleanK = k.toLowerCase().replace(/[^a-z0-9]/g, "");
    if (row[cleanK] !== undefined && row[cleanK] !== null && String(row[cleanK]).trim() !== "") {
      return row[cleanK];
    }
  }
  return undefined;
}

/**
 * Checks if a normalized row is completely blank (all values empty/null).
 */
function isRowEmpty(norm: Record<string, any>): boolean {
  for (const v of Object.values(norm)) {
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      return false;
    }
  }
  return true;
}

/**
 * Parses correct answer from various teacher formats:
 * - "A", "B", "C", "D" (case-insensitive)
 * - "1" -> "A", "2" -> "B", "3" -> "C", "4" -> "D"
 * - "Option A", "(A)", "A.", "A)"
 * - Matching the verbatim text of Option A, B, C, or D
 */
function parseCorrectAnswer(
  val: any,
  optA: string,
  optB: string,
  optC: string,
  optD: string
): "A" | "B" | "C" | "D" | null {
  if (val === undefined || val === null) return null;
  const raw = String(val).trim();
  const upper = raw.toUpperCase();

  if (
    upper === "A" ||
    upper === "1" ||
    upper === "(A)" ||
    upper === "OPTION A" ||
    upper.startsWith("A.") ||
    upper.startsWith("A)")
  ) {
    return "A";
  }
  if (
    upper === "B" ||
    upper === "2" ||
    upper === "(B)" ||
    upper === "OPTION B" ||
    upper.startsWith("B.") ||
    upper.startsWith("B)")
  ) {
    return "B";
  }
  if (
    upper === "C" ||
    upper === "3" ||
    upper === "(C)" ||
    upper === "OPTION C" ||
    upper.startsWith("C.") ||
    upper.startsWith("C)")
  ) {
    return "C";
  }
  if (
    upper === "D" ||
    upper === "4" ||
    upper === "(D)" ||
    upper === "OPTION D" ||
    upper.startsWith("D.") ||
    upper.startsWith("D)")
  ) {
    return "D";
  }

  // Match option text directly if teacher wrote option content
  const lower = raw.toLowerCase();
  if (optA && lower === optA.toLowerCase()) return "A";
  if (optB && lower === optB.toLowerCase()) return "B";
  if (optC && lower === optC.toLowerCase()) return "C";
  if (optD && lower === optD.toLowerCase()) return "D";

  return null;
}

/**
 * Generates an official downloadable Excel quiz template (.xlsx) with:
 * - Sheet 1: Pre-filled with sample Class 10 Real Numbers questions in English and Punjabi
 * - Sheet 2: Clear instructions and column documentation for teachers
 */
export function generateQuizExcelTemplate(): Buffer {
  const wb = xlsx.utils.book_new();

  const sampleQuestions = [
    {
      class: "Class 10",
      subject: "Mathematics",
      chapter: "Real Numbers",
      quiz_title: "Class 10 Mathematics: Real Numbers Practice Quiz",
      quiz_description: "NCERT Class 10 Chapter 1 Foundation Practice Questions",
      duration_minutes: 20,
      question_order: 1,
      question_text: "Which of the following is an irrational number?",
      option_a: "0",
      option_b: "2/3",
      option_c: "√5",
      option_d: "√9",
      correct_answer: "C",
      explanation: "A number is irrational if it cannot be expressed as p/q. √5 is not a perfect square, hence irrational.",
      question_text_pa: "ਹੇਠ ਲਿਖਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜੀ ਇੱਕ ਅਪਰਿਮੇਯ ਸੰਖਿਆ ਹੈ?",
      option_a_pa: "0",
      option_b_pa: "2/3",
      option_c_pa: "√5",
      option_d_pa: "√9",
      explanation_pa: "ਇੱਕ ਸੰਖਿਆ ਅਪਰਿਮੇਯ ਹੁੰਦੀ ਹੈ ਜੇ ਇਸਨੂੰ p/q ਦੇ ਰੂਪ ਵਿੱਚ ਨਾ ਲਿਖਿਆ ਜਾ ਸਕੇ। √5 ਪੂਰਨ ਵਰਗ ਨਹੀਂ ਹੈ, ਇਸ ਲਈ ਇਹ ਅਪਰਿਮੇਯ ਹੈ।"
    },
    {
      class: "Class 10",
      subject: "Mathematics",
      chapter: "Real Numbers",
      quiz_title: "Class 10 Mathematics: Real Numbers Practice Quiz",
      quiz_description: "NCERT Class 10 Chapter 1 Foundation Practice Questions",
      duration_minutes: 20,
      question_order: 2,
      question_text: "The prime factorisation of 140 is:",
      option_a: "2 × 5 × 7",
      option_b: "2² × 5 × 7",
      option_c: "2³ × 5",
      option_d: "2² × 7²",
      correct_answer: "B",
      explanation: "140 = 2 × 70 = 2 × 2 × 35 = 2² × 5 × 7.",
      question_text_pa: "140 ਦਾ ਅਭਾਜ ਗੁਣਨਖੰਡਨ ਕੀ ਹੈ?",
      option_a_pa: "2 × 5 × 7",
      option_b_pa: "2² × 5 × 7",
      option_c_pa: "2³ × 5",
      option_d_pa: "2² × 7²",
      explanation_pa: "140 = 2 × 70 = 2 × 2 × 35 = 2² × 5 × 7।"
    },
    {
      class: "Class 10",
      subject: "Mathematics",
      chapter: "Real Numbers",
      quiz_title: "Class 10 Mathematics: Real Numbers Practice Quiz",
      quiz_description: "NCERT Class 10 Chapter 1 Foundation Practice Questions",
      duration_minutes: 20,
      question_order: 3,
      question_text: "For any two positive integers a and b, which relation is always true?",
      option_a: "HCF(a, b) + LCM(a, b) = a + b",
      option_b: "HCF(a, b) × LCM(a, b) = a × b",
      option_c: "HCF(a, b) / LCM(a, b) = a / b",
      option_d: "HCF(a, b) - LCM(a, b) = a - b",
      correct_answer: "B",
      explanation: "Fundamental theorem: The product of HCF and LCM of two positive integers is equal to the product of the numbers.",
      question_text_pa: "ਕਿਸੀ ਵੀ ਦੋ ਧਨਾਤਮਕ ਸੰਪੂਰਨ ਸੰਖਿਆਵਾਂ a ਅਤੇ b ਲਈ ਹੇਠਾਂ ਦਿੱਤਿਆਂ ਵਿੱਚੋਂ ਕਿਹੜਾ ਸੰਬੰਧ ਹਮੇਸ਼ਾ ਸੱਚ ਹੈ?",
      option_a_pa: "HCF(a, b) + LCM(a, b) = a + b",
      option_b_pa: "HCF(a, b) × LCM(a, b) = a × b",
      option_c_pa: "HCF(a, b) / LCM(a, b) = a / b",
      option_d_pa: "HCF(a, b) - LCM(a, b) = a - b",
      explanation_pa: "ਮੁੱਖ ਨਿਯਮ: ਦੋ ਸੰਖਿਆਵਾਂ ਦੇ ਮ.ਸ.ਵ. (HCF) ਅਤੇ ਲ.ਸ.ਵ. (LCM) ਦਾ ਗੁਣਨਫਲ ਉਹਨਾਂ ਦੋਹਾਂ ਸੰਖਿਆਵਾਂ ਦੇ ਗੁਣਨਫਲ ਦੇ ਬਰਾਬਰ ਹੁੰਦਾ ਹੈ।"
    }
  ];

  const wsQuestions = xlsx.utils.json_to_sheet(sampleQuestions);
  wsQuestions["!cols"] = [
    { wch: 12 }, // class
    { wch: 15 }, // subject
    { wch: 16 }, // chapter
    { wch: 38 }, // quiz_title
    { wch: 40 }, // quiz_description
    { wch: 16 }, // duration_minutes
    { wch: 14 }, // question_order
    { wch: 48 }, // question_text
    { wch: 18 }, // option_a
    { wch: 18 }, // option_b
    { wch: 18 }, // option_c
    { wch: 18 }, // option_d
    { wch: 14 }, // correct_answer
    { wch: 45 }, // explanation
    { wch: 48 }, // question_text_pa
    { wch: 18 }, // option_a_pa
    { wch: 18 }, // option_b_pa
    { wch: 18 }, // option_c_pa
    { wch: 18 }, // option_d_pa
    { wch: 45 }  // explanation_pa
  ];
  xlsx.utils.book_append_sheet(wb, wsQuestions, "Quiz Questions");

  const guideRows = [
    { "Column Name": "class", "Requirement": "Optional", "Description": "Class name, e.g. 'Class 10'. Enables automatic class detection." },
    { "Column Name": "subject", "Requirement": "Optional", "Description": "Subject name, e.g. 'Mathematics'. Enables automatic subject detection." },
    { "Column Name": "chapter", "Requirement": "Optional", "Description": "Chapter name, e.g. 'Real Numbers'. Enables automatic chapter matching." },
    { "Column Name": "quiz_title", "Requirement": "Optional", "Description": "Title for the quiz. If omitted, will be auto-generated from chapter." },
    { "Column Name": "quiz_description", "Requirement": "Optional", "Description": "Brief syllabus or guidance notes for students." },
    { "Column Name": "duration_minutes", "Requirement": "Optional", "Description": "Quiz time limit in minutes (e.g. 15, 20, 30). Default: 15." },
    { "Column Name": "question_order", "Requirement": "Optional", "Description": "Sequence number of question (1, 2, 3...)." },
    { "Column Name": "question_text", "Requirement": "REQUIRED", "Description": "Question statement in English." },
    { "Column Name": "option_a", "Requirement": "REQUIRED", "Description": "Option A in English." },
    { "Column Name": "option_b", "Requirement": "REQUIRED", "Description": "Option B in English." },
    { "Column Name": "option_c", "Requirement": "REQUIRED", "Description": "Option C in English." },
    { "Column Name": "option_d", "Requirement": "REQUIRED", "Description": "Option D in English." },
    { "Column Name": "correct_answer", "Requirement": "REQUIRED", "Description": "Correct option: 'A', 'B', 'C', or 'D' (or 1, 2, 3, 4)." },
    { "Column Name": "explanation", "Requirement": "Optional", "Description": "Pedagogical solution explanation in English." },
    { "Column Name": "question_text_pa", "Requirement": "Optional", "Description": "Question statement in Punjabi (ਪੰਜਾਬੀ Gurmukhi)." },
    { "Column Name": "option_a_pa", "Requirement": "Optional", "Description": "Option A in Punjabi (ਪੰਜਾਬੀ Gurmukhi)." },
    { "Column Name": "option_b_pa", "Requirement": "Optional", "Description": "Option B in Punjabi (ਪੰਜਾਬੀ Gurmukhi)." },
    { "Column Name": "option_c_pa", "Requirement": "Optional", "Description": "Option C in Punjabi (ਪੰਜਾਬੀ Gurmukhi)." },
    { "Column Name": "option_d_pa", "Requirement": "Optional", "Description": "Option D in Punjabi (ਪੰਜਾਬੀ Gurmukhi)." },
    { "Column Name": "explanation_pa", "Requirement": "Optional", "Description": "Pedagogical solution explanation in Punjabi (ਪੰਜਾਬੀ Gurmukhi)." }
  ];

  const wsGuide = xlsx.utils.json_to_sheet(guideRows);
  wsGuide["!cols"] = [
    { wch: 22 },
    { wch: 14 },
    { wch: 65 }
  ];
  xlsx.utils.book_append_sheet(wb, wsGuide, "Instructions & Guide");

  return xlsx.write(wb, { type: "buffer", bookType: "xlsx" });
}

/**
 * Parses and transactionally imports quiz questions from an uploaded Excel file.
 */
export async function importQuestionsFromExcel(
  fileBuffer: Buffer,
  teacherUserId: number,
  fallbackOptions?: ExcelImportOptions
): Promise<ExcelImportResult> {
  const workbook = xlsx.read(fileBuffer, { type: "buffer" });
  const sheetName = workbook.SheetNames[0];
  if (!sheetName) {
    throw new AppError("The uploaded Excel workbook contains no sheets.", 400);
  }

  const sheet = workbook.Sheets[sheetName]!;
  const rawRows: Record<string, any>[] = xlsx.utils.sheet_to_json(sheet, { defval: "" });

  if (!rawRows || rawRows.length === 0) {
    throw new AppError("The Excel sheet is empty. Please add questions to import.", 400);
  }

  const errors: { row: number; reason: string }[] = [];
  const validRows: {
    chapterId: number;
    quizTitle: string;
    quizDescription: string | null;
    durationMinutes: number;
    questionText: string;
    optionA: string;
    optionB: string;
    optionC: string;
    optionD: string;
    correctAnswer: "A" | "B" | "C" | "D";
    questionOrder: number;
    explanation?: string;
    questionTextPa?: string;
    optionAPa?: string;
    optionBPa?: string;
    optionCPa?: string;
    optionDPa?: string;
    explanationPa?: string;
  }[] = [];

  // Pre-load all chapters with subject and class metadata for fast fuzzy/case-insensitive matching
  const chaptersLookup = await query<{
    chapterId: number;
    chapterName: string;
    subjectName: string;
    className: string;
  }>(`
    SELECT 
      ch.id AS "chapterId", 
      LOWER(ch.name) AS "chapterName", 
      LOWER(s.name) AS "subjectName", 
      LOWER(c.name) AS "className"
    FROM chapters ch
    JOIN subjects s ON ch.subject_id = s.id
    JOIN classes c ON s.class_id = c.id;
  `);

  for (let i = 0; i < rawRows.length; i++) {
    const rowNum = i + 2; // Row 1 is header, data starts at Row 2
    const rawRow = rawRows[i]!;
    const norm = normalizeRowKeys(rawRow);

    // Silently ignore empty rows
    if (isRowEmpty(norm)) {
      continue;
    }

    const className = String(getVal(norm, "class", "classname", "grade") || "").trim().toLowerCase();
    const subjectName = String(getVal(norm, "subject", "subjectname") || "").trim().toLowerCase();
    const chapterName = String(getVal(norm, "chapter", "chaptername", "topic") || "").trim().toLowerCase();
    const rawChapterId = getVal(norm, "chapterid", "chapter_id");
    const quizTitle = String(getVal(norm, "quiztitle", "quiz_title", "title", "name", "quizname") || "").trim();
    const quizDescription = String(getVal(norm, "quizdescription", "quiz_description", "description", "desc") || "").trim();
    const durationVal = getVal(norm, "durationminutes", "duration_minutes", "duration", "durationmins", "time");
    const questionOrderVal = getVal(norm, "questionorder", "question_order", "order", "qno", "srno", "sno");

    const questionText = String(getVal(norm, "questiontext", "question_text", "question", "questionen", "qtext") || "").trim();
    const optionA = String(getVal(norm, "optiona", "option_a", "opta", "choicea", "a") || "").trim();
    const optionB = String(getVal(norm, "optionb", "option_b", "optb", "choiceb", "b") || "").trim();
    const optionC = String(getVal(norm, "optionc", "option_c", "optc", "choicec", "c") || "").trim();
    const optionD = String(getVal(norm, "optiond", "option_d", "optd", "choiced", "d") || "").trim();

    const rawCorrect = getVal(norm, "correctanswer", "correct_answer", "correctoption", "answer", "correct", "ans");
    const parsedCorrect = parseCorrectAnswer(rawCorrect, optionA, optionB, optionC, optionD);

    const explanation = String(getVal(norm, "explanation", "explanationen", "explanation_en", "solution", "hint", "reason", "notes") || "").trim();
    const questionTextPa = String(getVal(norm, "questiontextpa", "question_text_pa", "questionpa", "question_pa", "questionpunjabi", "questiontextpunjabi") || "").trim();
    const optionAPa = String(getVal(norm, "optionapa", "option_a_pa", "optapa", "optionapunjabi") || "").trim();
    const optionBPa = String(getVal(norm, "optionbpa", "option_b_pa", "optbpa", "optionbpunjabi") || "").trim();
    const optionCPa = String(getVal(norm, "optioncpa", "option_c_pa", "optcpa", "optioncpunjabi") || "").trim();
    const optionDPa = String(getVal(norm, "optiondpa", "option_d_pa", "optdpa", "optiondpunjabi") || "").trim();
    const explanationPa = String(getVal(norm, "explanationpa", "explanation_pa", "explanationpunjabi", "vyakhya", "spashtikaran") || "").trim();

    if (!questionText) {
      errors.push({ row: rowNum, reason: "Missing question text" });
      continue;
    }
    if (!optionA || !optionB || !optionC || !optionD) {
      const missing: string[] = [];
      if (!optionA) missing.push("Option A");
      if (!optionB) missing.push("Option B");
      if (!optionC) missing.push("Option C");
      if (!optionD) missing.push("Option D");
      errors.push({ row: rowNum, reason: `Missing required options: ${missing.join(", ")}` });
      continue;
    }
    if (!parsedCorrect) {
      errors.push({
        row: rowNum,
        reason: `Invalid correct answer '${rawCorrect ?? "EMPTY"}'. Must be A, B, C, or D (or 1, 2, 3, 4)`
      });
      continue;
    }

    let targetChapterId: number | undefined;

    // 1. Explicit chapterId provided in fallback options or in row
    if (fallbackOptions?.chapterId && Number(fallbackOptions.chapterId) > 0) {
      targetChapterId = Number(fallbackOptions.chapterId);
    } else if (rawChapterId && Number(rawChapterId) > 0) {
      targetChapterId = Number(rawChapterId);
    }

    // 2. Auto-detect from chapter, subject, and class names
    if (!targetChapterId && chapterName) {
      const matchedChapter = chaptersLookup.rows.find((c) => {
        const matchChap = c.chapterName.includes(chapterName) || chapterName.includes(c.chapterName);
        if (className && subjectName) {
          const matchClass =
            c.className.includes(className) ||
            className.includes(c.className) ||
            c.className.replace(/[^0-9]/g, "") === className.replace(/[^0-9]/g, "");
          const matchSub = c.subjectName.includes(subjectName) || subjectName.includes(c.subjectName);
          return matchChap && matchClass && matchSub;
        }
        if (className) {
          const matchClass =
            c.className.includes(className) ||
            className.includes(c.className) ||
            c.className.replace(/[^0-9]/g, "") === className.replace(/[^0-9]/g, "");
          return matchChap && matchClass;
        }
        return matchChap;
      });

      if (matchedChapter) {
        targetChapterId = matchedChapter.chapterId;
      }
    }

    if (!targetChapterId) {
      errors.push({
        row: rowNum,
        reason: `Could not determine target chapter for question "${questionText.substring(0, 30)}...". Please select a chapter or specify 'chapter' in the spreadsheet.`
      });
      continue;
    }

    const matchedChapObj = chaptersLookup.rows.find((c) => c.chapterId === targetChapterId);
    const defaultTitle = matchedChapObj
      ? `${matchedChapObj.className.toUpperCase()} ${matchedChapObj.subjectName}: ${matchedChapObj.chapterName}`
      : "Imported Quiz";
    const resolvedTitle = quizTitle || fallbackOptions?.title || defaultTitle;
    const duration = Number(durationVal || fallbackOptions?.durationMinutes) || 15;
    const order = Number(questionOrderVal) || validRows.length + 1;

    validRows.push({
      chapterId: targetChapterId,
      quizTitle: resolvedTitle,
      quizDescription: quizDescription || null,
      durationMinutes: duration > 0 ? duration : 15,
      questionText,
      optionA,
      optionB,
      optionC,
      optionD,
      correctAnswer: parsedCorrect,
      questionOrder: order,
      explanation: explanation || undefined,
      questionTextPa: questionTextPa || undefined,
      optionAPa: optionAPa || undefined,
      optionBPa: optionBPa || undefined,
      optionCPa: optionCPa || undefined,
      optionDPa: optionDPa || undefined,
      explanationPa: explanationPa || undefined
    });
  }

  if (validRows.length === 0) {
    return {
      importedCount: 0,
      questionCount: 0,
      failedCount: errors.length,
      errors
    };
  }

  // Group valid rows by (chapterId, quizTitle) to support multi-quiz / multi-chapter Excel files
  const quizGroups = new Map<string, typeof validRows>();
  for (const row of validRows) {
    const key = `${row.chapterId}:::${row.quizTitle}`;
    if (!quizGroups.has(key)) {
      quizGroups.set(key, []);
    }
    quizGroups.get(key)!.push(row);
  }

  // Transactional insertion of Quizzes and Questions
  const client = await getClient();
  const createdQuizIds: number[] = [];
  try {
    await client.query("BEGIN;");

    for (const [_key, questions] of quizGroups.entries()) {
      const first = questions[0]!;
      const quizId = await createQuiz(client, {
        chapterId: first.chapterId,
        title: first.quizTitle,
        description: first.quizDescription,
        durationMinutes: first.durationMinutes,
        totalMarks: questions.length,
        createdBy: teacherUserId,
        status: "published"
      });
      createdQuizIds.push(quizId);

      for (let idx = 0; idx < questions.length; idx++) {
        const q = questions[idx]!;
        await createQuestion(client, {
          quizId,
          questionText: q.questionText,
          optionA: q.optionA,
          optionB: q.optionB,
          optionC: q.optionC,
          optionD: q.optionD,
          correctAnswer: q.correctAnswer,
          questionOrder: q.questionOrder || idx + 1,
          explanation: q.explanation ?? null,
          questionTextPa: q.questionTextPa ?? null,
          optionAPa: q.optionAPa ?? null,
          optionBPa: q.optionBPa ?? null,
          optionCPa: q.optionCPa ?? null,
          optionDPa: q.optionDPa ?? null,
          explanationPa: q.explanationPa ?? null
        });
      }
    }

    await client.query("COMMIT;");

    return {
      importedCount: validRows.length,
      questionCount: validRows.length,
      failedCount: errors.length,
      errors,
      quizId: createdQuizIds[0],
      quizIds: createdQuizIds,
      quizzesCreated: createdQuizIds.length
    };
  } catch (err) {
    await client.query("ROLLBACK;");
    throw err;
  } finally {
    client.release();
  }
}
