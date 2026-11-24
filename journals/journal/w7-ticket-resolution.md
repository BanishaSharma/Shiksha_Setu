# Week 7 : Rejecting Empty Quiz Submissions

# Zero-Information Attempts

## Error:

Reports were polluted by attempts that were never really taken. The student history and the class averages filled with rows that reported a completed quiz:

> Score 0 / 25 · 0% — recorded after the student opened the quiz and pressed Submit with nothing selected

## Relevant Context

`submitQuizAttempt` trusted the submitted answer list and scored whatever arrived, then inserted the attempt row:

``` typescript
const scored = scoreSubmittedAnswers(scoringQuestions, answers);
const { score, totalQuestions, percentage, results: evaluatedAnswers } = scored;

await createAttempt({
  studentId,
  quizId,
  score,
  totalQuestions,
  percentage,
  answers: evaluatedAnswers
});
```

A submission carrying only unanswered question ids — or no answers at all — therefore passed validation and produced a legitimate-looking completed attempt with zero marks.

## Key Observation

An attempt row is treated as evidence of work everywhere else in the system: teacher analytics, weak-chapter detection, class averages and the student progress trend all aggregate it. A zero-score row created by an accidental submit is indistinguishable from a student who genuinely attempted and failed, so it corrupts analytics silently instead of being merely useless.

## Solution

Added a guard before scoring that rejects a submission in which no question carries a selected answer:

``` typescript
// A submission with nothing selected is not an attempt. Rejecting it here stops
// blank quizzes from creating zero-score attempts that pollute every report.
if (!answers.some((ans) => ans.selectedAnswer)) {
  throw new AppError("Answer at least one question before submitting the quiz.", 400);
}

const scored = scoreSubmittedAnswers(scoringQuestions, answers);
```

The request now fails with HTTP 400 before any insert, so no attempt row exists and no aggregate changes.

**Because**

Analytics are only meaningful when every row represents real work. Validating the intent of the submission at the boundary keeps zero-information attempts out of all downstream reports, which is both cheaper and safer than teaching each aggregate to filter them out afterwards.
