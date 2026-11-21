import type { Request, Response } from "express";
import * as authService from "../services/auth.service.js";
import {
  loginSchema,
  studentRegisterSchema,
  verifyEmailSchema,
  resendVerificationSchema,
  acceptInviteSchema,
  changePasswordSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  resetTokenSchema
} from "../schemas/auth.schema.js";
import { sendSuccess } from "../utils/apiResponse.js";
import { AppError } from "../middleware/errorHandler.js";

/**
 * POST /api/auth/login
 */
export async function loginHandler(req: Request, res: Response): Promise<void> {
  const input = loginSchema.parse(req.body);
  const result = await authService.loginUser(input, req.ip);
  sendSuccess(res, result);
}

/**
 * POST /api/auth/logout
 */
export async function logoutHandler(_req: Request, res: Response): Promise<void> {
  sendSuccess(res, { message: "Logged out successfully." });
}

/**
 * GET /api/auth/me
 */
export async function getMeHandler(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError("Authentication required.", 401);
  }
  const user = await authService.getCurrentUser(req.user);
  sendSuccess(res, user);
}

/**
 * POST /api/auth/register/student
 */
export async function registerStudentHandler(req: Request, res: Response): Promise<void> {
  const input = studentRegisterSchema.parse(req.body);
  const result = await authService.registerStudent(input, req.ip);
  sendSuccess(res, result, 201);
}

/**
 * POST /api/auth/verify-email
 */
export async function verifyEmailHandler(req: Request, res: Response): Promise<void> {
  const input = verifyEmailSchema.parse(req.body);
  const result = await authService.verifyStudentEmail(input.token, req.ip);
  sendSuccess(res, result);
}

/**
 * POST /api/auth/resend-verification
 */
export async function resendVerificationHandler(req: Request, res: Response): Promise<void> {
  const input = resendVerificationSchema.parse(req.body);
  const result = await authService.resendVerificationEmail(input.email, req.ip);
  sendSuccess(res, result);
}

/**
 * POST /api/auth/accept-invite
 *
 * Shared by teacher and student invitations: the token decides which kind it is.
 */
export async function acceptInviteHandler(req: Request, res: Response): Promise<void> {
  const input = acceptInviteSchema.parse(req.body);
  const result = await authService.acceptInvite(input, req.ip);
  sendSuccess(res, result);
}

/**
 * POST /api/auth/change-password
 */
export async function changePasswordHandler(req: Request, res: Response): Promise<void> {
  if (!req.user) {
    throw new AppError("Authentication required.", 401);
  }
  const input = changePasswordSchema.parse(req.body);
  const result = await authService.changePassword(req.user.userId, input, req.ip);
  sendSuccess(res, result);
}

/**
 * POST /api/auth/forgot-password
 */
export async function forgotPasswordHandler(req: Request, res: Response): Promise<void> {
  const input = forgotPasswordSchema.parse(req.body);
  const result = await authService.forgotPassword(input.email, req.ip);
  sendSuccess(res, result);
}

/**
 * GET /api/auth/reset-password/:token
 *
 * Pre-flight check for a reset link: reports whether it is still usable so the
 * UI can show an expired/used state before the user types a new password.
 */
export async function validateResetTokenHandler(req: Request, res: Response): Promise<void> {
  const token = resetTokenSchema.parse(req.params.token);
  const result = await authService.validatePasswordResetToken(token);
  sendSuccess(res, result);
}

/**
 * POST /api/auth/reset-password
 */
export async function resetPasswordHandler(req: Request, res: Response): Promise<void> {
  const input = resetPasswordSchema.parse(req.body);
  const result = await authService.resetPassword(input, req.ip);
  sendSuccess(res, result);
}
