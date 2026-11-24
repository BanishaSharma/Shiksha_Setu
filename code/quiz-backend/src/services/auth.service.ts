import {
  findUserByEmail,
  findStudentProfileByUserId,
  findTeacherProfileByUserId,
  findUserById,
  createUser,
  createStudentProfile,
  updateUserStatus,
  updateUserPassword,
  isEmailDomainApproved,
  findRegistryStudentRecord,
  claimRegistryStudentRecord,
  recordStudentInRegistry,
  createVerificationToken,
  findVerificationTokenByHash,
  markVerificationTokenUsed,
  invalidateUserVerificationTokens,
  createPasswordResetToken,
  findPasswordResetTokenByHash,
  markPasswordResetTokenUsed,
  invalidateUserPasswordResetTokens,
  consumePasswordResetToken,
  deleteStalePasswordResetTokens
} from "../db/queries.js";
import { getClient } from "../db/index.js";
import { comparePassword, hashPassword } from "../utils/password.js";
import { signToken } from "../utils/jwt.js";
import { generateSecureToken, hashToken } from "../utils/token.js";
import { logAuditAction } from "./audit.service.js";
import { sendEmail, renderPasswordResetEmail, renderPasswordChangedEmail, renderInviteEmail } from "./email.service.js";
import { AppError } from "../middleware/errorHandler.js";
import type {
  LoginInput,
  StudentRegisterInput,
  AcceptInviteInput,
  ChangePasswordInput,
  ResetPasswordInput
} from "../schemas/auth.schema.js";
import type { AuthUser, LoginResult, AuthTokenPayload } from "../types/auth.types.js";

/**
 * Authenticate a user with email and password.
 */
export async function loginUser(input: LoginInput, ipAddress?: string): Promise<LoginResult> {
  const user = await findUserByEmail(input.email);
  if (!user) {
    throw new AppError("Invalid email or password.", 401);
  }

  // Account status validation
  if (user.status === "invited") {
    throw new AppError(
      "Account invitation pending. Please check your official email and click the invitation link to establish your password.",
      403
    );
  }

  if (user.status === "pending_verification") {
    throw new AppError(
      "Email verification required. Please verify your email using the link sent during registration before signing in.",
      403
    );
  }

  if (user.status === "deactivated" || !user.isActive) {
    throw new AppError(
      "This account has been deactivated. Please contact your school administrator.",
      403
    );
  }

  const passwordMatch = await comparePassword(input.password, user.passwordHash);
  if (!passwordMatch) {
    throw new AppError("Invalid email or password.", 401);
  }

  // Each sign-in tab represents one role. An administrator credential must not
  // open a session from the student tab (or any other mismatched tab).
  if (input.role && input.role !== user.role) {
    const label = user.role === "admin" ? "administrator" : user.role;
    const article = label === "administrator" ? "an" : "a";
    throw new AppError(
      `This account is registered as ${article} ${label}. Sign in using the ${label} tab.`,
      403
    );
  }

  let studentId: number | undefined;
  let classId: number | undefined;
  let className: string | undefined;
  let teacherId: number | undefined;
  let employeeId: string | undefined;
  let qualification: string | undefined;

  if (user.role === "student") {
    const studentProfile = await findStudentProfileByUserId(user.id);
    if (studentProfile) {
      studentId = studentProfile.studentId;
      classId = studentProfile.classId;
      className = studentProfile.className;
    }
  } else if (user.role === "teacher") {
    const teacherProfile = await findTeacherProfileByUserId(user.id);
    if (teacherProfile) {
      teacherId = teacherProfile.teacherId;
      employeeId = teacherProfile.employeeId ?? undefined;
      qualification = teacherProfile.qualification ?? undefined;
    }
  }

  const tokenPayload: AuthTokenPayload = {
    userId: user.id,
    email: user.email,
    role: user.role,
    name: user.name,
    studentId,
    classId,
    teacherId
  };

  const token = signToken(tokenPayload);

  const authUser: AuthUser = {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    status: user.status,
    studentId,
    classId,
    className,
    teacherId,
    employeeId,
    qualification
  };

  await logAuditAction({
    userId: user.id,
    action: "USER_LOGIN_SUCCESS",
    resourceType: "auth",
    resourceId: user.id,
    details: { role: user.role, email: user.email },
    ipAddress
  });

  return { token, user: authUser };
}

/**
 * Retrieve current user profile from authenticated token.
 */
