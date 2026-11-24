# Week 5 : Emailed Account Activation & Removal of the Manual Verification Token Screen

# Self-Registered Student Account Activation Gating

## Error:

Newly created student accounts were usable before the student ever proved ownership of the email address. The hosted audit trail for a fresh registration showed the whole lifecycle completing without a mailbox visit:

> STUDENT_REGISTER_PENDING_VERIFY → STUDENT_EMAIL_VERIFIED → USER_LOGIN_SUCCESS
> (all three within the same second, no email opened)

## Relevant Context

`POST /api/auth/register/student` accepted a password chosen by the visitor and returned the verification token inside the JSON response, so the activation step could be completed by the very browser that created the account:

``` typescript
// Vulnerable implementation
const verificationToken = generateSecureToken();
await createVerificationToken(client, {
  userId,
  tokenHash: hashToken(verificationToken),
  tokenType: "student_verify",
  expiresAt
});
return { message: "Registered.", verificationToken, userId, status: "pending_verification" };
```

The login page then called the verify endpoint with that token immediately after registration and signed the visitor in. Admin-created students and teachers were already safe: they are stored as `invited` and rejected with HTTP 403 until they open their emailed invitation link.

## Key Observation

Activation must be driven by the mailbox, not by the client that submitted the form. Returning the raw token to the browser and accepting a visitor-chosen password removed the only proof of email ownership, so a mistyped address (or somebody else's address) still produced a working account.

## Solution

Registration now stores the student as `invited` and inactive with a throwaway password hash, and mails a single-use 48-hour `student_invite` link that sets the real password through `POST /api/auth/accept-invite`. The raw token never leaves the server:

``` typescript
const rawToken = generateSecureToken();
await createVerificationToken(client, {
  userId,
  tokenHash: hashToken(rawToken),
  tokenType: "student_invite",
  expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000) // 48 hours
});
await client.query("COMMIT;");

const { delivered } = await sendEmail({
  to: email,
  ...renderInviteEmail(input.name.trim(), `${frontendUrl}/accept-invite?token=${rawToken}`, "Student")
});

return {
  message: "Account created. Check your email and open the activation link to set your password.",
  userId,
  status: "invited",
  inviteEmailSent: delivered
};
```

Login now refuses the still-closed account before any credential comparison:

``` typescript
if (user.status === "invited") {
  throw new AppError(
    "Account invitation pending. Please check your official email and click the invitation link to establish your password.",
    403
  );
}
```

Because activation no longer needs a second step, the dead "Verify Student Email" screen was deleted from the login page: the token-paste field, the resend block that printed a fresh raw token into the UI, and the `verify_email` mode with its handlers and state were removed (commit `c403b85`). Migration `009_allow_student_invite_token.sql` widened the `token_type` check constraint to accept `student_invite`.

**Because**

Ownership of the mailbox is what activates the account. Password setup happens only inside the single-use link, so a student or teacher who never opens that email cannot sign in, and no verification token is ever exposed to the browser.
