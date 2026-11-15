import { z } from "zod";

export const createQuerySchema = z.object({
  subjectId: z.number().int().positive("Please select the subject your doubt belongs to."),
  chapterId: z.number().int().positive().optional().nullable(),
  title: z.string().trim().min(5, "Title must be at least 5 characters.").max(200),
  description: z.string().trim().min(10, "Please provide more details in your question.")
});

export const listQueriesSchema = z.object({
  classId: z.coerce.number().int().positive().optional(),
  subjectId: z.coerce.number().int().positive().optional(),
  scope: z.enum(["all", "mine"] as const).optional()
});

export const addResponseSchema = z.object({
  responseText: z.string().trim().min(1, "Response cannot be empty.")
});

export const updateStatusSchema = z.object({
  status: z.enum(["open", "answered", "resolved"] as const)
});

export type CreateQueryInput = z.infer<typeof createQuerySchema>;
export type ListQueriesInput = z.infer<typeof listQueriesSchema>;
export type AddResponseInput = z.infer<typeof addResponseSchema>;
export type UpdateStatusInput = z.infer<typeof updateStatusSchema>;