export async function getCurrentUser(tokenUser: AuthTokenPayload): Promise<AuthUser> {
  const user = await findUserById(tokenUser.userId);
  if (!user || !user.isActive || user.status !== "active") {
    throw new AppError("User account not found or deactivated.", 401);
  }

  let studentId: number | undefined = tokenUser.studentId;
  let classId: number | undefined = tokenUser.classId;
  let className: string | undefined;
  let teacherId: number | undefined = tokenUser.teacherId;
  let employeeId: string | undefined;
  let qualification: string | undefined;

  if (user.role === "student") {
    const studentProfile = await findStudentProfileByUserId(user.id);
    if (studentProfile) {
      studentId = studentProfile.studentId;
      classId = studentProfile.classId;
      className = studentProfile.className;
    }
  } else if (user.role === "teacher") {
    const teacherProfile = await findTeacherProfileByUserId(user.id);
    if (teacherProfile) {
      teacherId = teacherProfile.teacherId;
      employeeId = teacherProfile.employeeId ?? undefined;
      qualification = teacherProfile.qualification ?? undefined;
    }
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    isActive: user.isActive,
    status: user.status,
    studentId,
    classId,
    className,
    teacherId,
    employeeId,
    qualification
  };
}

/**
 * Student self-registration. The account is created in INVITED status with no
 * usable password; the student chooses their own password from the single-use
 * activation link emailed to them. Until then sign-in is rejected, so a
 * freshly registered account can never be opened without proving ownership of
 * the email address (same rule as admin-provisioned students and teachers).
 */
export async function registerStudent(
  input: StudentRegisterInput,
  ipAddress?: string
): Promise<{ message: string; userId: number; status: "invited"; inviteEmailSent: boolean }> {
  const email = input.email.trim().toLowerCase();
  const domain = email.split("@")[1];
  if (!domain || !domain.includes(".")) {
    throw new AppError("Invalid email address format.", 400);
  }

  // Check if user email already exists in users table
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new AppError("An account with this email address already exists. Please sign in or reset your password.", 409);
  }

  // Throwaway hash: replaced when the student sets a password from the email.
  const passwordHash = await hashPassword(generateSecureToken());
  const client = await getClient();

  try {
    await client.query("BEGIN;");

    // Create user with status 'invited' and isActive = false
    const userId = await createUser(client, {
      name: input.name.trim(),
      email,
      passwordHash,
      role: "student",
      isActive: false,
      status: "invited"
    });

    const rollNumber = input.rollNumber?.trim() || `ROLL-${userId}`;
    const section = input.section?.trim() || "A";

    // Create student profile
    await createStudentProfile(client, {
      userId,
      classId: input.classId,
      rollNumber,
      section
    });

    // Record registered student in student_registry
    await recordStudentInRegistry(client, {
      email,
      fullName: input.name.trim(),
      classId: input.classId,
      rollNumber,
      section,
      userId
    });

    // Single-use, 48-hour password-setup token. Accepting it is what proves the
    // student owns this mailbox, so a separate verification step is unnecessary.
    const rawToken = generateSecureToken();
    const tokenHash = hashToken(rawToken);
    const expiresAt = new Date(Date.now() + 48 * 60 * 60 * 1000); // 48 hours

    await createVerificationToken(client, {
      userId,
      tokenHash,
      tokenType: "student_invite",
      expiresAt
    });

    await client.query("COMMIT;");

    await logAuditAction({
      userId,
      action: "STUDENT_REGISTER_INVITED",
      resourceType: "student",
      resourceId: userId,
      details: { email, classId: input.classId, rollNumber },
      ipAddress
    });

    // Email the activation link straight to the student (console fallback in
    // development when no mail transport is configured). The raw token is never
    // returned to the browser, otherwise anyone could set the password.
    const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "");
    const { delivered } = await sendEmail({
      to: email,
      ...renderInviteEmail(
        input.name.trim(),
        `${frontendUrl}/accept-invite?token=${rawToken}`,
        "Student"
      )
    });

    return {
      message: "Account created. Check your email and open the activation link to set your password.",
      userId,
      status: "invited",
      inviteEmailSent: delivered
    };
  } catch (err) {
    await client.query("ROLLBACK;");
    throw err;
  } finally {
    client.release();
  }
}

/**
 * Verify student email using one-time token.
 */
