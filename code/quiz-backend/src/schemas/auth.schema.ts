import { z } from "zod";

/**
 * Password policy shared by registration, invitation acceptance and both
 * password-change paths.
 *
 * The 72-byte cap matters: bcrypt silently truncates anything longer, so two
 * different long passwords would otherwise open the same account.
 */
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters.")
  .refine((value) => Buffer.byteLength(value, "utf8") <= 72, {
    message: "Password must be at most 72 bytes long."
  });

/**
 * Reset tokens are 64-character hex strings. Accept a pasted token that carries
 * stray whitespace/newlines or uppercase letters, but reject anything else
 * before it reaches the database.
 */
export const resetTokenSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/\s+/g, "").toLowerCase())
  .refine((value) => /^[a-f0-9]{64}$/.test(value), {
    message: "That reset link is not valid. Please request a new one."
  });

export const loginSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address."),
  password: z.string().min(1, "Password is required."),
  // The sign-in tab the user chose. When present, the account role must match it.
  role: z.enum(["student", "teacher", "admin"]).optional()
});

export const studentRegisterSchema = z.object({
  name: z.string().trim().min(2, "Full name must be at least 2 characters.").max(100),
  email: z.string().trim().email("Please provide a valid email address."),
  classId: z.number().int().positive("Please select a valid class tier."),
  // School roll numbers are numeric; the field is optional, so an empty value is allowed.
  rollNumber: z
    .string()
    .trim()
    .max(10, "Roll number must be at most 10 digits.")
    .regex(/^\d*$/, "Roll number must contain digits only.")
    .optional()
    .nullable(),
  section: z.string().trim().max(10).default("A").optional(),
  phone: z.string().trim().max(20).optional().nullable(),
  // Ignored: a self-registering student chooses their password from the
  // emailed activation link, exactly like an admin-provisioned account.
  password: passwordSchema.optional()
});

export const verifyEmailSchema = z.object({
  token: z.string().trim().min(1, "Verification token is required.")
});

export const resendVerificationSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address.")
});

export const acceptInviteSchema = z.object({
  token: z.string().trim().min(1, "Invitation token is required."),
  password: passwordSchema
});

export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Current password is required."),
  newPassword: passwordSchema
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please provide a valid email address.")
});

export const resetPasswordSchema = z.object({
  token: resetTokenSchema,
  newPassword: passwordSchema
});

export type LoginInput = z.infer<typeof loginSchema>;
export type StudentRegisterInput = z.infer<typeof studentRegisterSchema>;
export type VerifyEmailInput = z.infer<typeof verifyEmailSchema>;
export type ResendVerificationInput = z.infer<typeof resendVerificationSchema>;
export type AcceptInviteInput = z.infer<typeof acceptInviteSchema>;
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>;
export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>;
export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>;
