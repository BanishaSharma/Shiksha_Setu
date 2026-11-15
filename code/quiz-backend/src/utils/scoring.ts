import type { EvaluatedAnswerResult, SubmittedAnswer } from "../types/quiz.types.js";

export interface ScoringQuestion {
  id: number;
  correctAnswer: "A" | "B" | "C" | "D";
  explanation?: string | null;
  explanationPa?: string | null;
}

export interface ScoredAttempt {
  score: number;
  totalQuestions: number;
  percentage: number;
  results: EvaluatedAnswerResult[];
}

/**
 * Server-side MCQ scoring. Unanswered questions count as incorrect.
 * Client-submitted scores are ignored — only official correct answers are used.
 */
export function scoreSubmittedAnswers(
  questions: ScoringQuestion[],
  answers: SubmittedAnswer[]
): ScoredAttempt {
  const selectedMap = new Map<number, "A" | "B" | "C" | "D">();
  for (const ans of answers) {
    selectedMap.set(ans.questionId, ans.selectedAnswer);
  }

  let score = 0;
  const results: EvaluatedAnswerResult[] = [];

  for (const question of questions) {
    const selectedAnswer = selectedMap.get(question.id) ?? null;
    const isCorrect = selectedAnswer === question.correctAnswer;
    if (isCorrect) {
      score += 1;
    }
    results.push({
      questionId: question.id,
      selectedAnswer,
      correctAnswer: question.correctAnswer,
      isCorrect,
      explanation: question.explanation ?? null,
      explanationPa: question.explanationPa ?? null
    });
  }

  const totalQuestions = questions.length;
  return {
    score,
    totalQuestions,
    percentage: totalQuestions > 0 ? Math.round((score / totalQuestions) * 100) : 0,
    results
  };
}
