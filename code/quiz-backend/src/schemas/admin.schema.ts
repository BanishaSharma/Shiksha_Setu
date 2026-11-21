import { z } from "zod";

/** Letters, spaces, dots, apostrophes and hyphens only — no digits or symbols. */
const nameSchema = z
  .string()
  .trim()
  .min(2, "Name must be at least 2 characters.")
  .max(100, "Name must be at most 100 characters.")
  .regex(
    /^[A-Za-z][A-Za-z .'-]*$/,
    "Name may only contain letters, spaces, dots, hyphens and apostrophes."
  );

const emailSchema = z
  .string()
  .trim()
  .max(120, "Email must be at most 120 characters.")
  .email("Valid email address is required.");

/** Roll numbers in the school registry are numeric only. */
const rollNumberSchema = z
  .string()
  .trim()
  .min(1, "Roll number is required.")
  .max(10, "Roll number must be at most 10 digits.")
  .regex(/^\d+$/, "Roll number must contain digits only.");

/** One letter per section, normalised to uppercase. */
const sectionSchema = z
  .string()
  .trim()
  .regex(/^[A-Za-z]$/, "Section must be a single letter, e.g. A.")
  .transform((value) => value.toUpperCase());

const employeeIdSchema = z
  .string()
  .trim()
  .min(2, "Employee ID must be at least 2 characters.")
  .max(20, "Employee ID must be at most 20 characters.")
  .regex(/^[A-Za-z0-9-]+$/, "Employee ID may only contain letters, digits and hyphens.");

export const createTeacherAccountSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  password: z.string().min(8, "Password must be at least 8 characters.").optional(),
  employeeId: employeeIdSchema.optional().nullable(),
  qualification: z
    .string()
    .trim()
    .max(100, "Qualification must be at most 100 characters.")
    .optional()
    .nullable(),
  assignments: z.array(z.object({
    classId: z.number().int().positive(),
    subjectId: z.number().int().positive()
  })).optional()
});

export const updateTeacherAccountSchema = z.object({
  name: nameSchema.optional(),
  employeeId: employeeIdSchema.optional().nullable(),
  qualification: z
    .string()
    .trim()
    .max(100, "Qualification must be at most 100 characters.")
    .optional()
    .nullable()
});

// The student sets their own password from the emailed invite link, so no
// password is accepted here.
export const createStudentAccountSchema = z.object({
  name: nameSchema,
  email: emailSchema,
  classId: z.number().int().positive("Assigned Class ID is required."),
  rollNumber: rollNumberSchema,
  section: sectionSchema.default("A")
});

export const updateUserStatusSchema = z.object({
  isActive: z.boolean()
});

export const assignTeacherClassSchema = z.object({
  teacherId: z.number().int().positive(),
  classId: z.number().int().positive(),
  subjectId: z.number().int().positive()
});

export const createClassSchema = z.object({
  name: z.string().trim().min(2, "Class name is required.").max(50)
});

export const createSubjectSchema = z.object({
  classId: z.number().int().positive("Class is required."),
  name: z.string().trim().min(2, "Subject name is required.").max(100)
});

export const createChapterSchema = z.object({
  subjectId: z.number().int().positive("Subject is required."),
  name: z.string().trim().min(2, "Chapter name is required.").max(150)
});

export const updateNameSchema = z.object({
  name: z.string().trim().min(2).max(150)
});

export const updateStudentAccountSchema = z.object({
  name: nameSchema.optional(),
  classId: z.number().int().positive().optional(),
  rollNumber: rollNumberSchema.optional(),
  section: sectionSchema.optional()
});

export type CreateTeacherAccountInput = z.infer<typeof createTeacherAccountSchema>;
export type CreateStudentAccountInput = z.infer<typeof createStudentAccountSchema>;
export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;
export type AssignTeacherClassInput = z.infer<typeof assignTeacherClassSchema>;
export type CreateClassInput = z.infer<typeof createClassSchema>;
export type CreateSubjectInput = z.infer<typeof createSubjectSchema>;
export type CreateChapterInput = z.infer<typeof createChapterSchema>;
export type UpdateStudentAccountInput = z.infer<typeof updateStudentAccountSchema>;
