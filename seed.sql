-- ============================================================
-- Sample data — lets the backend dev test APIs against real rows
-- Password hashes below are placeholders ("demo_hash") — replace
-- with real bcrypt hashes once the auth flow is wired up.
-- ============================================================

-- Users
INSERT INTO users (name, email, password_hash, role) VALUES
('Demo Teacher', 'teacher@example.com', 'demo_hash', 'teacher'),
('Rahul', 'rahul@example.com', 'demo_hash', 'student'),
('Priya', 'priya@example.com', 'demo_hash', 'student');

-- One published quiz created by the teacher (user id 1)
INSERT INTO quizzes (title, description, subject, duration_minutes, total_marks, created_by, status) VALUES
('Number Systems Basics', 'Quick check on rational/irrational numbers', 'Mathematics', 15, 3, 1, 'published');

-- Questions for quiz id 1
INSERT INTO questions (quiz_id, question_text, marks, question_order) VALUES
(1, 'What is √2?', 1, 1),
(1, 'Which of these is a rational number?', 1, 2),
(1, '0 is a natural number.', 1, 3);

-- Options for question 1 (√2)
INSERT INTO options (question_id, option_text, is_correct) VALUES
(1, 'Rational Number', FALSE),
(1, 'Irrational Number', TRUE),
(1, 'Integer', FALSE),
(1, 'Natural Number', FALSE);

-- Options for question 2
INSERT INTO options (question_id, option_text, is_correct) VALUES
(2, '√3', FALSE),
(2, '3/4', TRUE),
(2, 'π', FALSE),
(2, '√5', FALSE);

-- Options for question 3 (True/False modeled as two options)
INSERT INTO options (question_id, option_text, is_correct) VALUES
(3, 'True', FALSE),
(3, 'False', TRUE);

-- One completed attempt by Rahul (user id 2)
INSERT INTO quiz_attempts (quiz_id, student_id, status, submitted_at, score) VALUES
(1, 2, 'submitted', CURRENT_TIMESTAMP, 2);

-- Rahul's answers for attempt id 1
INSERT INTO student_answers (attempt_id, question_id, selected_option_id, is_correct) VALUES
(1, 1, 2, TRUE),   -- picked "Irrational Number" -> correct
(1, 2, 1, FALSE),  -- picked "√3" -> wrong
(1, 3, 10, TRUE);  -- picked "False" -> correct

-- ------------------------------------------------------------
-- Versioning example: quiz 1 already has an attempt, so the
-- trigger in schema.sql will now reject any UPDATE to quiz 1,
-- its questions, or its options. Try it and see it fail:
--
--   UPDATE quizzes SET title = 'Number Systems (Fixed)' WHERE id = 1;
--   -- ERROR: Quiz 1 already has 1 attempt(s) — create a new version...
--
-- The correct way to fix/update it is a new quiz row instead:
-- ------------------------------------------------------------
INSERT INTO quizzes (title, description, subject, duration_minutes, total_marks, created_by, status, version, parent_quiz_id) VALUES
('Number Systems Basics (v2)', 'Quick check on rational/irrational numbers — corrected wording', 'Mathematics', 15, 3, 1, 'draft', 2, 1);
-- New quiz id will be 2. The teacher would now add fresh questions/options
-- under quiz_id = 2, unrelated to quiz 1's locked questions.
