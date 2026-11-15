-- ============================================================
-- ShikshaSetu Platform — Progress, explanations, doubt statuses
-- Migration: 005_progress_explanations_query_status.sql
-- ============================================================

-- Answer explanations (English + Punjabi). Shown after scoring, never during the quiz.
ALTER TABLE questions ADD COLUMN IF NOT EXISTS explanation TEXT;
ALTER TABLE questions ADD COLUMN IF NOT EXISTS explanation_pa TEXT;

-- Student doubts: Open → Answered → Resolved
ALTER TABLE student_queries DROP CONSTRAINT IF EXISTS student_queries_status_check;
ALTER TABLE student_queries
  ADD CONSTRAINT student_queries_status_check
  CHECK (status IN ('open', 'answered', 'resolved'));

-- Helpful indexes for dashboards at ~500 users
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_student ON quiz_attempts(student_id);
CREATE INDEX IF NOT EXISTS idx_quiz_attempts_quiz ON quiz_attempts(quiz_id);
CREATE INDEX IF NOT EXISTS idx_students_class_section ON students(class_id, section);
