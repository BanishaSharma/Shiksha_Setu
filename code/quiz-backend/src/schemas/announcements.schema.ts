import { z } from "zod";

export const createAnnouncementSchema = z.object({
  classId: z.number().int().positive("Select the class this announcement is for."),
  subjectId: z.number().int().positive().optional().nullable(),
  title: z.string().trim().min(3, "Title must be at least 3 characters.").max(200),
  body: z.string().trim().min(1, "Write the announcement text.").max(5000)
});

export const listAnnouncementsSchema = z.object({
  classId: z.coerce.number().int().positive().optional()
});

export type CreateAnnouncementInput = z.infer<typeof createAnnouncementSchema>;
export type ListAnnouncementsInput = z.infer<typeof listAnnouncementsSchema>;
