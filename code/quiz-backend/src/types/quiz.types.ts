// ============================================================
// ShikshaSetu Platform — TypeScript Domain Types & Interfaces
// ============================================================

export interface ClassItem {
  id: number;
  name: string;
}

export interface SubjectItem {
  id: number;
  classId: number;
  name: string;
}

export interface ChapterItem {
  id: number;
  subjectId: number;
  name: string;
}

export interface QuizItem {
  id: number;
  chapterId: number;
  title: string;
  description: string | null;
  durationMinutes: number;
  totalMarks: number;
  createdAt?: string | Date;
}

// Student-facing question shape — correct_answer is strictly omitted!
export interface StudentQuestionItem {
  id: number;
  quizId: number;
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  questionOrder: number;
  questionTextPa?: string | null;
  optionAPa?: string | null;
  optionBPa?: string | null;
  optionCPa?: string | null;
  optionDPa?: string | null;
}

// Internal question shape used for scoring only
export interface InternalScoringQuestion {
  id: number;
  quizId: number;
  correctAnswer: "A" | "B" | "C" | "D";
  explanation?: string | null;
  explanationPa?: string | null;
}

// Answer submission unit
export interface SubmittedAnswer {
  questionId: number;
  selectedAnswer: "A" | "B" | "C" | "D";
}

// Payload sent by student to POST /api/quizzes/:quizId/attempts
export interface SubmitQuizAttemptPayload {
  studentId?: number | undefined;
  answers: SubmittedAnswer[];
}

// Computed score
export interface EvaluatedAnswerResult {
  questionId: number;
  selectedAnswer: "A" | "B" | "C" | "D" | null;
  correctAnswer: "A" | "B" | "C" | "D";
  isCorrect: boolean;
  explanation?: string | null;
  explanationPa?: string | null;
}

// Result returned upon scoring an attempt
export interface QuizAttemptResult {
  attemptId: number;
  quizId: number;
  score: number;
  totalQuestions: number;
  totalMarks: number;
  percentage: number;
  answers?: EvaluatedAnswerResult[];
  results?: EvaluatedAnswerResult[];
}

export interface ChapterProgressItem {
  chapterId: number;
  chapterName: string;
  subjectId: number;
  subjectName: string;
  quizzesAvailable: number;
  quizzesAttempted: number;
  bestPercentage: number;
  latestPercentage: number | null;
}

// Student quiz attempt history item for dashboards
export interface StudentAttemptHistoryItem {
  id: number;
  quizId: number;
  studentId: number | null;
  score: number;
  totalQuestions: number;
  totalMarks: number;
  percentage: number;
  attemptedAt: string;
  quizTitle: string;
  chapterName: string;
  subjectName: string;
  className: string;
}

// Standard API response envelope
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}
