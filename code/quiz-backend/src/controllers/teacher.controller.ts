import fs from "node:fs";
import path from "node:path";
import type { Request, Response } from "express";
import * as teacherService from "../services/teacher.service.js";
import { importQuestionsFromExcel, generateQuizExcelTemplate } from "../services/excelImport.service.js";
import { createQuizSchema, updateQuizSchema } from "../schemas/teacher.schema.js";
import { positiveIntegerParamSchema } from "../schemas/quiz.schema.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { AppError } from "../middleware/errorHandler.js";

/**
 * GET /api/teacher/classes
 */
export async function getAssignedClassesHandler(req: Request, res: Response): Promise<void> {
  const teacherId = req.user?.teacherId;
  if (!teacherId) {
    throw new AppError("Teacher profile not associated with this account.", 403);
  }
  const classes = await teacherService.getAssignedClasses(teacherId);
  sendSuccess(res, classes);
}

/**
 * GET /api/teacher/quizzes
 */
export async function getTeacherQuizzesHandler(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const quizzes = await teacherService.getTeacherQuizzes(userId);
  sendSuccess(res, quizzes);
}

/**
 * GET /api/teacher/quizzes/:quizId
 */
export async function getQuizForEditingHandler(req: Request, res: Response): Promise<void> {
  const quizId = positiveIntegerParamSchema.parse(req.params["quizId"]);
  const result = await teacherService.getQuizForEditing(quizId);
  sendSuccess(res, result);
}

/**
 * POST /api/teacher/quizzes
 */
export async function createQuizHandler(req: Request, res: Response): Promise<void> {
  const userId = req.user!.userId;
  const input = createQuizSchema.parse(req.body);
  const result = await teacherService.createTeacherQuiz(userId, input);
  sendSuccess(res, result, 201);
}

/**
 * PUT /api/teacher/quizzes/:quizId
 */
export async function updateQuizHandler(req: Request, res: Response): Promise<void> {
  const quizId = positiveIntegerParamSchema.parse(req.params["quizId"]);
  const input = updateQuizSchema.parse(req.body);
  await teacherService.updateTeacherQuiz(quizId, input);
  sendSuccess(res, { message: "Quiz updated successfully." });
}

/**
 * DELETE /api/teacher/quizzes/:quizId
 */
export async function deleteQuizHandler(req: Request, res: Response): Promise<void> {
  const quizId = positiveIntegerParamSchema.parse(req.params["quizId"]);
  await teacherService.deleteTeacherQuiz(quizId);
  sendSuccess(res, { message: "Quiz deleted successfully." });
}

/**
 * POST /api/teacher/quizzes/import-excel
 */
export async function importExcelHandler(req: Request, res: Response): Promise<void> {
  if (!req.file || !req.file.buffer) {
    throw new AppError("Please upload a valid .xlsx Excel file.", 400);
  }
  const userId = req.user!.userId;
  const chapterId = req.body.chapterId ? Number(req.body.chapterId) : undefined;
  const title = req.body.title ? String(req.body.title) : undefined;
  const durationMinutes = req.body.durationMinutes ? Number(req.body.durationMinutes) : undefined;

  const result = await importQuestionsFromExcel(req.file.buffer, userId, {
    chapterId,
    title,
    durationMinutes
  });
  sendSuccess(res, result, 201);
}

/**
 * GET /api/teacher/quizzes/template-excel
 * Downloads the official ShikshaSetu quiz import Excel template.
 */
export async function getExcelTemplateHandler(_req: Request, res: Response): Promise<void> {
  const buffer = generateQuizExcelTemplate();
  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    'attachment; filename="shikshasetu_quiz_template.xlsx"'
  );
  res.send(buffer);
}

/**
 * GET /api/teacher/quizzes/sample-excel/:level
 * Downloads one of the 3 pre-built NCERT Class 10 Real Numbers quizzes (easy, medium, hard).
 */
export async function getSampleQuizHandler(req: Request, res: Response): Promise<void> {
  const level = String(req.params["level"] || "").toLowerCase();
  const validLevels: Record<string, string> = {
    easy: "class10_real_numbers_easy.xlsx",
    medium: "class10_real_numbers_medium.xlsx",
    hard: "class10_real_numbers_hard.xlsx",
    "class8-science": "class8_science_force_and_pressure.xlsx",
    "class9-math": "class9_math_number_systems.xlsx",
    "class10-science": "class10_science_light.xlsx"
  };

  const filename = validLevels[level];
  if (!filename) {
    throw new AppError("Invalid sample level. Choose 'easy', 'medium', 'hard', 'class8-science', 'class9-math', or 'class10-science'.", 400);
  }

  // Check multiple candidate locations for the quizzes folder
  const candidatePaths = [
    path.resolve(process.cwd(), "quizzes", filename),
    path.resolve(process.cwd(), "..", "..", "quizzes", filename),
    path.resolve("d:/software project/ucs503p-202627_Student_Learning_Platform/quizzes", filename),
    path.resolve("d:/software project/quizzes", filename)
  ];

  for (const p of candidatePaths) {
    if (fs.existsSync(p)) {
      res.download(p, filename);
      return;
    }
  }

  throw new AppError(`Sample file '${filename}' not found on server.`, 404);
}

/**
 * GET /api/teacher/results
 */
export async function getTeacherResultsHandler(req: Request, res: Response): Promise<void> {
  const teacherId = req.user?.teacherId;
  if (!teacherId) {
    throw new AppError("Teacher profile not associated with this account.", 403);
  }
  const results = await teacherService.getTeacherResultsData(teacherId);
  sendSuccess(res, results);
}

export async function getAssignedStudentsHandler(req: Request, res: Response): Promise<void> {
  const teacherId = req.user?.teacherId;
  if (!teacherId) {
    throw new AppError("Teacher profile not associated with this account.", 403);
  }
  sendSuccess(res, await teacherService.getAssignedStudents(teacherId));
}

export async function getClassAveragesHandler(req: Request, res: Response): Promise<void> {
  const teacherId = req.user?.teacherId;
  if (!teacherId) {
    throw new AppError("Teacher profile not associated with this account.", 403);
  }
  sendSuccess(res, await teacherService.getClassAverages(teacherId));
}

export async function getWeakChaptersHandler(req: Request, res: Response): Promise<void> {
  const teacherId = req.user?.teacherId;
  if (!teacherId) {
    throw new AppError("Teacher profile not associated with this account.", 403);
  }
  sendSuccess(res, await teacherService.getWeakChapters(teacherId));
}
