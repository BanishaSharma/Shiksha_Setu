-- ============================================================
-- ShikshaSetu Platform — Allow skipped/unanswered questions in attempts
-- Migration: 006_allow_unanswered_questions.sql
-- ============================================================

-- Allow NULL for selected_answer when student skips or leaves question blank
ALTER TABLE answers ALTER COLUMN selected_answer DROP NOT NULL;

-- Update check constraint to allow NULL or 'A', 'B', 'C', 'D'
ALTER TABLE answers DROP CONSTRAINT IF EXISTS answers_selected_answer_check;
ALTER TABLE answers
  ADD CONSTRAINT answers_selected_answer_check
  CHECK (selected_answer IS NULL OR selected_answer IN ('A', 'B', 'C', 'D'));
