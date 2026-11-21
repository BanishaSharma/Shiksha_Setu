-- 009: allow 'student_invite' one-time tokens.
--
-- Admin-created student accounts now start in the INVITED state and set their
-- own password from a single-use email link, exactly like teacher invitations.
-- The original CHECK constraint only permitted 'student_verify' and
-- 'teacher_invite', so widen it. Safe to re-run: the whole block is guarded.

DO $$
DECLARE
  existing_constraint text;
BEGIN
  IF EXISTS (
    SELECT 1
    FROM pg_constraint
    WHERE conrelid = 'email_verification_tokens'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%''student_invite''%'
  ) THEN
    RETURN;
  END IF;

  FOR existing_constraint IN
    SELECT conname
    FROM pg_constraint
    WHERE conrelid = 'email_verification_tokens'::regclass
      AND contype = 'c'
      AND pg_get_constraintdef(oid) LIKE '%token_type%'
  LOOP
    EXECUTE format(
      'ALTER TABLE email_verification_tokens DROP CONSTRAINT %I',
      existing_constraint
    );
  END LOOP;

  ALTER TABLE email_verification_tokens
    ADD CONSTRAINT email_verification_tokens_token_type_check
    CHECK (token_type IN ('student_verify', 'teacher_invite', 'student_invite'));
END $$;