export async function verifyStudentEmail(token: string, ipAddress?: string): Promise<{ message: string }> {
  const tokenHash = hashToken(token);
  const record = await findVerificationTokenByHash(tokenHash);

  if (!record) {
    throw new AppError("Invalid or unknown verification token.", 400);
  }

  if (record.usedAt) {
    throw new AppError("This verification token has already been used.", 400);
  }

  if (new Date() > new Date(record.expiresAt)) {
    throw new AppError("Verification token has expired. Please request a new verification link.", 400);
  }

  if (record.tokenType !== "student_verify") {
    throw new AppError("Invalid verification token type.", 400);
  }

  // Activate student account
  await updateUserStatus(record.userId, true, "active");
  await markVerificationTokenUsed(record.id);

  await logAuditAction({
    userId: record.userId,
    action: "STUDENT_EMAIL_VERIFIED",
    resourceType: "user",
    resourceId: record.userId,
    ipAddress
  });

  return { message: "Email verified successfully! You may now log in with your credentials." };
}

/**
 * Resend verification link for an unverified student account.
 */
export async function resendVerificationEmail(
  email: string,
  ipAddress?: string
): Promise<{ message: string; verificationToken?: string }> {
  const user = await findUserByEmail(email);
  if (!user || user.status !== "pending_verification") {
    // Avoid user enumeration
    return { message: "If an unverified account exists for this email, a verification link has been sent." };
  }

  await invalidateUserVerificationTokens(user.id, "student_verify");

  const rawToken = generateSecureToken();
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

  await createVerificationToken(null, {
    userId: user.id,
    tokenHash,
    tokenType: "student_verify",
    expiresAt
  });

  await logAuditAction({
    userId: user.id,
    action: "STUDENT_RESEND_VERIFICATION",
    resourceType: "user",
    resourceId: user.id,
    ipAddress
  });

  return {
    message: "Verification email re-sent successfully.",
    verificationToken: rawToken
  };
}

/**
 * Teacher or student accepts an admin invitation and establishes their own
 * password. Both invitation kinds share one single-use, 48-hour token flow.
 */
export async function acceptInvite(
  input: AcceptInviteInput,
  ipAddress?: string
): Promise<{ message: string }> {
  const tokenHash = hashToken(input.token);
  const record = await findVerificationTokenByHash(tokenHash);

  if (!record) {
    throw new AppError("Invalid or unknown invitation token.", 400);
  }

  if (record.usedAt) {
    throw new AppError("This invitation has already been accepted.", 400);
  }

  if (new Date() > new Date(record.expiresAt)) {
    throw new AppError("Invitation link has expired. Please contact your school administrator for a new invitation.", 400);
  }

  if (record.tokenType !== "teacher_invite" && record.tokenType !== "student_invite") {
    throw new AppError("Invalid invitation token.", 400);
  }

  const passwordHash = await hashPassword(input.password);

  // Set password and transition status to active
  await updateUserPassword(record.userId, passwordHash);
  await updateUserStatus(record.userId, true, "active");
  await markVerificationTokenUsed(record.id);

  const isTeacher = record.tokenType === "teacher_invite";
  await logAuditAction({
    userId: record.userId,
    action: isTeacher ? "TEACHER_ACCEPT_INVITE_ACTIVE" : "STUDENT_ACCEPT_INVITE_ACTIVE",
    resourceType: isTeacher ? "teacher" : "student",
    resourceId: record.userId,
    ipAddress
  });

  return { message: "Account activated successfully. You can now log in." };
}

/**
 * Authenticated user password change.
 */
export async function changePassword(
  userId: number,
  input: ChangePasswordInput,
  ipAddress?: string
): Promise<{ message: string }> {
  const user = await findUserById(userId);
  if (!user) {
    throw new AppError("User account not found.", 404);
  }

  const passwordValid = await comparePassword(input.currentPassword, user.passwordHash);
  if (!passwordValid) {
    throw new AppError("Current password is incorrect.", 400);
  }

  const newHash = await hashPassword(input.newPassword);
  await updateUserPassword(userId, newHash);
  // Outstanding reset links are pointless once the owner has changed it.
  await invalidateUserPasswordResetTokens(userId);

  await logAuditAction({
    userId,
    action: "USER_CHANGE_PASSWORD",
    resourceType: "user",
    resourceId: userId,
    ipAddress
  });

  return { message: "Password updated successfully." };
}

/**
 * Start a password reset.
 *
 * The response is deliberately identical whether or not the address belongs to
 * an active account, so this endpoint cannot be used to enumerate users.
 */
