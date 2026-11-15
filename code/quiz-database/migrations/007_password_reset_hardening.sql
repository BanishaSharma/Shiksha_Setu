-- ---------------------------------------------------------------------------
-- 007_password_reset_hardening.sql
--
-- Completes the forgotten-password flow:
--   * users.password_changed_at lets requireAuth reject JWTs that were issued
--     before the password was reset (a stolen session must not survive a reset).
--   * indexes for the per-user invalidation query and expired-token cleanup.
--
-- Idempotent: safe to re-run.
-- ---------------------------------------------------------------------------

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS password_changed_at TIMESTAMPTZ;

COMMENT ON COLUMN users.password_changed_at IS
  'Set whenever the password hash changes; JWTs issued before this instant are rejected.';

-- Fast "invalidate every unused token for this user" and validation lookups.
CREATE INDEX IF NOT EXISTS idx_prt_user_unused
  ON password_reset_tokens(user_id, used_at);

-- Fast housekeeping of expired rows.
CREATE INDEX IF NOT EXISTS idx_prt_expires_at
  ON password_reset_tokens(expires_at);
