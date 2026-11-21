import { Router } from "express";
import rateLimit, { ipKeyGenerator } from "express-rate-limit";
import { asyncHandler } from "../middleware/asyncHandler.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import {
  loginHandler,
  logoutHandler,
  getMeHandler,
  registerStudentHandler,
  verifyEmailHandler,
  resendVerificationHandler,
  acceptInviteHandler,
  changePasswordHandler,
  forgotPasswordHandler,
  resetPasswordHandler,
  validateResetTokenHandler
} from "../controllers/auth.controller.js";

const router = Router();

// Rate limiter for authentication & registration attempts
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: process.env.NODE_ENV === "production" ? 100 : 1000,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many authentication requests from this IP. Please try again after 15 minutes."
  }
});

// Password reset limiter
const passwordResetLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: process.env.NODE_ENV === "production" ? 15 : 200,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: "Too many password reset attempts. Please try again later."
  }
});

// Per-address limiter for reset requests: stops somebody from flooding one
// person's inbox (and from probing many addresses from a single IP). Keyed by
// normalised email + IP, because the body is parsed before this router runs.
const forgotPasswordLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: process.env.NODE_ENV === "production" ? 5 : 50,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  keyGenerator: (req) => {
    const ip = ipKeyGenerator(req.ip ?? "");
    const email = typeof req.body?.email === "string" ? req.body.email.trim().toLowerCase() : "";
    return email ? `${ip}:${email}` : ip;
  },
  message: {
    success: false,
    error: "Too many password reset requests. Please wait a little and try again."
  }
});

// Standard Auth Endpoints
router.post("/login", authLimiter, asyncHandler(loginHandler));
router.post("/logout", asyncHandler(logoutHandler));
router.get("/me", asyncHandler(requireAuth), asyncHandler(getMeHandler));

// Student Self-Registration & Email Verification
router.post("/register/student", authLimiter, asyncHandler(registerStudentHandler));
router.post("/verify-email", asyncHandler(verifyEmailHandler));
router.post("/resend-verification", authLimiter, asyncHandler(resendVerificationHandler));

// Teacher & student invitation acceptance (the token decides which one it is).
// The /teacher prefix is kept so links sent before this change still work.
router.post("/accept-invite", authLimiter, asyncHandler(acceptInviteHandler));
router.post("/teacher/accept-invite", authLimiter, asyncHandler(acceptInviteHandler));

// Password Management Endpoints
router.post("/change-password", asyncHandler(requireAuth), asyncHandler(changePasswordHandler));
router.post("/forgot-password", forgotPasswordLimiter, asyncHandler(forgotPasswordHandler));
router.get("/reset-password/:token", passwordResetLimiter, asyncHandler(validateResetTokenHandler));
router.post("/reset-password", passwordResetLimiter, asyncHandler(resetPasswordHandler));

export default router;