export async function forgotPassword(
  email: string,
  ipAddress?: string
): Promise<{ message: string; resetToken?: string }> {
  const normalizedEmail = email.trim().toLowerCase();
  const genericMessage =
    "If an active account exists with that email address, a password reset link has been sent.";

  // Housekeeping so the table cannot grow forever; never blocks the request.
  try {
    await deleteStalePasswordResetTokens();
  } catch (err) {
    console.warn("[AUTH] Password reset token cleanup failed:", err);
  }

  const user = await findUserByEmail(normalizedEmail);

  if (!user || !user.isActive || user.status !== "active") {
    // Logged for operators; never revealed to the caller.
    if (user) {
      console.info(
        `[AUTH] Password reset requested for inactive account ${user.id} (status: ${user.status}).`
      );
    }
    return { message: genericMessage };
  }

  // One live link per account: requesting a new link invalidates older ones.
  await invalidateUserPasswordResetTokens(user.id);

  const rawToken = generateSecureToken();
  const tokenHash = hashToken(rawToken);
  const expiresAt = new Date(Date.now() + 60 * 60 * 1000); // 1 hour

  await createPasswordResetToken({ userId: user.id, tokenHash, expiresAt });

  await logAuditAction({
    userId: user.id,
    action: "USER_REQUEST_PASSWORD_RESET",
    resourceType: "user",
    resourceId: user.id,
    ipAddress
  });

  const frontendUrl = (process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/+$/, "");
  const resetUrl = `${frontendUrl}/reset-password?token=${rawToken}`;

  const { delivered } = await sendEmail({
    to: user.email,
    ...renderPasswordResetEmail(user.name, resetUrl)
  });

  return {
    message: genericMessage,
    // Local-development convenience only. Everywhere else the raw token never
    // leaves the server: the link exists solely in the delivered email.
    ...(delivered || process.env.NODE_ENV !== "development" ? {} : { resetToken: rawToken })
  };
}

/**
 * Check whether a reset link can still be used, without consuming it, so the UI
 * can show a precise expired / already-used state instead of a generic error.
 */
export async function validatePasswordResetToken(token: string): Promise<{
  valid: boolean;
  reason?: "invalid" | "used" | "expired" | "inactive";
  email?: string;
}> {
  const record = await findPasswordResetTokenByHash(hashToken(token));
  if (!record) return { valid: false, reason: "invalid" };
  if (record.usedAt) return { valid: false, reason: "used" };
  if (new Date() > new Date(record.expiresAt)) return { valid: false, reason: "expired" };

  const user = await findUserById(record.userId);
  if (!user || !user.isActive || user.status !== "active") {
    return { valid: false, reason: "inactive" };
  }
  return { valid: true, email: user.email };
}

/**
 * Reset the password using a valid, unused, unexpired one-time token.
 */
export async function resetPassword(
  input: ResetPasswordInput,
  ipAddress?: string
): Promise<{ message: string; email: string }> {
  const tokenHash = hashToken(input.token);
  const record = await findPasswordResetTokenByHash(tokenHash);

  if (!record) {
    throw new AppError("This password reset link is not valid. Please request a new one.", 400);
  }

  if (record.usedAt) {
    throw new AppError(
      "This password reset link has already been used. Please request a new one.",
      400
    );
  }

  if (new Date() > new Date(record.expiresAt)) {
    throw new AppError(
      "This password reset link has expired. Please request a new one.",
      400
    );
  }

  const user = await findUserById(record.userId);
  if (!user || !user.isActive || user.status !== "active") {
    throw new AppError(
      "This account is not active. Please contact your school administrator.",
      400
    );
  }

  // Reusing the same password would leave a compromised credential in place.
  if (await comparePassword(input.newPassword, user.passwordHash)) {
    throw new AppError(
      "Your new password must be different from your current password.",
      400
    );
  }

  // Atomic claim: the UPDATE only matches an unused, unexpired row, so two
  // concurrent submissions can never both redeem the same link.
  const claimed = await consumePasswordResetToken(tokenHash);
  if (!claimed) {
    throw new AppError(
      "This password reset link has already been used or has expired. Please request a new one.",
      400
    );
  }

  const newHash = await hashPassword(input.newPassword);
  // Also bumps password_changed_at, which invalidates every JWT issued before
  // this moment in requireAuth.
  await updateUserPassword(user.id, newHash);
  // Void any other outstanding links for this account.
  await invalidateUserPasswordResetTokens(user.id);

  await logAuditAction({
    userId: user.id,
    action: "USER_RESET_PASSWORD_SUCCESS",
    resourceType: "user",
    resourceId: user.id,
    ipAddress
  });

  // Confirmation email: alerts the owner if somebody else reset their password.
  // Deliberately not awaited: delivery must not delay or fail the reset itself.
  const when = new Date().toUTCString();
  void sendEmail({ to: user.email, ...renderPasswordChangedEmail(user.name, when) }).catch(
    (err) => {
      console.warn(`[AUTH] Password-changed notice to user ${user.id} failed:`, err);
    }
  );

  return {
    message: "Password reset successfully. You can now sign in with your new password.",
    email: user.email
  };
}
