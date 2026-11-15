-- ============================================================
-- Quiz Platform — MVP Schema (Student + Teacher, Quiz module only)
-- Database: PostgreSQL
-- Scope: login, quiz creation, quiz attempt, evaluation
-- ============================================================

-- ---------- USERS ----------
-- Both students and teachers live in one table, differentiated by role.
-- Keeps auth simple for the backend (one login endpoint for both roles).
CREATE TABLE users (
    id            SERIAL PRIMARY KEY,
    name          VARCHAR(100) NOT NULL,
    email         VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role          VARCHAR(20) NOT NULL CHECK (role IN ('student', 'teacher')),
    created_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- ---------- QUIZZES ----------
-- 'subject' is a plain text field for now (not a separate table) since the
-- current milestone doesn't need full subject/chapter hierarchy yet.
-- Easy to normalize into a subjects table later without breaking this schema.
CREATE TABLE quizzes (
    id               SERIAL PRIMARY KEY,
    title            VARCHAR(200) NOT NULL,
    description      TEXT,
    subject          VARCHAR(100),
    duration_minutes INTEGER NOT NULL CHECK (duration_minutes > 0),
    total_marks      INTEGER NOT NULL CHECK (total_marks > 0),
    created_by       INTEGER NOT NULL REFERENCES users(id),
    status           VARCHAR(20) NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
    -- Versioning: once a quiz has attempts, it can't be edited in place (see
    -- trigger below). A teacher who needs to change it instead creates a new
    -- quiz row with parent_quiz_id pointing back to the original and
    -- version incremented, rather than mutating the attempted one.
    version          INTEGER NOT NULL DEFAULT 1 CHECK (version > 0),
    parent_quiz_id   INTEGER REFERENCES quizzes(id),
    created_at       TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_quizzes_created_by ON quizzes(created_by);
CREATE INDEX idx_quizzes_status ON quizzes(status);
CREATE INDEX idx_quizzes_parent_quiz_id ON quizzes(parent_quiz_id);

-- ---------- QUESTIONS ----------
CREATE TABLE questions (
    id              SERIAL PRIMARY KEY,
    quiz_id         INTEGER NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    question_text   TEXT NOT NULL,
    marks           INTEGER NOT NULL DEFAULT 1 CHECK (marks > 0),
    question_order  INTEGER NOT NULL DEFAULT 1
);

CREATE INDEX idx_questions_quiz_id ON questions(quiz_id);

-- ---------- OPTIONS ----------
CREATE TABLE options (
    id            SERIAL PRIMARY KEY,
    question_id   INTEGER NOT NULL REFERENCES questions(id) ON DELETE CASCADE,
    option_text   TEXT NOT NULL,
    is_correct    BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE INDEX idx_options_question_id ON options(question_id);

-- Enforce at the DB level that a question can have at most ONE correct option.
-- (MCQ-only for V1 — this partial unique index makes bad data impossible,
-- not just something the backend has to remember to check.)
CREATE UNIQUE INDEX one_correct_option_per_question
    ON options(question_id)
    WHERE is_correct = TRUE;

-- ---------- LOCK ATTEMPTED QUIZZES AGAINST EDITS ----------
-- Once a quiz has at least one attempt, its title/questions/options can no
-- longer be changed or deleted — a teacher must create a new version
-- (new quizzes row with parent_quiz_id set) instead of editing in place.
-- This keeps every quiz_attempt / student_answer scored against the exact
-- content the student actually saw.
CREATE OR REPLACE FUNCTION prevent_edit_if_attempted()
RETURNS TRIGGER AS $$
DECLARE
    v_quiz_id       INTEGER;
    v_attempt_count INTEGER;
BEGIN
    IF TG_TABLE_NAME = 'quizzes' THEN
        v_quiz_id := OLD.id;
    ELSIF TG_TABLE_NAME = 'questions' THEN
        v_quiz_id := OLD.quiz_id;
    ELSIF TG_TABLE_NAME = 'options' THEN
        SELECT quiz_id INTO v_quiz_id FROM questions WHERE id = OLD.question_id;
    END IF;

    SELECT COUNT(*) INTO v_attempt_count
    FROM quiz_attempts
    WHERE quiz_id = v_quiz_id;

    IF v_attempt_count > 0 THEN
        RAISE EXCEPTION 'Quiz % already has % attempt(s) — create a new version instead of editing.',
            v_quiz_id, v_attempt_count;
    END IF;

    IF (TG_OP = 'DELETE') THEN
        RETURN OLD;
    ELSE
        RETURN NEW;
    END IF;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER trg_prevent_quiz_edit
    BEFORE UPDATE OR DELETE ON quizzes
    FOR EACH ROW EXECUTE FUNCTION prevent_edit_if_attempted();

CREATE TRIGGER trg_prevent_question_edit
    BEFORE UPDATE OR DELETE ON questions
    FOR EACH ROW EXECUTE FUNCTION prevent_edit_if_attempted();

CREATE TRIGGER trg_prevent_option_edit
    BEFORE UPDATE OR DELETE ON options
    FOR EACH ROW EXECUTE FUNCTION prevent_edit_if_attempted();

-- ---------- QUIZ ATTEMPTS ----------
CREATE TABLE quiz_attempts (
    id            SERIAL PRIMARY KEY,
    quiz_id       INTEGER NOT NULL REFERENCES quizzes(id),
    student_id    INTEGER NOT NULL REFERENCES users(id),
    status        VARCHAR(20) NOT NULL DEFAULT 'in_progress' CHECK (status IN ('in_progress', 'submitted')),
    started_at    TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    submitted_at  TIMESTAMP,
    score         INTEGER
);

CREATE INDEX idx_attempts_quiz_id ON quiz_attempts(quiz_id);
CREATE INDEX idx_attempts_student_id ON quiz_attempts(student_id);

-- ---------- STUDENT ANSWERS ----------
CREATE TABLE student_answers (
    id                  SERIAL PRIMARY KEY,
    attempt_id          INTEGER NOT NULL REFERENCES quiz_attempts(id) ON DELETE CASCADE,
    question_id         INTEGER NOT NULL REFERENCES questions(id),
    selected_option_id  INTEGER REFERENCES options(id),
    is_correct          BOOLEAN,

    -- a student can only answer a given question once per attempt
    UNIQUE (attempt_id, question_id)
);

CREATE INDEX idx_answers_attempt_id ON student_answers(attempt_id);
CREATE INDEX idx_answers_question_id ON student_answers(question_id);
