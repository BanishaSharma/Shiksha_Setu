import { z } from "zod";

export const createTeacherAccountSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Valid email address is required."),
  password: z.string().min(8, "Password must be at least 8 characters.").optional(),
  employeeId: z.string().trim().min(2, "Employee ID must be at least 2 characters.").optional().nullable(),
  qualification: z.string().optional().nullable(),
  assignments: z.array(z.object({
    classId: z.number().int().positive(),
    subjectId: z.number().int().positive()
  })).optional()
});

export const updateTeacherAccountSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters.").optional(),
  employeeId: z.string().trim().min(2, "Employee ID is required.").optional().nullable(),
  qualification: z.string().optional().nullable()
});

export const createStudentAccountSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters."),
  email: z.string().trim().email("Valid email address is required."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  classId: z.number().int().positive("Assigned Class ID is required."),
  rollNumber: z.string().optional().nullable(),
  section: z.string().default("A")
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
  name: z.string().trim().min(2).optional(),
  classId: z.number().int().positive().optional(),
  rollNumber: z.string().optional().nullable(),
  section: z.string().min(1).max(10).optional()
});

export type CreateTeacherAccountInput = z.infer<typeof createTeacherAccountSchema>;
export type CreateStudentAccountInput = z.infer<typeof createStudentAccountSchema>;
export type UpdateUserStatusInput = z.infer<typeof updateUserStatusSchema>;
export type AssignTeacherClassInput = z.infer<typeof assignTeacherClassSchema>;
export type CreateClassInput = z.infer<typeof createClassSchema>;
export type CreateSubjectInput = z.infer<typeof createSubjectSchema>;
export type CreateChapterInput = z.infer<typeof createChapterSchema>;
export type UpdateStudentAccountInput = z.infer<typeof updateStudentAccountSchema>;
