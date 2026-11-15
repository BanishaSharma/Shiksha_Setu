import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { scoreSubmittedAnswers } from "./scoring.js";

describe("scoreSubmittedAnswers", () => {
  const questions = [
    { id: 1, correctAnswer: "A" as const, explanation: "A is right." },
    { id: 2, correctAnswer: "B" as const, explanationPa: "ਬੀ ਸਹੀ ਹੈ।" },
    { id: 3, correctAnswer: "C" as const }
  ];

  it("scores all correct answers as 100%", () => {
    const result = scoreSubmittedAnswers(questions, [
      { questionId: 1, selectedAnswer: "A" },
      { questionId: 2, selectedAnswer: "B" },
      { questionId: 3, selectedAnswer: "C" }
    ]);
    assert.equal(result.score, 3);
    assert.equal(result.totalQuestions, 3);
    assert.equal(result.percentage, 100);
    assert.equal(result.results.every((r) => r.isCorrect), true);
  });

  it("treats unanswered questions as incorrect", () => {
    const result = scoreSubmittedAnswers(questions, [
      { questionId: 1, selectedAnswer: "A" }
    ]);
    assert.equal(result.score, 1);
    assert.equal(result.percentage, 33);
    assert.equal(result.results[1]?.selectedAnswer, null);
    assert.equal(result.results[1]?.isCorrect, false);
  });

  it("never trusts a client-provided score", () => {
    const result = scoreSubmittedAnswers(questions, [
      { questionId: 1, selectedAnswer: "D" },
      { questionId: 2, selectedAnswer: "D" },
      { questionId: 3, selectedAnswer: "D" }
    ]);
    assert.equal(result.score, 0);
    assert.equal(result.percentage, 0);
  });

  it("returns explanations after scoring", () => {
    const result = scoreSubmittedAnswers(questions, [{ questionId: 1, selectedAnswer: "A" }]);
    assert.equal(result.results[0]?.explanation, "A is right.");
    assert.equal(result.results[1]?.explanationPa, "ਬੀ ਸਹੀ ਹੈ।");
  });
});
