# Week 3 : Candidate Quiz Delivery Anti-Cheat Masking & Atomic Evaluation

# Anti-Cheat Question Delivery

## Error:

Security vulnerability discovered during candidate assessment testing:

> Student client inspection in Browser DevTools Network tab exposed the full question payload containing `"correct_answer": "B"`, enabling client-side answer inspection before submission.

## Relevant Context

The initial quiz retrieval controller returned raw database question rows directly to the student frontend:

``` typescript
// Vulnerable implementation
export const getQuizQuestions = async (req: Request, res: Response) => {
  const { rows } = await pool.query('SELECT * FROM questions WHERE quiz_id = $1', [req.params.id]);
  return res.json({ questions: rows });
};
```

## Key Observation

Sending the database `correct_answer` column to the client allows students to inspect the JSON response or DOM state to obtain the answer key.

## Solution

Sanitized the delivery response to strip the answer key, and implemented atomic server-side evaluation upon submission:

``` typescript
// Sanitized candidate delivery stream
export const getStudentQuestions = async (req: Request, res: Response) => {
  const { rows } = await pool.query(
    'SELECT id, quiz_id, question_number, question_text, question_text_pa, option_a, option_b, option_c, option_d, marks FROM questions WHERE quiz_id = $1 ORDER BY question_number ASC',
    [req.params.id]
  );
  return res.json({ success: true, questions: rows });
};
```

**Because**

Enforcing an architectural air-gap between candidate delivery and the server-side grading engine ensures students cannot access answers through browser inspection. The answer keys remain exclusively on the server, evaluated inside an atomic SQL transaction when the attempt is submitted.
